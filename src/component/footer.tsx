
"use client";

import Link from "next/link";
import Image from "next/image";
import { Oxanium } from "next/font/google";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  ChevronRight,
  CalendarDays,
  MessageSquare,
  LifeBuoy,
  Globe2,
  Sparkles,
} from "lucide-react";

const oxanium = Oxanium({
  subsets: ["latin"],
});

// ======================================================
// FOOTER NAVIGATION DATA
// ======================================================

const footerLinks = [
  {
    title: "Company",
    href: "/company",
    links: [
      { label: "About Us", href: "/company/about" },
      { label: "Our Story", href: "/company/story" },
      { label: "Our Team", href: "/company/team" },
      { label: "Careers", href: "/company/careers" },
      { label: "Our Leadership", href: "/company/leadership" },
    ],
  },
  {
    title: "Solutions",
    href: "/solutions",
    links: [
      { label: "Web Design", href: "/solutions/web-design" },
      { label: "Software Design", href: "/solutions/software-design" },
      { label: "Graphic Design", href: "/solutions/graphic-design" },
      { label: "Video Editing", href: "/solutions/video-editing" },
      { label: "Social Media Management", href: "/solutions/social-media" },
    ],
  },
  {
    title: "Insight",
    href: "/insight",
    links: [
      { label: "Blog", href: "/insight/blog" },
      { label: "News", href: "/insight/news" },
      { label: "Guides", href: "/insight/guides" },
      { label: "Downloads", href: "/insight/downloads" },
      { label: "Events", href: "/insight/events" },
    ],
  },
  {
    title: "Pricing",
    href: "/pricing",
    links: [
      { label: "Packages", href: "/pricing/packages" },
      { label: "Cost Calculator", href: "/pricing/calculator" },
      { label: "Request Quote", href: "/pricing/quote" },
      { label: "Maintenance Plans", href: "/pricing/maintenance" },
      { label: "FAQ", href: "/pricing/faq" },
    ],
  },
  {
    title: "Portfolio",
    href: "/portfolio",
    links: [
      { label: "All Projects", href: "/portfolio/projects" },
      { label: "Case Studies", href: "/portfolio/case-studies" },
      { label: "Client Success Stories", href: "/portfolio/success-stories" },
      { label: "Technologies Used", href: "/portfolio/tech-used" },
      { label: "Project Gallery", href: "/portfolio/gallery" },
    ],
  },
  {
    title: "Technologies",
    href: "/technologies",
    links: [
      { label: "Frontend Technologies", href: "/technologies/frontend" },
      { label: "Backend Technologies", href: "/technologies/backend" },
      { label: "Mobile Technologies", href: "/technologies/mobile" },
      { label: "Cloud & DevOps", href: "/technologies/cloud" },
      { label: "Database Technologies", href: "/technologies/database" },
      { label: "AI & Emerging Tech", href: "/technologies/ai" },
    ],
  },
  {
    title: "Contact",
    href: "/contact",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Book a Meeting", href: "/contact/meeting" },
      { label: "Request a Quote", href: "/contact/quote" },
      { label: "Support Center", href: "/contact/support" },
      { label: "Office Locations", href: "/contact/locations" },
    ],
  },
];

const quickActions = [
  {
    label: "Let's Talk",
    description: "Discuss your next project",
    href: "/contact",
    icon: MessageSquare,
  },
  {
    label: "Book a Meeting",
    description: "Schedule a consultation",
    href: "/contact/meeting",
    icon: CalendarDays,
  },
  {
    label: "Need Support?",
    description: "We're here to help",
    href: "/contact/support",
    icon: LifeBuoy,
  },
];

