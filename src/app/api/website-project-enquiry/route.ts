import nodemailer from "nodemailer";

function cleanValue(value: unknown, maxLength: number) {
  return String(value ?? "").trim().slice(0, maxLength);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function normalizeWebsiteUrl(value: string) {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  const parsedUrl = new URL(withProtocol);
  if (!["http:", "https:"].includes(parsedUrl.protocol)) throw new Error("Invalid URL");
  return parsedUrl.toString();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = cleanValue(body.name, 100);
    const email = cleanValue(body.email, 254);
    const phone = cleanValue(body.phone, 50);
    const address = cleanValue(body.address, 500);
    const businessName = cleanValue(body.businessName, 200);
    const businessDetails = cleanValue(body.businessDetails, 4000);
    const rawReferenceWebsites = Array.isArray(body.referenceWebsites)
      ? body.referenceWebsites
      : [body.referenceWebsite];
    const enteredReferenceWebsites = rawReferenceWebsites
      .map((website: unknown) => cleanValue(website, 500))
      .filter(Boolean);
    const message = cleanValue(body.message, 4000);

    if (!name || !email || !phone || !businessName || !businessDetails) {
      return Response.json(
        { success: false, message: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (enteredReferenceWebsites.length > 10) {
      return Response.json(
        { success: false, message: "You can add up to 10 reference websites." },
        { status: 400 },
      );
    }

    let referenceWebsites: string[];
    try {
      referenceWebsites = enteredReferenceWebsites.map(normalizeWebsiteUrl);
    } catch {
        return Response.json(
          { success: false, message: "Please enter a valid reference website URL." },
          { status: 400 },
        );
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
      console.error("Website project enquiry SMTP configuration is missing.");
      return Response.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 465),
      secure: SMTP_SECURE === "true",
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    });

    const details = [
      ["Name", name],
      ["Email", email],
      ["Contact No.", phone],
      ["Address", address || "Not provided"],
      ["Business Name", businessName],
      ["Business Details", businessDetails],
      ["Reference Websites", referenceWebsites.length ? referenceWebsites.join("\n") : "Not provided"],
      ["Message", message || "Not provided"],
    ] as const;

    const text = `New website development project enquiry\n\n${details
      .map(([label, value]) => `${label}:\n${value}`)
      .join("\n\n")}`;

    const htmlRows = details
      .map(
        ([label, value]) => `<tr>
          <td style="width:190px;padding:12px 14px;background:#f7fafc;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;font-weight:700;vertical-align:top">${escapeHtml(label)}</td>
          <td style="padding:12px 14px;border-bottom:1px solid #e2e8f0;color:#071827;font-size:14px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(value)}</td>
        </tr>`,
      )
      .join("");

    await transporter.sendMail({
      from: `"ZTERABYTE Website" <${SMTP_USER}>`,
      to: "info@zterabyte.com",
      replyTo: email,
      subject: "New Website Development Project Enquiry",
      text,
      html: `<!DOCTYPE html>
<html><body style="margin:0;padding:28px 14px;background:#f3f6f9;font-family:Arial,Helvetica,sans-serif;color:#071827">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:720px;margin:0 auto;background:#fff;border-radius:14px;overflow:hidden">
    <tr><td style="padding:24px 30px;background:#071827;color:#fff"><div style="font-size:24px;font-weight:800;color:#53a6ff">ZTERABYTE</div><div style="margin-top:6px;font-size:13px;color:#cbd5e1">Website project enquiry</div></td></tr>
    <tr><td style="padding:26px 30px"><h1 style="margin:0 0 8px;font-size:22px">New website project request</h1><p style="margin:0 0 20px;color:#64748b;font-size:14px;line-height:1.6">A visitor submitted a website development enquiry.</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e2e8f0;border-collapse:collapse">${htmlRows}</table></td></tr>
  </table>
</body></html>`,
    });

    return Response.json({ success: true, message: "Project enquiry sent successfully." });
  } catch (error) {
    console.error("Website project enquiry email error:", error);
    return Response.json(
      { success: false, message: "Unable to send your enquiry. Please try again." },
      { status: 500 },
    );
  }
}
