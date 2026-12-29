"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  FiArrowRight,
  FiCheckCircle,
  FiCode,
} from "react-icons/fi";

// Replace these image paths whenever you want to update the promotional banners.
const defaultHeroImage = "/images/hero/professional-website-development-in-kota.png";

// Keep one object here for a single static banner, or add more objects for an auto-slider.
const slides = [
  {
    eyebrow: "Web Solutions",
    title: "Website Development",
    headline: ["Build Your Website.", "Grow Your Business."],
    description:
      "Get a professional, responsive and SEO-friendly website for your business. We offer affordable website design, WordPress, Shopify, React and Next.js development services in Kota and across India.",
    tagline: "Build a website that works as hard as your business.",
    icon: FiCode,
    features: ["Custom Website Design & Development", "SEO-Friendly & Mobile Responsive", "Fast Loading & Secure Websites"],
    href: "/website-development/web-development",
    image: defaultHeroImage,
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (slides.length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[activeSlide] ?? {
    eyebrow: "Digital Solutions",
    title: "ZTERABYTE",
    headline: ["Build Your Digital Future.", "Grow Your Business.", "Online."],
    description: "Everything your business needs to build, launch and grow online.",
    features: ["Affordable Solutions", "Expert Development Support", "Complete Digital Services"],
    href: "/services",
    image: defaultHeroImage,
  };

  return (
    <section className="relative overflow-hidden bg-white">

      {/* Background Glow */}
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#006cb5]/10 blur-3xl" />

      <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#006cb5]/5 blur-3xl" />

      <div className="relative mx-auto grid min-h-[980px] max-w-7xl items-stretch gap-12 px-5 py-20 sm:px-8 lg:min-h-[620px] lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:px-6 lg:py-16">

        {/* Left Content */}
        <div className="flex min-h-[520px] flex-col mt-1 lg:min-h-[560px]" aria-live="polite">

          <h1 className="mb-2 text-base font-bold text-[#071827]">Professional Website Development in Kota, Rajasthan</h1>

          <h2 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-[#071827] sm:text-5xl lg:text-[2.35rem]">
            {slide.headline[0]} {" "}
            <span className="text-[#006cb5]">{slide.headline[1]}</span>{" "}
            {slide.headline[2]}

          </h2>

          <p className="mt-3 max-w-xl text-justify text-base leading-6 text-slate-600 sm:text-sm">
            {slide.description}
          </p>

          <ul className="mt-4 space-y-3 text-sm text-slate-700 sm:text-sm">
            {slide.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <FiCheckCircle className="shrink-0 text-[#10b981]" />
                <span className="border-b border-dashed border-slate-300 pb-0.5">{feature}</span>
              </li>
            ))}
          </ul>

          {/* <div className="mt-7 flex flex-wrap items-end gap-3">
            <span className="text-sm font-semibold text-[#071827]">Starting from</span>
            <span className="text-4xl font-bold leading-none text-[#006cb5]">₹69.00</span>
            <span className="pb-1 text-base text-[#071827]">/mo</span>
          </div> */}

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">

            <Link
              href={slide.href}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#006cb5] px-7 py-3.5 font-semibold text-white transition hover:bg-[#0082d8]"
            >
              Get Started
              <FiArrowRight />
            </Link>

            {/* <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-[#006cb5]/25 bg-[#006cb5]/5 px-6 py-3.5 font-semibold text-[#006cb5] transition hover:bg-[#006cb5]/10"
            >
              Explore Services
            </Link> */}

          </div>

          {/* Trust Points */}
          {/* <div className="mt-9 grid gap-3 sm:grid-cols-3">

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <FiCheckCircle className="text-[#10b981]" />
              Affordable Price
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <FiCheckCircle className="text-[#10b981]" />
              Expert Support
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <FiCheckCircle className="text-[#10b981]" />
              Complete Digital Solutions
            </div>

          </div> */}

        </div>

        {/* Service Slider */}
        <div className="relative h-auto lg:h-full" aria-label={`${slide.title} promotional image`}>
          <div className="relative overflow-hidden rounded-2xl border border-[#006cb5]/15 bg-slate-50 shadow-[0_24px_70px_rgba(0,108,181,0.14)]">
            <Image
              src={slide.image}
              alt={`${slide.title} promotional banner`}
              width={1536}
              height={1024}
              priority={activeSlide === 0}
              className="block h-auto w-full"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