// ======================================================
// FOOTER COMPONENT
// ======================================================

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
    });
  };

  return (
    <footer
      className={`${oxanium.className} relative isolate overflow-hidden bg-[#080e1a] text-slate-300`}
    >
      {/* ================================================ */}
      {/* BACKGROUND DECORATIONS                           */}
      {/* ================================================ */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-orange-600/10 blur-[140px]" />

        <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      {/* TOP GRADIENT LINE */}

      <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">

        {/* ============================================== */}
        {/* 01 — CALL TO ACTION                            */}
        {/* ============================================== */}

        <section className="relative mt-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#172131] via-[#111827] to-[#0b1220] p-7 sm:p-10 lg:mt-16 lg:p-12">

          {/* Decorative Elements */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-orange-500/15 blur-[90px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/5"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full border border-white/5"
          />

          <div className="relative z-10 flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

            {/* CTA Content */}

            <div className="max-w-2xl">

              <div className="mb-5 flex items-center gap-2">
                <Sparkles size={16} className="text-amber-400" />

                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-400">
                  Let's build something great
                </span>
              </div>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Your vision.
                <br />
                <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-orange-500 bg-clip-text text-transparent">
                  Our technology.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                Transform your ideas into powerful digital
                experiences. Let's create innovative solutions
                that move your business forward.
              </p>

            </div>

            {/* CTA Buttons */}

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">

              <Link
                href="/get-started"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-orange-500/30"
              >
                <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/20 blur-md transition-all duration-700 group-hover:left-[150%]" />

                <span className="relative">
                  Start Your Project
                </span>

                <ArrowUpRight
                  size={19}
                  className="relative transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact/meeting"
                className="group inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-orange-400/50 hover:bg-white/10"
              >
                <CalendarDays
                  size={18}
                  className="text-amber-400"
                />

                Book a Meeting
              </Link>

            </div>
          </div>
        </section>

        {/* ============================================== */}
        {/* 02 — BRAND & QUICK ACTIONS                     */}
        {/* ============================================== */}

        <section className="grid gap-10 border-b border-white/10 py-12 lg:grid-cols-[1fr_1.8fr] lg:items-center lg:py-14">

          {/* Brand Information */}

          <div>

            <Link
              href="/"
              className="inline-flex rounded-xl bg-white px-4 py-2 transition-opacity hover:opacity-90"
            >
              <Image
                src="/images/EM web nav logo LightT .png"
                alt="Easymaster IT Solution"
                width={210}
                height={58}
                className="h-auto w-[210px] object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-[1.9] text-slate-400">
              Empowering businesses through innovative
              technology, creative design and scalable digital
              solutions. Your partner in digital transformation.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-400">
              <Globe2 size={16} className="text-orange-400" />

              Technology. Creativity. Innovation.
            </div>

          </div>

          {/* Quick Contact Cards */}

          <div className="grid gap-3 sm:grid-cols-3">

            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.label}
                  href={action.href}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:bg-orange-500/5"
                >
                  <div className="mb-4 flex items-center justify-between">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/15 bg-orange-500/10 text-orange-400 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                      <Icon size={21} strokeWidth={1.7} />
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-slate-600 transition-colors group-hover:text-orange-400"
                    />

                  </div>

                  <h3 className="text-sm font-bold text-white">
                    {action.label}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {action.description}
                  </p>

                </Link>
              );
            })}

          </div>
        </section>

        {/* ============================================== */}
        {/* 03 — MAIN FOOTER NAVIGATION                    */}
        {/* ============================================== */}

        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 lg:py-16"
        >

          {footerLinks.map((section) => (
            <div key={section.title}>

              {/* Column Heading */}

              <Link
                href={section.href}
                className="group inline-flex items-center gap-2 text-[15px] font-bold text-white transition-colors hover:text-orange-400"
              >
                {section.title}

                <ArrowUpRight
                  size={13}
                  className="text-orange-400 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              </Link>

              <div className="mb-6 mt-3 h-[2px] w-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />

              {/* Column Links */}

              <ul className="space-y-3.5">

                {section.links.map((link) => (
                  <li key={link.href}>

                    <Link
                      href={link.href}
                      className="group flex items-start gap-1.5 text-[13px] font-medium leading-relaxed text-slate-400 transition-colors duration-200 hover:text-orange-400"
                    >
                      <ChevronRight
                        size={13}
                        className="mt-[3px] shrink-0 text-slate-600 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-orange-400"
                      />

                      <span>{link.label}</span>
                    </Link>

                  </li>
                ))}

              </ul>
            </div>
          ))}

        </nav>

        {/* ============================================== */}
        {/* 04 — PROJECT INQUIRY STRIP                     */}
        {/* ============================================== */}

        <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-4">

            <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 sm:flex">
              <MessageSquare size={21} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">
                Have a project in mind?
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Let's turn your ideas into digital reality.
              </p>
            </div>

          </div>

          <Link
            href="/contact/quote"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-amber-400 transition-colors hover:text-orange-300"
          >
            Request a Free Quote

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

        </div>

      </div>

      {/* ================================================ */}
      {/* 05 — BOTTOM FOOTER                               */}
      {/* ================================================ */}

      <div className="border-t border-white/10 bg-black/20">

        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:px-10">

          {/* Copyright */}

          <p className="text-center text-xs leading-relaxed text-slate-500 lg:text-left">
            © {currentYear}{" "}

            <Link
              href="/"
              className="font-semibold text-slate-300 transition-colors hover:text-orange-400"
            >
              Easymaster IT Solution.
            </Link>

            {" "}All rights reserved.
          </p>

          {/* Bottom Navigation */}

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">

            <Link
              href="/company/about"
              className="text-xs text-slate-400 transition-colors hover:text-orange-400"
            >
              About Us
            </Link>

            <Link
              href="/pricing/faq"
              className="text-xs text-slate-400 transition-colors hover:text-orange-400"
            >
              FAQ
            </Link>

            <Link
              href="/contact/support"
              className="text-xs text-slate-400 transition-colors hover:text-orange-400"
            >
              Support
            </Link>

          </div>

          {/* Back To Top */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex items-center gap-3 text-xs font-semibold text-slate-400 transition-colors hover:text-orange-400"
          >
            Back to top

            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white">
              <ArrowUp size={18} />
            </span>
          </button>

        </div>
      </div>

    </footer>
  );
}
