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
const defaultHeroImage = "/images/hero/professional-website-development.png";

// Keep one object here for a single static banner, or add more objects for an auto-slider.
const slides = [
  {
    eyebrow: "Web Solutions",
    title: "Website Development",
    headline: ["Build Your Website.", "Grow Your Business.", "Get More Customers."],
    description:
      "Get a professional, mobile-friendly and SEO-optimized website that helps your business attract more customers, build trust and grow online. From business websites to eCommerce stores, we deliver powerful digital solutions under one roof.",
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

      <div className="relative mx-auto grid min-h-[980px] max-w-7xl items-stretch gap-12 px-5 py-20 sm:px-8 lg:min-h-[620px] lg:grid-cols-2 lg:px-6 lg:py-16">

        {/* Left Content */}
        <div className="flex min-h-[520px] flex-col justify-center lg:min-h-[520px]" aria-live="polite">

          {/* <p className="mb-5 text-base font-medium text-[#071827]">Everything Your Business Needs to Get Online.</p> */}

          <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-[#071827] sm:text-5xl lg:text-6xl">
            {slide.headline[0]} {" "}
            <span className="text-[#006cb5]">{slide.headline[1]}</span>{" "}
            {slide.headline[2]}

          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            {slide.description} Backed by hosting experts, your complete online presence stays managed under one roof.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-slate-700 sm:text-base">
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
          <div className="mt-9 grid gap-3 sm:grid-cols-3">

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

          </div>

        </div>

        {/* Service Slider */}
        <div className="relative h-full" aria-label={`${slide.title} promotional image`}>
          <div className="relative h-full min-h-[520px] overflow-hidden rounded-2xl border border-[#006cb5]/15 bg-slate-50 shadow-[0_24px_70px_rgba(0,108,181,0.14)]">
            <Image
              src={slide.image}
              alt={`${slide.title} promotional banner`}
              fill
              priority={activeSlide === 0}
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
