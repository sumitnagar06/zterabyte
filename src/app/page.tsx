import type { Metadata } from "next";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import Hero from "@/components/home/Hero";
import TrustStats from "@/components/home/TrustStats";
import Services from "@/components/home/Services";
import DomainSection from "@/components/home/DomainSection";
// import HostingPlans from "@/components/home/HostingPlans";
// import EmailHosting from "@/components/home/EmailHosting";
// import Development from "@/components/home/Development";
// import DesignServices from "@/components/home/DesignServices";
// import Marketing from "@/components/home/Marketing";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import HomeCTA from "@/components/home/HomeCTA";

const homeTitle =
  "Best Website Development and Digital Marketing Company in Kota | ZTERABYTE";
const homeDescription =
  "Looking for website development and digital marketing company in Kota, Rajasthan? Zterabyte offers web design, software development, SEO, digital marketing and eCommerce solutions for businesses. Wesbite development company near me, web development company in Kota, website designing company in Kota, software development company in Kota, digital marketing company in Kota, SEO services in Kota, eCommerce solutions in Kota.";
const socialImage = "https://www.zterabyte.com/images/zterabyte.jpg";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  openGraph: {
    type: "website",
    url: "https://www.zterabyte.com/",
    title: homeTitle,
    description: homeDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [socialImage],
  },
};

export default function Home() {
  return (
    <>
      <LocalBusinessSchema />

      <Hero />

      <TrustStats />

      <Services />

      <DomainSection />

      {/* <HostingPlans /> */}

      {/* <EmailHosting /> */}

      {/* <Development /> */}

      {/* <DesignServices /> */}

      {/* <Marketing /> */}

      <WhyChooseUs />

      <Process />

      <Testimonials />

      <HomeCTA />
    </>
  );
}
