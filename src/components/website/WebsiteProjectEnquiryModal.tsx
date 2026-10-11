"use client";

import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  FiBriefcase,
  FiCheckCircle,
  FiFileText,
  FiLink,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiPlus,
  FiSend,
  FiTrash2,
  FiUser,
  FiX,
} from "react-icons/fi";

type ProjectForm = {
  name: string;
  email: string;
  phone: string;
  address: string;
  businessName: string;
  businessDetails: string;
  referenceWebsites: string[];
  message: string;
};

const emptyForm: ProjectForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  businessName: "",
  businessDetails: "",
  referenceWebsites: [""],
  message: "",
};

export default function WebsiteProjectEnquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !submitted) return;
    const closeTimer = window.setTimeout(() => setIsOpen(false), 10_000);
    return () => window.clearTimeout(closeTimer);
  }, [isOpen, submitted]);

  function closeModal() {
    setIsOpen(false);
  }

  function updateField(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.currentTarget;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function updateReferenceWebsite(index: number, value: string) {
    setForm((current) => ({
      ...current,
      referenceWebsites: current.referenceWebsites.map((website, websiteIndex) =>
        websiteIndex === index ? value : website,
      ),
    }));
  }

  function normalizeReferenceWebsite(index: number) {
    setForm((current) => ({
      ...current,
      referenceWebsites: current.referenceWebsites.map((website, websiteIndex) => {
        const trimmedWebsite = website.trim();
        if (websiteIndex !== index || !trimmedWebsite || /^https?:\/\//i.test(trimmedWebsite)) {
          return website;
        }
        return `https://${trimmedWebsite}`;
      }),
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/website-project-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send your project enquiry.");
      }
      setSubmitted(true);
      setForm(emptyForm);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to send your project enquiry. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSubmitted(false);
          setSubmitError("");
          setIsOpen(true);
        }}
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#006cb5] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#0086dc]"
      >
        Get Started <FiSend />
      </button>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-[#071827]/70 p-2 backdrop-blur-sm sm:items-center sm:p-4"
            onMouseDown={(event) =>
              event.target === event.currentTarget && closeModal()
            }
          >
            <section className="relative my-2 w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl sm:my-6 sm:max-h-[calc(100dvh-3rem)] sm:rounded-3xl">
              <header className="relative bg-[#071827] px-5 py-5 text-white sm:px-8 sm:py-6">
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close project enquiry form"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  <FiX />
                </button>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#006cb5]/20 px-3 py-1.5 text-xs font-bold text-[#70c8fa]">
                  <FiCheckCircle /> Website Project Enquiry
                </span>
                <h2 className="mt-4 pr-10 text-2xl font-black sm:text-3xl">
                  Tell us about your project
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Share a few details and our team will get in touch to discuss
                  your website.
                </p>
              </header>

              <form
                onSubmit={handleSubmit}
                className="max-h-[calc(100dvh-13rem)] space-y-5 overflow-y-auto px-5 py-5 sm:px-8 sm:py-7"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-semibold text-[#071827]">
                    Name *
                    <span className="relative mt-2 block">
                      <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        required
                        name="name"
                        value={form.name}
                        onChange={updateField}
                        autoComplete="name"
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-normal outline-none transition focus:border-[#006cb5] focus:bg-white focus:ring-2 focus:ring-[#006cb5]/10"
                      />
                    </span>
                  </label>

                  <label className="text-sm font-semibold text-[#071827]">
                    Email *
                    <span className="relative mt-2 block">
                      <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        required
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={updateField}
                        autoComplete="email"
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-normal outline-none transition focus:border-[#006cb5] focus:bg-white focus:ring-2 focus:ring-[#006cb5]/10"
                      />
                    </span>
                  </label>

                  <label className="text-sm font-semibold text-[#071827]">
                    Contact No. *
                    <span className="relative mt-2 block">
                      <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={updateField}
                        autoComplete="tel"
                        placeholder="Your contact number"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-normal outline-none transition focus:border-[#006cb5] focus:bg-white focus:ring-2 focus:ring-[#006cb5]/10"
                      />
                    </span>
                  </label>

                  <label className="text-sm font-semibold text-[#071827]">
                    Address
                    <span className="relative mt-2 block">
                      <FiMapPin className="absolute left-4 top-4 text-slate-400" />
                      <textarea
                        name="address"
                        value={form.address}
                        onChange={updateField}
                        autoComplete="street-address"
                        rows={1}
                        placeholder="Your address"
                        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-normal outline-none transition focus:border-[#006cb5] focus:bg-white focus:ring-2 focus:ring-[#006cb5]/10"
                      />
                    </span>
                  </label>

                  <label className="text-sm font-semibold text-[#071827] sm:col-span-2">
                    Your Business Name (the name you want on the website) *
                    <span className="relative mt-2 block">
                      <FiBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        required
                        name="businessName"
                        value={form.businessName}
                        onChange={updateField}
                        placeholder="Business or brand name"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-normal outline-none transition focus:border-[#006cb5] focus:bg-white focus:ring-2 focus:ring-[#006cb5]/10"
                      />
                    </span>
                  </label>

                  <label className="text-sm font-semibold text-[#071827] sm:col-span-2">
                    Your Business Details *
                    <span className="relative mt-2 block">
                      <FiFileText className="absolute left-4 top-4 text-slate-400" />
                      <textarea
                        required
                        name="businessDetails"
                        value={form.businessDetails}
                        onChange={updateField}
                        rows={3}
                        placeholder="Tell us about your business, audience, services and website goals"
                        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-normal outline-none transition focus:border-[#006cb5] focus:bg-white focus:ring-2 focus:ring-[#006cb5]/10"
                      />
                    </span>
                  </label>

                  <div className="space-y-3 text-sm font-semibold text-[#071827] sm:col-span-2">
                    <span>Reference Websites</span>
                    {form.referenceWebsites.map((website, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <span className="relative block flex-1">
                          <FiLink className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            type="text"
                            inputMode="url"
                            autoComplete="url"
                            value={website}
                            onChange={(event) => updateReferenceWebsite(index, event.currentTarget.value)}
                            onBlur={() => normalizeReferenceWebsite(index)}
                            placeholder="example.com"
                            aria-label={`Reference website ${index + 1}`}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-normal outline-none transition focus:border-[#006cb5] focus:bg-white focus:ring-2 focus:ring-[#006cb5]/10"
                          />
                        </span>
                        {form.referenceWebsites.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setForm((current) => ({
                              ...current,
                              referenceWebsites: current.referenceWebsites.filter((_, websiteIndex) => websiteIndex !== index),
                            }))}
                            aria-label={`Remove reference website ${index + 1}`}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          >
                            <FiTrash2 />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      disabled={form.referenceWebsites.length >= 10}
                      onClick={() => setForm((current) => ({
                        ...current,
                        referenceWebsites: [...current.referenceWebsites, ""],
                      }))}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#006cb5] transition hover:text-[#004f86] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FiPlus /> Add another reference website
                    </button>
                  </div>

                  <label className="text-sm font-semibold text-[#071827] sm:col-span-2">
                    Message
                    <span className="relative mt-2 block">
                      <FiMessageSquare className="absolute left-4 top-4 text-slate-400" />
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={updateField}
                        rows={3}
                        placeholder="Anything else you would like us to know?"
                        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-normal outline-none transition focus:border-[#006cb5] focus:bg-white focus:ring-2 focus:ring-[#006cb5]/10"
                      />
                    </span>
                  </label>
                </div>

                {submitted && (
                  <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-800">
                    Your project enquiry has been sent. Our team will contact you soon.
                  </p>
                )}
                {submitError && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#006cb5] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#004f86] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Sending..." : "Submit Project Details"}
                    <FiSend />
                  </button>
                </div>
              </form>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}
