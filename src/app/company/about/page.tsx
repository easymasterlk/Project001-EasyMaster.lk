"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

import {
  ArrowDown,
  ArrowRight,
  Target,
  Eye,
  Lightbulb,
  Heart,
  Compass,
  Flag,
  CheckCircle2,
  Workflow,
  Handshake,
  Sparkles,
  Code2,
  Users,
  ShieldCheck,
  TrendingUp,
  Palette,
  Layers3,
  Rocket,
  MessageCircle,
  Search,
  PencilRuler,
  Settings2,
  RefreshCw,
  Building2,
  UserRound,
  BriefcaseBusiness,
  Globe2,
  BookOpen,
} from "lucide-react";



const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
const foundationItems = [
  {
    number: "01",
    title: "Mission",
    subtitle: "Why we exist",
    description:
      "The reason behind our work and the value we aim to create.",
    href: "#mission",
  },
  {
    number: "02",
    title: "Vision",
    subtitle: "Where we want to go",
    description:
      "The future we are working towards through technology and creativity.",
    href: "#vision",
  },
  {
    number: "03",
    title: "Purpose",
    subtitle: "Why we do what we do",
    description:
      "The motivation that turns ideas into meaningful opportunities.",
    href: "#purpose",
  },
  {
    number: "04",
    title: "Values",
    subtitle: "What we believe in",
    description:
      "The beliefs that shape our relationships and everyday work.",
    href: "#values",
  },
  {
    number: "05",
    title: "Principles",
    subtitle: "How we make decisions",
    description:
      "The standards that guide our thinking and actions.",
    href: "#principles",
  },
  {
    number: "06",
    title: "Goals",
    subtitle: "What we want to achieve",
    description:
      "The meaningful progress we aim to make as a company.",
    href: "#goals",
  },
  {
    number: "07",
    title: "Objectives",
    subtitle: "Specific targets",
    description:
      "Practical areas of focus that help turn goals into action.",
    href: "#objectives",
  },
  {
    number: "08",
    title: "Strategy",
    subtitle: "How we will achieve them",
    description:
      "Our approach to understanding, planning, creating, and improving.",
    href: "#strategy",
  },
  {
    number: "09",
    title: "Commitments",
    subtitle: "What we promise",
    description:
      "The responsibilities we aim to uphold with our stakeholders.",
    href: "#commitments",
  },
  {
    number: "10",
    title: "Philosophy",
    subtitle: "How we think and operate",
    description:
      "The mindset behind how we approach technology and progress.",
    href: "#philosophy",
  },
];






const foundationThemes = [
  {
    activeBg: "from-orange-600 via-orange-500 to-amber-500",
    inactiveBg: "from-orange-50 to-orange-100",
    text: "text-orange-600",
    border: "border-orange-200",
    button: "bg-white/20 hover:bg-white/30",
    progress: "bg-white",
  },
  {
    activeBg: "from-orange-500 via-orange-400 to-amber-400",
    inactiveBg: "from-orange-50 to-amber-100",
    text: "text-orange-500",
    border: "border-orange-200",
    button: "bg-white/20 hover:bg-white/30",
    progress: "bg-white",
  },
  {
    activeBg: "from-amber-500 via-orange-400 to-orange-300",
    inactiveBg: "from-amber-50 to-orange-100",
    text: "text-amber-600",
    border: "border-amber-200",
    button: "bg-white/20 hover:bg-white/30",
    progress: "bg-white",
  },
  {
    activeBg: "from-yellow-500 via-amber-400 to-orange-400",
    inactiveBg: "from-yellow-50 to-amber-100",
    text: "text-yellow-600",
    border: "border-yellow-200",
    button: "bg-white/20 hover:bg-white/30",
    progress: "bg-white",
  },
  {
    activeBg: "from-orange-500 via-orange-400 to-rose-400",
    inactiveBg: "from-orange-50 to-rose-100",
    text: "text-orange-600",
    border: "border-orange-200",
    button: "bg-white/20 hover:bg-white/30",
    progress: "bg-white",
  },
  {
    activeBg: "from-amber-400 via-orange-400 to-orange-500",
    inactiveBg: "from-amber-50 to-orange-100",
    text: "text-amber-600",
    border: "border-amber-200",
    button: "bg-white/20 hover:bg-white/30",
    progress: "bg-white",
  },
  {
    activeBg: "from-orange-400 via-amber-400 to-yellow-400",
    inactiveBg: "from-orange-50 to-yellow-100",
    text: "text-orange-500",
    border: "border-orange-200",
    button: "bg-white/20 hover:bg-white/30",
    progress: "bg-white",
  },
  {
    activeBg: "from-amber-500 via-yellow-400 to-orange-400",
    inactiveBg: "from-amber-50 to-yellow-100",
    text: "text-amber-600",
    border: "border-amber-200",
    button: "bg-white/20 hover:bg-white/30",
    progress: "bg-white",
  },
  {
    activeBg: "from-orange-600 via-amber-500 to-yellow-500",
    inactiveBg: "from-orange-50 to-amber-100",
    text: "text-orange-600",
    border: "border-orange-200",
    button: "bg-white/20 hover:bg-white/30",
    progress: "bg-white",
  },
  {
  activeBg: "from-orange-600 via-orange-500 to-amber-400",
  inactiveBg: "from-orange-100 to-amber-100",
  text: "text-orange-600",
  border: "border-orange-200",
  button: "bg-white/20 hover:bg-white/30",
  progress: "bg-white",
},
];

const inactiveFoundationColors = [
  "from-[#f8b27a] via-[#f6a15f] to-[#f28b45]",
  "from-[#ffc08d] via-[#f9a96a] to-[#f29452]",
  "from-[#f7b57f] via-[#f2a064] to-[#eb8a49]",
  "from-[#f6c26f] via-[#f2ad52] to-[#e99a35]",
  "from-[#f7ad82] via-[#f3986f] to-[#ec8158]",
  "from-[#f7bb73] via-[#f2a654] to-[#e99236]",
  "from-[#f6b08d] via-[#f39b73] to-[#eb845c]",
  "from-[#f7b97e] via-[#f3a264] to-[#ed8c49]",
  "from-[#f3a56c] via-[#ef9153] to-[#e67d3b]",
  "from-[#efb75f] via-[#eaa046] to-[#df8a2f]",
];







const values = [
  {
    title: "Creativity",
    description:
      "We explore fresh perspectives and encourage original thinking to create solutions that stand out and serve a purpose.",
    icon: Lightbulb,
  },
  {
    title: "Integrity",
    description:
      "We value honesty, transparency, responsibility, and trust in every interaction and commitment.",
    icon: ShieldCheck,
  },
  {
    title: "Collaboration",
    description:
      "We believe meaningful outcomes are built through shared ideas, open communication, and respect for different perspectives.",
    icon: Users,
  },
  {
    title: "Quality",
    description:
      "We aim to deliver thoughtful, reliable, and well-crafted work with attention to detail.",
    icon: CheckCircle2,
  },
  {
    title: "Growth Mindset",
    description:
      "We remain curious, learn from experience, and continuously improve our skills, processes, and solutions.",
    icon: TrendingUp,
  },
  {
    title: "People First",
    description:
      "We consider the needs, experiences, and goals of the people who use and benefit from what we create.",
    icon: Heart,
  },
];


const valueImages: Record<string, string> = {
  Creativity:
    "/images/companypage/companyculture/creativity.jpg",

  Integrity:
    "/images/companypage/companyculture/integrity.jpg",

  Collaboration:
    "/images/companypage/companyculture/collaboration.jpg",

  Quality:
    "/images/companypage/companyculture/quality.jpg",

  "Growth Mindset":
    "/images/companypage/companyculture/Growth_mindset.jpg",

  "People First":
    "/images/companypage/companyculture/people_first.jpg",
};







const valueThemes = [
  {
    bg: "from-orange-50 via-[#fff5ec] to-[#ffe8d4]",
    border: "border-orange-300",
    icon: "from-orange-600 to-orange-400",
    glow: "bg-orange-300/35",
  },
  {
    bg: "from-[#fff3e7] via-orange-50 to-amber-100/80",
    border: "border-orange-300",
    icon: "from-[#f97316] to-[#fb923c]",
    glow: "bg-amber-300/35",
  },
  {
    bg: "from-[#fff0e4] via-[#fff7ed] to-[#ffedd5]",
    border: "border-[#fb923c]",
    icon: "from-[#ea580c] to-[#f97316]",
    glow: "bg-orange-400/30",
  },
  {
    bg: "from-amber-50 via-orange-50 to-[#ffe6c7]",
    border: "border-amber-300",
    icon: "from-[#f59e0b] to-[#f97316]",
    glow: "bg-amber-300/35",
  },
  {
    bg: "from-[#fff2df] via-[#fff7ed] to-[#fed7aa]",
    border: "border-orange-300",
    icon: "from-[#fb923c] to-[#f59e0b]",
    glow: "bg-orange-300/35",
  },
  {
    bg: "from-[#fff0e8] via-orange-50 to-[#ffdfc2]",
    border: "border-[#fb923c]",
    icon: "from-[#f97316] to-[#fbbf24]",
    glow: "bg-orange-400/30",
  },
];

const principles = [
  {
    title: "Understand Before We Build",
    description:
      "We take time to understand the problem, audience, and objectives before choosing a solution.",
  },
  {
    title: "Keep It Simple and Useful",
    description:
      "We value clarity and usability, creating solutions that are practical rather than unnecessarily complicated.",
  },
  {
    title: "Design With People in Mind",
    description:
      "We consider user needs and experiences throughout the planning, design, and development process.",
  },
  {
    title: "Choose Progress Over Assumptions",
    description:
      "We use feedback, learning, and thoughtful evaluation to improve our decisions.",
  },
  {
    title: "Take Ownership",
    description:
      "We approach our responsibilities with accountability, care, and a commitment to follow through.",
  },
  {
    title: "Improve Continuously",
    description:
      "We treat every project and experience as an opportunity to learn and do better.",
  },
];

const goals = [
  {
    title: "Deliver Meaningful Digital Solutions",
    description:
      "Create solutions that address real needs and contribute to better experiences and outcomes.",
    icon: Code2,
  },
  {
    title: "Build Lasting Client Relationships",
    description:
      "Develop trust through clear communication, reliable collaboration, and consistent support.",
    icon: Handshake,
  },
  {
    title: "Strengthen Our Capabilities",
    description:
      "Keep developing our knowledge across software, design, digital services, and emerging technologies.",
    icon: Layers3,
  },
  {
    title: "Encourage Innovation",
    description:
      "Explore new ideas and technologies that can improve the way people and businesses work.",
    icon: Rocket,
  },
  {
    title: "Grow as a Collaborative Team",
    description:
      "Create an environment where people can contribute, learn, and develop together.",
    icon: Users,
  },
];

const objectiveThemes = [
  "from-[#f05a00] via-[#f97316] to-[#fb923c]",
  "from-[#f97316] via-[#fb7c1f] to-[#fb923c]",
  "from-[#fb7c1f] via-[#fb923c] to-[#fd9d45]",
  "from-[#f97316] via-[#f59e0b] to-[#fbbf24]",
  "from-[#fb923c] via-[#f59e0b] to-[#fbbf24]",
  "from-[#ea580c] via-[#f97316] to-[#f59e0b]",
];



const objectives = [
  "Improve project planning, communication, development, and quality assurance practices.",
  "Prioritize usability, accessibility, responsive design, and clear digital interactions.",
  "Continue developing services across software, web, mobile, design, and business-focused digital solutions.",
  "Encourage testing, feedback, documentation, and continuous refinement throughout development.",
  "Support knowledge sharing, teamwork, and ongoing professional development.",
  "Maintain clear expectations, responsible communication, and dependable project support.",
];
const strategySteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by listening, asking questions, and identifying needs, challenges, and desired outcomes.",
    icon: Search,
    image:
      "/images/companypage/companyculture/EMStrategyUnderstand.png",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define priorities, explore possible approaches, and establish a clear direction for the work.",
    icon: PencilRuler,
    image:
      "/images/companypage/companyculture/EMStrategyPlan.png",
  },
  {
    number: "03",
    title: "Create",
    description:
      "We bring together technology, design, and problem-solving to develop practical solutions.",
    icon: Code2,
    image:
      "/images/companypage/companyculture/EMStrategyCreate.png",
  },
  {
    number: "04",
    title: "Evaluate",
    description:
      "We review functionality, usability, quality, and alignment with the original objectives.",
    icon: CheckCircle2,
    image:
      "/images/companypage/companyculture/EMStrategyEvaluate.png",
  },
  {
    number: "05",
    title: "Improve",
    description:
      "We use feedback and experience to refine our work and identify opportunities for future improvement.",
    icon: RefreshCw,
    image:
      "/images/companypage/companyculture/EMStrategyImprove.png",
  },
];
const commitments = [
  {
    title: "To Our Clients",
    description:
      "We commit to understanding your needs, communicating clearly, respecting agreed expectations, and approaching your projects with care and responsibility.",
    icon: Building2,
  },
  {
    title: "To Our Team",
    description:
      "We commit to fostering a respectful, collaborative environment where people can contribute ideas, develop skills, and grow through shared experiences.",
    icon: Users,
  },
  {
    title: "To Our Partners",
    description:
      "We commit to building professional relationships through transparency, mutual respect, reliability, and open communication.",
    icon: Handshake,
  },
  {
    title: "To Our Work",
    description:
      "We commit to approaching every project with attention to quality, thoughtful problem-solving, and a willingness to improve.",
    icon: BriefcaseBusiness,
  },
  {
    title: "To Our Community",
    description:
      "We aim to use technology and creativity responsibly, contributing useful solutions and positive digital experiences.",
    icon: Globe2,
  },
];

export default function MissionVisionPage() {
const [activeFoundation, setActiveFoundation] = useState(2);
const [pauseFoundation, setPauseFoundation] = useState(false);

useEffect(() => {
  if (pauseFoundation) return;

  const interval = setInterval(() => {
    setActiveFoundation((prev) => (prev + 1) % foundationItems.length);
  }, 4000);

  return () => clearInterval(interval);
}, [pauseFoundation]);
    


  return (
<main
  className={`${plusJakarta.className} overflow-hidden bg-white text-slate-950`}
>
      {/* ============================================================ */}
      {/* HERO SECTION                                                 */}
      {/* ============================================================ */}

      <section className="relative isolate overflow-hidden bg-orange-50/70">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-orange-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-amber-100/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-36">

          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-orange-200 bg-white/70 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-600">
                Our Foundation
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl">
              The thinking behind
              <span className="block text-orange-500">
                everything we build.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Every meaningful solution begins with a clear purpose. At
              EasyMaster IT Solutions, our foundation is shaped by the ideas
              we believe in, the direction we pursue, and the principles that
              guide every step forward.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              These elements define who we are, how we work, and the impact we
              aim to create through technology and creativity.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#foundation-overview"
                className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600"
              >
                Explore Our Foundation
                <ArrowDown
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>

              <Link
                href="/company/story"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-6 py-3.5 text-sm font-bold text-slate-700 transition-all duration-300 hover:border-orange-300 hover:text-orange-600"
              >
                Discover Our Story
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-5 rotate-6 rounded-[2.5rem] bg-orange-200/60" />

            <div className="relative overflow-hidden rounded-[2.5rem] border border-orange-100 bg-white p-7 shadow-[0_30px_80px_-35px_rgba(234,88,12,0.35)] sm:p-9">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                  The foundation
                </span>
                <Sparkles size={20} className="text-orange-500" />
              </div>

              <div className="mt-10 flex items-center justify-center">
                <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-orange-200 bg-orange-50">
                  <div className="absolute inset-4 rounded-full border border-dashed border-orange-300" />
                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-orange-500 text-white shadow-xl shadow-orange-500/25">
                    <Compass size={48} strokeWidth={1.4} />
                  </div>

                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-600 shadow-sm">
                    Purpose
                  </span>
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-600 shadow-sm">
                    Direction
                  </span>
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-600 shadow-sm">
                    Values
                  </span>
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-600 shadow-sm">
                    Growth
                  </span>
                </div>
              </div>

              <div className="mt-10 border-t border-slate-100 pt-6">
                <p className="text-center text-lg font-bold tracking-tight text-slate-900">
                  Built on purpose.
                  <span className="text-orange-500"> Driven by possibility.</span>
                </p>
                <p className="mt-2 text-center text-sm leading-6 text-slate-500">
                  The ideas and principles that shape our journey.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>





      {/* ============================================================ */}
{/* HERO SECTION                                                 */}
{/* ============================================================ */}

<section className="relative isolate overflow-hidden bg-[#100400] text-white">
  {/* Background */}
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 bg-[linear-gradient(135deg,#1a0700_0%,#321000_32%,#5a1d00_68%,#241000_100%)]" />

    <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-orange-500/35 blur-[145px]" />

    <div className="absolute right-[-170px] top-[-100px] h-[650px] w-[650px] rounded-full bg-amber-500/20 blur-[170px]" />

    <div className="absolute bottom-[-180px] left-[28%] h-[480px] w-[480px] rounded-full bg-orange-600/15 blur-[150px]" />

    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/25" />

    <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
  </div>

  <div className="relative mx-auto grid w-full max-w-[1500px] items-center gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[620px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-16 xl:px-16">
    {/* LEFT */}
    <div className="relative z-20 mx-auto max-w-2xl text-center lg:mx-0 lg:pl-8 lg:text-left xl:pl-12">
      <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
        <span className="h-px w-9 bg-orange-400" />

        <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
          Our Foundation
        </p>
      </div>

      <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[56px] xl:text-[64px]">
        The thinking behind

        <span className="block bg-gradient-to-r from-orange-300 via-amber-300 to-orange-500 bg-clip-text text-transparent">
          everything we build.
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-orange-50/70 sm:text-base lg:mx-0 lg:text-[17px]">
        Every meaningful solution begins with a clear purpose. At EasyMaster IT
        Solutions, our foundation is shaped by the ideas we believe in, the
        direction we pursue, and the principles that guide every step forward.
      </p>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-orange-50/55 sm:text-base lg:mx-0">
        These elements define who we are, how we work, and the impact we aim to
        create through technology and creativity.
      </p>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
        <a
          href="#foundation-overview"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_15px_40px_rgba(249,115,22,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(249,115,22,0.38)] sm:w-auto"
        >
          Explore Our Foundation

          <ArrowDown
            size={16}
            className="transition-transform duration-300 group-hover:translate-y-1"
          />
        </a>

        <Link
          href="/company/story"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-orange-300/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/40 hover:bg-orange-400/10 sm:w-auto"
        >
          Discover Our Story

          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>

    {/* RIGHT */}
    <div className="relative mx-auto w-full max-w-lg">
      <div className="absolute -inset-10 rounded-full bg-orange-500/15 blur-[100px]" />

      <div className="absolute inset-5 rotate-6 rounded-[2.5rem] border border-orange-300/10 bg-orange-500/15" />

      <div className="relative overflow-hidden rounded-[2.5rem] border border-orange-300/15 bg-white/[0.07] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-9">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-100/60">
            The Foundation
          </span>

          <Sparkles size={20} className="text-orange-400" />
        </div>

        <div className="mt-10 flex items-center justify-center">
          <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-orange-300/20 bg-orange-500/10">
            <div className="absolute inset-4 rounded-full border border-dashed border-orange-300/40" />

            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-[0_20px_45px_rgba(249,115,22,0.3)]">
              <Compass size={48} strokeWidth={1.4} />
            </div>

            <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-100 backdrop-blur-xl">
              Purpose
            </span>

            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-100 backdrop-blur-xl">
              Direction
            </span>

            <span className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-100 backdrop-blur-xl">
              Values
            </span>

            <span className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-100 backdrop-blur-xl">
              Growth
            </span>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-center text-lg font-bold tracking-tight text-white">
            Built on purpose.
            <span className="text-orange-300">
              {" "}
              Driven by possibility.
            </span>
          </p>

          <p className="mt-2 text-center text-sm leading-6 text-orange-50/55">
            The ideas and principles that shape our journey.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

{/* ============================================================ */}
{/* FOUNDATION OVERVIEW — FULL WIDTH HORIZONTAL ACCORDION        */}
{/* ============================================================ */}

<section
  id="foundation-overview"
  className="relative scroll-mt-24 overflow-hidden bg-white py-20 lg:py-28"
>
  {/* ========================================================== */}
  {/* BACKGROUND DECORATION                                      */}
  {/* ========================================================== */}

  <div className="pointer-events-none absolute inset-0">
    <div className="absolute -left-24 top-16 h-[320px] w-[320px] rounded-full bg-orange-100/70 blur-[120px]" />

    <div className="absolute right-[-80px] top-20 h-[280px] w-[280px] rounded-full bg-amber-100/70 blur-[120px]" />

    <div className="absolute bottom-10 left-1/3 h-[220px] w-[220px] rounded-full bg-orange-50 blur-[100px]" />
  </div>

  {/* ========================================================== */}
  {/* HEADING + DESCRIPTION                                      */}
  {/* ========================================================== */}

  <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
    <div className="grid items-start gap-10 lg:grid-cols-[11fr_9fr] lg:gap-14">
      {/* LEFT */}
      {/* LEFT — MAGAZINE STYLE / ORANGE GRADIENT */}
<div className="relative max-w-3xl">

  {/* Soft background glow */}
  <div className="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full bg-orange-200/30 blur-[90px]" />

  {/* Small top label */}
  <div className="relative mb-7 flex items-center gap-4">
    <div className="h-[3px] w-12 rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400" />

    <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400">
      EasyMaster / Foundation
    </p>
  </div>

  <div className="relative">

    {/* OUR */}
    <div className="flex items-end gap-3">
      <span className="text-lg font-semibold uppercase tracking-[0.24em] text-slate-400 sm:text-xl">
        Our
      </span>

      <span className="mb-1 h-px w-20 bg-gradient-to-r from-orange-500 via-amber-400 to-transparent" />
    </div>

    {/* FOUNDATION */}
    <h3
      className="
        mt-1
        bg-gradient-to-r
        from-orange-600
        via-orange-500
        to-amber-400
        bg-clip-text
        text-[46px]
        font-extrabold
        uppercase
        leading-[0.94]
        tracking-[-0.045em]
        text-transparent

        sm:text-[62px]
        lg:text-[74px]
      "
    >
      Foundation
    </h3>

    {/* MORE THAN */}
    <p
      className="
        mt-6
        text-lg
        font-semibold
        uppercase
        tracking-[0.16em]
        text-slate-400

        sm:text-xl
      "
    >
      More than
    </p>

    {/* WHAT WE DO */}
    <h2
      className="
        mt-1
        text-[40px]
        font-extrabold
        leading-[0.98]
        tracking-[-0.04em]
        text-slate-950

        sm:text-[54px]
        lg:text-[66px]
      "
    >
      what we do.
    </h2>

    {/* IT'S WHY + WE DO IT */}
    <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-1">
      <span
        className="
          text-2xl
          font-semibold
          tracking-tight
          text-slate-500

          sm:text-3xl
          lg:text-4xl
        "
      >
        It&apos;s why
      </span>

      <span
        className="
          bg-gradient-to-r
          from-orange-600
          via-orange-500
          to-amber-400
          bg-clip-text
          text-[34px]
          font-extrabold
          leading-none
          tracking-[-0.04em]
          text-transparent

          sm:text-[44px]
          lg:text-[54px]
        "
      >
        we do it.
      </span>
    </div>

    {/* Gradient underline */}
    <div className="mt-7 h-[3px] w-40 rounded-full bg-gradient-to-r from-orange-600 via-orange-400 to-transparent" />

    {/* Bottom labels */}
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
        Purpose
      </span>

      <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />

      <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
        Direction
      </span>

      <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />

      <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
        Progress
      </span>
    </div>
  </div>
</div>

      {/* RIGHT */}
      <div className="max-w-2xl lg:justify-self-end">
        <p className="text-xl font-semibold leading-9 text-slate-800 sm:text-2xl sm:leading-10">
         <br></br> At EasyMaster, every idea begins with a purpose. We bring together
          technology, creativity, and thoughtful problem-solving to build
          digital solutions that make a meaningful difference.
        </p>

        <p className="mt-6 text-base leading-8 text-slate-500">
          Our mission, vision, values, and principles guide the way we think,
          work, and grow — shaping the decisions we make and the future we aim
          to create.
        </p>
      </div>
    </div>
  </div>

  {/* ========================================================== */}
  {/* FULL WIDTH DESKTOP ACCORDION                               */}
  {/* ========================================================== */}

  <div
    className="
      relative
      left-1/2
      mt-16
      hidden
      h-[430px]
      w-screen
      -translate-x-1/2
      overflow-hidden
      border-y
      border-slate-200
      bg-white
      shadow-[0_24px_70px_rgba(15,23,42,0.08)]
      xl:flex
    "
    onMouseEnter={() => setPauseFoundation(true)}
    onMouseLeave={() => setPauseFoundation(false)}
  >
    {foundationItems.map((item, index) => {
      const theme =
        foundationThemes[index % foundationThemes.length];

      const inactiveColor =
        inactiveFoundationColors[
          index % inactiveFoundationColors.length
        ];

      const isActive = activeFoundation === index;

      return (
        <div
          key={item.number}
          onClick={() => setActiveFoundation(index)}
          className={`
            relative
            h-full
            cursor-pointer
            overflow-hidden
            border-r
            border-white/30
            transition-all
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            ${isActive ? "flex-[4.6]" : "flex-[0.78]"}
          `}
        >
          {/* ================================================== */}
          {/* ACTIVE PANEL                                       */}
          {/* ================================================== */}

          {isActive ? (
            <div
              className={`
                relative
                flex
                h-full
                flex-col
                justify-between
                bg-gradient-to-br
                ${theme.activeBg}
                px-10
                pb-8
                pt-10
                text-white
              `}
            >
              {/* dotted pattern */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1px)",
                  backgroundSize: "12px 12px",
                }}
              />

              {/* soft glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-[70px]" />

              {/* number badge */}
              <div
                className="
                  absolute
                  right-6
                  top-0
                  z-20
                  h-20
                  w-16
                  bg-white
                  shadow-sm
                  [clip-path:polygon(0_0,100%_0,100%_78%,50%_100%,0_78%)]
                "
              >
                <div className="flex h-full items-center justify-center pb-3 text-lg font-bold text-orange-500">
                  {item.number}
                </div>
              </div>

              {/* TOP CONTENT */}
              <div className="relative z-10 max-w-[78%]">
                <h3 className="text-4xl font-extrabold tracking-tight 2xl:text-5xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-lg font-medium text-white/90">
                  {item.subtitle}
                </p>

                <p className="mt-6 max-w-lg text-base leading-8 text-white/85">
                  {item.description}
                </p>

                {/* decorative lines */}
                <div className="mt-8 space-y-3">
                  <div className="h-[2px] w-[78%] rounded-full bg-white/45" />
                  <div className="h-[2px] w-[72%] rounded-full bg-white/40" />
                  <div className="h-[2px] w-[64%] rounded-full bg-white/35" />
                </div>
              </div>

              {/* BOTTOM CONTENT */}
              <div className="relative z-10 flex items-end justify-between gap-6">
                <div>
                  <div className="text-[72px] font-extrabold leading-none tracking-tight text-white/95 2xl:text-[92px]">
                    {item.number}
                  </div>

                  <p className="mt-2 text-base font-semibold text-white/90">
                    {item.title}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-5">
                  <a
                    href={item.href}
                    onClick={(e) => e.stopPropagation()}
                    className={`
                      group
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      rounded-full
                      ${theme.button}
                      px-6
                      py-3
                      text-sm
                      font-bold
                      text-white
                      backdrop-blur-md
                      transition-all
                      duration-300
                      hover:-translate-y-1
                    `}
                  >
                    Explore

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>

                  {/* progress */}
                  <div className="h-[4px] w-[220px] overflow-hidden rounded-full bg-white/25">
                    <div
                      key={activeFoundation}
                      className={`h-full ${theme.progress}`}
                      style={{
                        animation: pauseFoundation
                          ? "none"
                          : "foundationProgress 4s linear forwards",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ================================================== */
            /* INACTIVE PANEL                                     */
            /* ================================================== */

            <div
              className={`
                group/inactive
                relative
                flex
                h-full
                w-full
                overflow-hidden
                bg-gradient-to-b
                ${inactiveColor}
                transition-all
                duration-500
                hover:brightness-[1.03]
              `}
            >
              {/* dotted texture */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.15]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
                  backgroundSize: "11px 11px",
                }}
              />

              {/* top light */}
              <div
                className="
                  pointer-events-none
                  absolute
                  -left-16
                  -top-16
                  h-36
                  w-36
                  rounded-full
                  bg-white/35
                  blur-[55px]
                "
              />

              {/* bottom orange glow */}
              <div
                className="
                  pointer-events-none
                  absolute
                  -bottom-14
                  -right-12
                  h-36
                  w-36
                  rounded-full
                  bg-orange-500/15
                  blur-[55px]
                "
              />

              {/* separator */}
              <div
                className="
                  pointer-events-none
                  absolute
                  inset-y-6
                  right-0
                  w-px
                  bg-white/25
                "
              />

              {/* CONTENT */}
              <div
                className="
                  relative
                  z-10
                  flex
                  h-full
                  w-full
                  flex-col
                  items-center
                  px-2
                  pb-8
                  pt-7
                "
              >
                {/* NUMBER */}
                <div
                  className="
                    flex
                    h-9
                    min-w-9
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/35
                    bg-white/70
                    px-2
                    text-[11px]
                    font-extrabold
                    text-orange-600
                    shadow-sm
                    backdrop-blur-sm
                  "
                >
                  {item.number}
                </div>

                {/* TITLE */}
                <div className="flex flex-1 items-end justify-center pb-4">
                  <h3
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                    className="
                      text-[28px]
                      font-black
                      uppercase
                      tracking-[-0.02em]
                      text-white/70
                      drop-shadow-[0_2px_8px_rgba(120,53,15,0.12)]
                      transition-all
                      duration-300
                      group-hover/inactive:text-white
                    "
                  >
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* hover shine */}
              <div
                className="
                  pointer-events-none
                  absolute
                  inset-y-0
                  -left-[150%]
                  w-[90%]
                  skew-x-[-18deg]
                  bg-gradient-to-r
                  from-transparent
                  via-white/30
                  to-transparent
                  transition-all
                  duration-700
                  group-hover/inactive:left-[150%]
                "
              />
            </div>
          )}
        </div>
      );
    })}
  </div>

  {/* ========================================================== */}
  {/* TABLET / MOBILE VERSION                                    */}
  {/* ========================================================== */}

  <div
    className="
      relative
      mx-auto
      mt-14
      max-w-7xl
      space-y-3
      px-6
      sm:px-8
      lg:px-12
      xl:hidden
    "
    onMouseEnter={() => setPauseFoundation(true)}
    onMouseLeave={() => setPauseFoundation(false)}
  >
    {foundationItems.map((item, index) => {
      const theme =
        foundationThemes[index % foundationThemes.length];

      const inactiveColor =
        inactiveFoundationColors[
          index % inactiveFoundationColors.length
        ];

      const isActive = activeFoundation === index;

      return (
        <div
          key={item.number}
          onClick={() => setActiveFoundation(index)}
          className={`
            cursor-pointer
            overflow-hidden
            rounded-[24px]
            border
            transition-all
            duration-500
            ${
              isActive
                ? `${theme.border} shadow-lg`
                : "border-orange-200/60"
            }
          `}
        >
          <div
            className={`
              relative
              overflow-hidden
              ${
                isActive
                  ? `bg-gradient-to-br ${theme.activeBg} text-white`
                  : `bg-gradient-to-r ${inactiveColor} text-white`
              }
            `}
          >
            {/* pattern */}
            <div
              className={`pointer-events-none absolute inset-0 ${
                isActive ? "opacity-20" : "opacity-[0.12]"
              }`}
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.75) 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            />

            {/* header */}
            <div className="relative z-10 flex items-center justify-between px-5 py-4">
              <div className="flex items-center gap-4">
                <span
                  className={`
                    flex
                    h-9
                    min-w-9
                    items-center
                    justify-center
                    rounded-full
                    px-2
                    text-xs
                    font-extrabold
                    ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-white/65 text-orange-600"
                    }
                  `}
                >
                  {item.number}
                </span>

                <h3
                  className={`
                    text-lg
                    font-extrabold
                    tracking-tight
                    ${
                      isActive
                        ? "text-white"
                        : "uppercase text-white/85"
                    }
                  `}
                >
                  {item.title}
                </h3>
              </div>

              <ArrowRight
                size={17}
                className={`
                  transition-all
                  duration-300
                  ${
                    isActive
                      ? "translate-x-1 text-white"
                      : "text-white/70"
                  }
                `}
              />
            </div>

            {/* ACTIVE MOBILE CONTENT */}
            {isActive && (
              <div className="relative z-10 px-5 pb-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">
                  {item.subtitle}
                </p>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-white/90">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-4">
                  <a
                    href={item.href}
                    onClick={(e) => e.stopPropagation()}
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      rounded-full
                      bg-white/20
                      px-5
                      py-2.5
                      text-sm
                      font-bold
                      text-white
                      backdrop-blur-md
                    "
                  >
                    Explore
                    <ArrowRight size={15} />
                  </a>

                  <div className="h-[4px] w-[130px] overflow-hidden rounded-full bg-white/25">
                    <div
                      key={`mobile-${activeFoundation}`}
                      className="h-full bg-white"
                      style={{
                        animation: pauseFoundation
                          ? "none"
                          : "foundationProgress 4s linear forwards",
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    })}
  </div>



  {/* ========================================================== */}
  {/* ANIMATION                                                  */}
  {/* ========================================================== */}

  <style>{`
    @keyframes foundationProgress {
      from {
        width: 0%;
      }

      to {
        width: 100%;
      }
    }
  `}</style>
</section>


      {/* ============================================================ */}
      {/* 01 — MISSION                                                 */}
      {/* ============================================================ */}












<section
  id="vision"
  className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-8 sm:px-8 lg:px-12 lg:py-8"
>
  {/* ====================================================== */}
  {/* RIGHT SIDE BACKGROUND GRADIENT                         */}
  {/* left = white | right = soft orange                     */}
  {/* ====================================================== */}

  <div
    className="
      pointer-events-none
      absolute
      inset-y-0
      right-0
      hidden
      w-1/2
      bg-gradient-to-r
      from-white
      via-orange-50/60
      to-orange-100/80
      lg:block
    "
  />

  <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
    {/* ====================================================== */}
    {/* LEFT — LARGE IMAGE / PURE WHITE                       */}
    {/* ====================================================== */}

    <div className="relative flex min-h-[500px] items-center justify-center bg-white sm:min-h-[580px] lg:min-h-[620px]">
      <div className="relative h-[480px] w-full overflow-visible sm:h-[550px] lg:h-[590px]">
        <Image
          src="/images/companypage/companyculture/EMCompanyMission.png"
          alt="EasyMaster mission illustration"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="
            object-contain
            object-center
            scale-[1.02]
            sm:scale-[1.12]
            lg:scale-[1.22]
          "
        />
      </div>
    </div>

    {/* ====================================================== */}
   

    {/* ====================================================== */}
{/* RIGHT — CONTENT                                       */}
{/* ====================================================== */}

<div className="relative max-w-xl lg:py-10">
  {/* OUR MISSION */}
  <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
    Our Mission
  </p>

  {/* HEADING */}
  <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[58px]">
    Making Technology

    <span className="block text-orange-500">
      Meaningful.
    </span>
  </h2>

  {/* MAIN TEXT */}
  <p className="mt-7 text-lg font-semibold leading-8 text-slate-800 sm:text-xl sm:leading-9">
    Our mission is to empower{" "}
    <span className="font-extrabold text-slate-950">
      individuals, businesses, and organizations
    </span>{" "}
    through thoughtful and effective digital solutions.
  </p>

  {/* DIVIDER */}
  <div className="my-7 h-[2px] w-28 rounded-full bg-orange-500" />

  {/* SUPPORTING TEXT */}
  <p className="max-w-lg text-base leading-8 text-slate-600">
    We combine{" "}
    <span className="font-semibold text-slate-800">
      technology, creativity, and problem-solving
    </span>{" "}
    to solve real challenges and create digital experiences that deliver
    real value.
  </p>

  {/* CLOSING */}
  <div className="mt-7 border-l-[3px] border-orange-500 pl-5">
    <p className="text-base font-bold leading-7 text-slate-900">
      Technology with purpose. Solutions with real value.
    </p>
  </div>
</div>
  </div>
</section>







      {/* ============================================================ */}
      {/* 02 — VISION                                                  */}
      {/* ============================================================ */}

     

<section
  id="vision"
  className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-8 sm:px-8 lg:px-12 lg:py-8"
>
  {/* LEFT SIDE SOFT GRADIENT */}
  <div
    className="
      pointer-events-none
      absolute
      inset-y-0
      left-0
      hidden
      w-1/2
      bg-gradient-to-r
      from-orange-100/75
      via-orange-50/45
      to-white
      lg:block
    "
  />

  <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
    {/* ====================================================== */}
    {/* LEFT — CONTENT                                        */}
    {/* ====================================================== */}

    <div className="relative ml-auto max-w-xl text-right lg:py-10">
      {/* OUR VISION */}
      <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
        Our Vision
      </p>

      {/* HEADING */}
      <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[58px]">
        A Future Shaped by
        <span className="block text-orange-500">
          Better Digital Possibilities.
        </span>
      </h2>

      {/* MAIN TEXT */}
      <p className="mt-7 text-lg font-semibold leading-8 text-slate-800 sm:text-xl sm:leading-9">
        Our vision is to become a{" "}
        <span className="font-extrabold text-slate-950">
          trusted technology and creative solutions partner
        </span>
        , turning ideas into meaningful digital experiences.
      </p>

      {/* DIVIDER */}
<div className="my-7 ml-auto h-[2px] w-28 rounded-full bg-orange-500" />

      {/* SUPPORTING TEXT */}
      <p className="ml-auto max-w-lg text-base leading-8 text-slate-600">
        We envision a future where people and businesses use{" "}
        <span className="font-semibold text-slate-800">
          technology with greater confidence, creativity, and opportunity.
        </span>{" "}
        Through learning, innovation, and collaboration, we aim to build
        solutions that continue to evolve with changing needs.
      </p>

      {/* CLOSING STATEMENT */}
      <div className="mt-7 border-orange-500 pl-5">
        <p className="text-base font-bold leading-7 text-slate-900">
          Building trust through creativity, technology, and progress.
        </p>
      </div>
    </div>

    {/* ====================================================== */}
    {/* RIGHT — LARGE IMAGE / PURE WHITE                      */}
    {/* ====================================================== */}

    <div className="relative flex min-h-[500px] items-center justify-center bg-white sm:min-h-[580px] lg:min-h-[620px]">
      <div className="relative h-[480px] w-full overflow-visible sm:h-[550px] lg:h-[590px]">
        <Image
          src="/images/companypage/companyculture/EMCompanyVision.png"
          alt="EasyMaster vision illustration"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="
            object-contain
            object-center
            scale-[1.0]
            sm:scale-[1.0]
            lg:scale-[1.0]
          "
        />
      </div>
    </div>
  </div>
</section>

     
{/* ============================================================ */}
{/* 03 — PURPOSE                                                  */}
{/* ============================================================ */}

<section
  id="purpose"
  className="relative scroll-mt-24 overflow-hidden bg-white"
>
  {/* ======================================================== */}
  {/* BACKGROUND IMAGE — NO SIDE CROPPING                      */}
  {/* ======================================================== */}

  {/* FULL WIDTH BACKGROUND IMAGE */}
<div
  className="
    pointer-events-none
    absolute
    inset-x-0
    top-0
    h-[650px]
    bg-top
    bg-no-repeat
    sm:h-[720px]
    lg:h-[780px]
  "
  style={{
    backgroundImage:
      "url('/images/companypage/companyculture/EMCompanyPurpose.png')",
    backgroundSize: "100% auto",
  }}
/> 

  {/* ======================================================== */}
  {/* IMAGE → WHITE FADE                                       */}
  {/* top area clear, then gradually becomes white             */}
  {/* ======================================================== */}

  {/* IMAGE → WHITE GRADIENT */}
<div
  className="
    pointer-events-none
    absolute
    inset-x-0
    top-0
    h-[650px]
    sm:h-[720px]
    lg:h-[780px]
  "
  style={{
    background:
      "linear-gradient(to bottom, transparent 0%, transparent 25%, rgba(255,255,255,0.12) 34%, rgba(255,255,255,0.45) 48%, rgba(255,255,255,0.78) 62%, rgba(255,255,255,0.96) 78%, #ffffff 92%, #ffffff 100%)",
  }}
/>

  {/* ======================================================== */}
  {/* CONTENT                                                  */}
  {/* ======================================================== */}

  <div className="relative mx-auto max-w-[1500px] px-6 pb-24 pt-[270px] sm:px-8 sm:pt-[310px] lg:px-10 lg:pb-28 lg:pt-[340px]">
    {/* ====================================================== */}
    {/* HEADING                                                */}
    {/* ====================================================== */}

    <div className="mx-auto max-w-4xl text-center">
      <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
        Our Purpose
      </p>

      <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-6xl">
        Turning Ideas Into
        <span className="block text-orange-500">
          Opportunities.
        </span>
      </h2>

      <p className="mx-auto mt-7 max-w-2xl text-lg font-semibold leading-8 text-slate-700 sm:text-xl sm:leading-9">
        We bridge the gap between ideas and practical digital solutions,
        turning real challenges into useful opportunities.
      </p>

      <div className="mx-auto mt-7 h-[2px] w-28 rounded-full bg-orange-500" />

      <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-500">
        Every project is an opportunity to understand, explore, create, and
        make technology more meaningful.
      </p>
    </div>

    {/* ====================================================== */}
    {/* PURPOSE CARDS — 5                                     */}
    {/* ====================================================== */}

    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {[
        {
          number: "01",
          title: "Listen First",
          description:
            "Great solutions begin by listening to the people behind the challenge.",
          gradient:
            "from-[#f15a00] via-[#f56b08] to-[#f47b20]",
        },
        {
          number: "02",
          title: "Understand Deeply",
          description:
            "We look beyond the surface to understand the real need.",
          gradient:
            "from-[#f56a0a] via-[#ff7a18] to-[#ff8b2c]",
        },
        {
          number: "03",
          title: "Explore Possibilities",
          description:
            "Every challenge can reveal a new direction worth exploring.",
          gradient:
            "from-[#ff7a18] via-[#ff8d32] to-[#ff9d45]",
        },
        {
          number: "04",
          title: "Create With Purpose",
          description:
            "Ideas become useful when they create practical value.",
          gradient:
            "from-[#f5800d] via-[#f99617] to-[#f9aa22]",
        },
        {
          number: "05",
          title: "Keep It Approachable",
          description:
            "Technology should feel clearer, simpler, and easier to use.",
          gradient:
            "from-[#f28a0b] via-[#f7a313] to-[#fbb522]",
        },
      ].map((card) => (
        <div
          key={card.number}
          className={`
            group
            relative
            min-h-[280px]
            overflow-hidden
            rounded-[2rem]
            bg-gradient-to-br
            ${card.gradient}
            px-7
            pb-8
            pt-9
            text-white
            shadow-[0_22px_45px_-25px_rgba(234,88,12,0.40)]
            transition-all
            duration-500

            hover:-translate-y-2
            hover:shadow-[0_30px_60px_-25px_rgba(234,88,12,0.52)]
          `}
        >
          {/* dotted pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.95) 1px, transparent 1px)",
              backgroundSize: "12px 12px",
            }}
          />

          {/* subtle lighting */}
          <div className="pointer-events-none absolute -left-16 -top-20 h-52 w-52 rounded-full bg-white/10 blur-[60px]" />

          {/* bookmark number */}
          <div
            className="
              absolute
              right-7
              top-0
              flex
              h-[82px]
              w-[62px]
              items-start
              justify-center
              bg-white
              pt-8
              [clip-path:polygon(0_0,100%_0,100%_72%,50%_100%,0_72%)]
            "
          >
            <span className="text-sm font-extrabold text-orange-600">
              {card.number}
            </span>
          </div>

          {/* card content */}
          <div className="relative z-10 flex h-full flex-col justify-center pr-10">
            <h3 className="text-[22px] font-extrabold leading-tight tracking-[-0.035em] text-white">
              {card.title}
            </h3>

            <p className="mt-5 text-sm font-medium leading-7 text-white/90">
              {card.description}
            </p>
          </div>

          {/* hover shine */}
          <div
            className="
              pointer-events-none
              absolute
              inset-y-0
              -left-[140%]
              w-[65%]
              skew-x-[-18deg]
              bg-gradient-to-r
              from-transparent
              via-white/15
              to-transparent
              transition-all
              duration-700

              group-hover:left-[150%]
            "
          />
        </div>
      ))}
    </div>
  </div>
</section>


{/* ============================================================ */}
{/* 04 — VALUES                                                   */}
{/* ============================================================ */}

<section
  id="values"
  className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
>
  {/* soft section background */}
  <div className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-orange-100/60 blur-[120px]" />
  <div className="pointer-events-none absolute -right-28 bottom-10 h-72 w-72 rounded-full bg-amber-100/50 blur-[120px]" />

  <div className="relative mx-auto max-w-7xl">
    {/* ======================================================== */}
    {/* TOP AREA — LEFT CONTENT / RIGHT IMAGE                    */}
    {/* ======================================================== */}

    <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
      {/* LEFT */}
      <div className="max-w-3xl">
        <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
          Our Values
        </p>

        <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-6xl">
          The Beliefs That Shape
          <span className="block text-orange-500">
            Our Work.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-500">
          Our values guide how we think, collaborate, solve problems, and build
          meaningful relationships with the people around us.
        </p>
      </div>

      {/* RIGHT IMAGE ONLY */}
      <div className="relative flex items-center justify-end">
        <div className="relative h-[260px] w-full sm:h-[320px] lg:h-[360px]">
          <Image
            src="/images/companypage/companyculture/EMCompanyValue.png"
            alt="EasyMaster values illustration"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-contain object-center"
            priority
          />
        </div>
      </div>
    </div>

    {/* ======================================================== */}
    {/* CARDS                                                    */}
    {/* ======================================================== */}

    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {values.map((value, index) => {
        const Icon = value.icon;
        const image = valueImages[value.title];
        const theme = valueThemes[index];

        return (
          <div
            key={value.title}
            className={`
              group
              relative
              min-h-[195px]
              overflow-hidden
              rounded-[1.75rem]
              border-2
              ${theme.border}
              bg-gradient-to-br
              ${theme.bg}
              p-6
              transition-all
              duration-500

              hover:-translate-y-2
              hover:border-orange-500
              hover:shadow-[0_24px_55px_-22px_rgba(249,115,22,0.38)]
            `}
          >
            {/* BACKGROUND IMAGE */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative h-[96%] w-[96%]">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                  className="
                    object-contain
                    object-center
                    opacity-[0.38]
                    transition-all
                    duration-700
                    ease-out

                    group-hover:scale-[1.06]
                    group-hover:opacity-[0.50]
                  "
                />
              </div>
            </div>

            {/* white overlay */}
            <div
              className="
                pointer-events-none
                absolute
                inset-0
                bg-white/15
                transition-all
                duration-500

                group-hover:bg-white/5
              "
            />

            {/* glow */}
            <div
              className={`
                pointer-events-none
                absolute
                -bottom-20
                -right-16
                h-48
                w-48
                rounded-full
                ${theme.glow}
                blur-[65px]
                transition-all
                duration-500

                group-hover:scale-125
              `}
            />

            {/* dotted decoration */}
            <div
              className="pointer-events-none absolute right-4 top-4 h-16 w-20 opacity-[0.28]"
              style={{
                backgroundImage:
                  "radial-gradient(#f97316 1px, transparent 1px)",
                backgroundSize: "8px 8px",
              }}
            />

            {/* CONTENT */}
            <div className="relative z-10">
              <div className="flex items-center gap-4">
                {/* ICON */}
                <div
                  className={`
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-[14px]
                    border
                    border-white/70
                    bg-gradient-to-br
                    ${theme.icon}
                    text-white
                    shadow-[0_10px_22px_-10px_rgba(234,88,12,0.65)]
                    transition-all
                    duration-300

                    group-hover:-rotate-3
                    group-hover:scale-110
                  `}
                >
                  <Icon size={21} strokeWidth={1.9} />
                </div>

                {/* TITLE */}
                <h3 className="flex-1 text-[20px] font-extrabold leading-tight tracking-[-0.03em] text-slate-950 sm:text-[22px]">
                  {value.title}
                </h3>

                {/* NUMBER */}
                <div
                  className="
                    flex
                    h-9
                    min-w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border-2
                    border-orange-300
                    bg-white/75
                    px-2
                    text-[10px]
                    font-black
                    text-orange-600
                    backdrop-blur-sm
                    transition-all
                    duration-300

                    group-hover:border-orange-500
                    group-hover:bg-orange-500
                    group-hover:text-white
                  "
                >
                  0{index + 1}
                </div>
              </div>

              {/* DESCRIPTION */}
              <p className="mt-5 max-w-[94%] text-sm font-medium leading-6 text-slate-700">
                {value.description}
              </p>

              {/* bottom line */}
              <div className="mt-5 flex items-center gap-3">
                <div className="h-[3px] w-10 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-20" />
                <div className="h-px flex-1 bg-orange-300/70" />
              </div>
            </div>

            {/* inner border */}
            <div
              className="
                pointer-events-none
                absolute
                inset-[5px]
                rounded-[1.4rem]
                border
                border-white/65
              "
            />

            {/* shine */}
            <div
              className="
                pointer-events-none
                absolute
                inset-y-0
                -left-[120%]
                w-[55%]
                skew-x-[-18deg]
                bg-gradient-to-r
                from-transparent
                via-white/40
                to-transparent
                transition-all
                duration-700

                group-hover:left-[140%]
              "
            />
          </div>
        );
      })}
    </div>
  </div>
</section>




{/* ============================================================ */}
{/* 05 — PRINCIPLES                                               */}
{/* ============================================================ */}

<section
  id="principles"
  className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
>
  {/* subtle background detail */}
  <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-orange-100/45 blur-[120px]" />

  <div className="relative mx-auto max-w-7xl">
    <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">

      {/* ====================================================== */}
      {/* LEFT — CONTENT + IMAGE                                 */}
      {/* ====================================================== */}

      <div>
        <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
          Our Principles
        </p>

        <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[56px]">
          Clear Thinking.
          <span className="block text-orange-500">
            Intentional Decisions.
          </span>
        </h2>

        <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
          Our principles guide how we approach challenges and make decisions,
          helping us balance{" "}
          <span className="font-semibold text-slate-900">
            creativity with practicality
          </span>{" "}
          and innovation with responsibility.
        </p>

        {/* small accent */}
        <div className="mt-7 flex items-center gap-3">
          <div className="h-[3px] w-14 rounded-full bg-orange-500" />
          <div className="h-px w-20 bg-orange-200" />
        </div>

        {/* IMAGE */}
        <div className="relative mt-5 h-[300px] w-full sm:h-[360px] lg:h-[420px]">
          <Image
            src="/images/companypage/companyculture/EMCompanyPrinciple.png"
            alt="EasyMaster principles illustration"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-contain object-center"
          />
        </div>
      </div>

      {/* ====================================================== */}
      {/* RIGHT — EDITORIAL PRINCIPLE ROWS                      */}
      {/* ====================================================== */}

      <div className="border-t border-orange-200">
        {principles.map((principle, index) => (
          <div
            key={principle.title}
            className="
              group
              relative
              overflow-hidden
              border-b
              border-orange-200
            "
          >
            {/* HOVER BACKGROUND */}
            <div
              className="
                pointer-events-none
                absolute
                inset-0
                origin-left
                scale-x-0
                bg-gradient-to-r
                from-orange-50
                via-orange-50/70
                to-white
                transition-transform
                duration-500
                ease-out

                group-hover:scale-x-100
              "
            />

            <div
              className="
                relative
                z-10
                grid
                gap-4
                py-7
                transition-all
                duration-500

                group-hover:px-4

                sm:grid-cols-[88px_0.8fr_1.2fr]
                sm:items-center
                sm:gap-6

                lg:grid-cols-[96px_0.82fr_1.18fr]
                lg:py-8
              "
            >
              {/* NUMBER */}
              <div className="flex items-center gap-3">
                <span
                  className="
                    text-[40px]
                    font-black
                    leading-none
                    tracking-[-0.065em]
                    text-orange-200
                    transition-all
                    duration-300

                    group-hover:text-orange-500

                    lg:text-[46px]
                  "
                >
                  0{index + 1}
                </span>

                <div
                  className="
                    h-[3px]
                    w-0
                    rounded-full
                    bg-orange-500
                    transition-all
                    duration-500

                    group-hover:w-7
                  "
                />
              </div>

              {/* TITLE */}
              <h3
                className="
                  text-xl
                  font-extrabold
                  leading-tight
                  tracking-[-0.025em]
                  text-slate-950
                  transition-colors
                  duration-300

                  group-hover:text-orange-600

                  lg:text-[22px]
                "
              >
                {principle.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="max-w-xl text-sm leading-7 text-slate-500">
                {principle.description}
              </p>
            </div>

            {/* DOT DETAIL */}
            <div
              className="
                pointer-events-none
                absolute
                right-1
                top-1/2
                h-14
                w-16
                -translate-y-1/2
                opacity-0
                transition-opacity
                duration-500

                group-hover:opacity-[0.18]
              "
              style={{
                backgroundImage:
                  "radial-gradient(#f97316 1px, transparent 1px)",
                backgroundSize: "8px 8px",
              }}
            />
          </div>
        ))}

        
      </div>
    </div>
  </div>
</section>

{/* ============================================================ */}
{/* 06 — GOALS / ROADMAP STYLE                                   */}
{/* ============================================================ */}

<section
  id="goals"
  className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
>
  {/* ====================================================== */}
  {/* BACKGROUND DESIGN                                      */}
  {/* ====================================================== */}

  {/* TOP ORANGE → MIDDLE WHITE */}
<div
  className="
    pointer-events-none
    absolute
    inset-0
  "
  style={{
    background:
      "linear-gradient(to bottom, rgba(255,237,213,0.95) 0%, rgba(255,247,237,0.78) 22%, rgba(255,250,245,0.45) 38%, #ffffff 55%, #ffffff 100%)",
  }}
/>

  {/* FULL-WIDTH ANGLED LAYER — BOTTOM ONLY */}
  <div
    className="
      pointer-events-none
      absolute
      -bottom-[190px]
      left-[-8%]
      h-[300px]
      w-[116%]
      rotate-[-4deg]
      bg-gradient-to-r
      from-orange-100/70
      via-orange-200/65
      to-amber-200/65
    "
  />

  {/* SECOND ANGLED LAYER — VERY BOTTOM */}
  <div
    className="
      pointer-events-none
      absolute
      -bottom-[225px]
      left-[-8%]
      h-[280px]
      w-[116%]
      rotate-[3deg]
      bg-gradient-to-r
      from-orange-50/80
      via-orange-100/65
      to-amber-100/75
    "
  />

  {/* MAIN CONTENT */}
  <div className="relative mx-auto max-w-7xl">
    <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
      
      {/* LEFT */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
          Our Goals
        </p>

        <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[58px]">
          Building Toward
          <span className="block text-orange-500">
            Meaningful Progress.
          </span>
        </h2>

        <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
          Our goals define the direction we want to grow and the impact we aim
          to create through technology, creativity, and continuous improvement.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <div className="h-[3px] w-16 rounded-full bg-orange-500" />
          <div className="h-px w-24 bg-orange-200" />
        </div>

        <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-slate-400">
          Progress with purpose
        </p>

        {/* IMAGE */}
        <div className="relative mt-5 h-[280px] w-full sm:h-[340px] lg:h-[420px]">
          <Image
            src="/images/companypage/companyculture/EMCompanyGoal.png"
            alt="EasyMaster goals illustration"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-contain object-center"
          />
        </div>
      </div>

      {/* RIGHT — ROADMAP */}
      <div className="relative">
        <div className="absolute bottom-8 left-[23px] top-8 w-[2px] bg-orange-200 sm:left-[27px]" />

        <div className="space-y-2">
          {goals.map((goal, index) => {
            const Icon = goal.icon;

            return (
              <div
                key={goal.title}
                className="group relative flex gap-5 py-6 sm:gap-7"
              >
                {/* NODE */}
                <div className="relative z-10 shrink-0">
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-full
                      border-[3px]
                      border-orange-200
                      bg-white
                      text-orange-500
                      shadow-sm
                      transition-all
                      duration-300

                      group-hover:scale-110
                      group-hover:border-orange-500
                      group-hover:bg-orange-500
                      group-hover:text-white

                      sm:h-14
                      sm:w-14
                    "
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </div>
                </div>

                {/* CONTENT */}
                <div
                  className="
                    relative
                    flex-1
                    border-b
                    border-orange-200/70
                    pb-7
                    transition-all
                    duration-500

                    group-hover:border-orange-400
                    group-hover:pl-3
                  "
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-black tracking-[0.18em] text-orange-400">
                      0{index + 1}
                    </span>

                    <div
                      className="
                        h-[2px]
                        w-7
                        rounded-full
                        bg-orange-300
                        transition-all
                        duration-500

                        group-hover:w-14
                        group-hover:bg-orange-500
                      "
                    />
                  </div>

                  <h3
                    className="
                      mt-3
                      text-xl
                      font-extrabold
                      tracking-[-0.03em]
                      text-slate-950
                      transition-colors
                      duration-300

                      group-hover:text-orange-600

                      sm:text-2xl
                    "
                  >
                    {goal.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                    {goal.description}
                  </p>

                  <span
                    className="
                      pointer-events-none
                      absolute
                      right-0
                      top-0
                      text-[64px]
                      font-black
                      leading-none
                      tracking-[-0.06em]
                      text-orange-500/[0.05]
                      transition-all
                      duration-500

                      group-hover:text-orange-500/[0.11]
                    "
                  >
                    0{index + 1}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* END */}
        <div className="ml-[18px] mt-1 flex items-center gap-4 sm:ml-[22px]">
          <div className="relative z-10 h-3 w-3 rounded-full bg-orange-500 ring-4 ring-orange-100" />

          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-500">
            Keep Moving Forward
          </p>
        </div>
      </div>
    </div>
  </div>
</section>



{/* ============================================================ */}
{/* 07 — OBJECTIVES                                               */}
{/* ============================================================ */}

<section
  id="objectives"
  className="scroll-mt-24 bg-white px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
>
  <div className="mx-auto max-w-7xl">

    {/* ======================================================== */}
    {/* TOP — LEFT 3/5 / RIGHT 2/5                              */}
    {/* ======================================================== */}

    <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-14">

      {/* ====================================================== */}
      {/* LEFT — CONTENT                                        */}
      {/* ====================================================== */}

      <div className="max-w-3xl">
        <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
          Our Objectives
        </p>

        <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[60px]">
          Turning Ambition
          <span className="block text-orange-500">
            Into Action.
          </span>
        </h2>

        <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">
          Our objectives turn broader goals into{" "}
          <span className="font-semibold text-slate-900">
            clear areas of focus
          </span>
          , helping us measure progress and stay accountable as we continue to
          grow.
        </p>

        <div className="mt-7 flex items-center gap-4">
          <div className="h-[3px] w-14 rounded-full bg-orange-500" />

          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Focus • Action • Progress
          </p>
        </div>
      </div>

      {/* ====================================================== */}
      {/* RIGHT — IMAGE                                         */}
      {/* ====================================================== */}

      <div className="relative flex min-h-[280px] items-center justify-center sm:min-h-[340px] lg:min-h-[390px]">
        <div className="relative h-[280px] w-full sm:h-[340px] lg:h-[390px]">
          <Image
            src="/images/companypage/companyculture/EMCompanyObjectives.png"
            alt="EasyMaster objectives illustration"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-contain object-center"
          />
        </div>
      </div>
    </div>

    {/* ======================================================== */}
    {/* OBJECTIVE CARDS                                         */}
    {/* ======================================================== */}

    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {objectives.map((objective, index) => {
        const theme = objectiveThemes[index % objectiveThemes.length];

        return (
          <div
            key={objective}
            className={`
              group
              relative
              min-h-[235px]
              overflow-hidden
              rounded-[2rem]
              bg-gradient-to-br
              ${theme}
              px-7
              pb-7
              pt-8
              text-white
              shadow-[0_22px_50px_-26px_rgba(234,88,12,0.45)]
              transition-all
              duration-500

              hover:-translate-y-2
              hover:shadow-[0_30px_65px_-25px_rgba(234,88,12,0.55)]
            `}
          >
            {/* =============================================== */}
            {/* DOTTED BACKGROUND                               */}
            {/* =============================================== */}

            <div
              className="pointer-events-none absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            />

            {/* soft highlight */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-[65px]" />

            {/* =============================================== */}
            {/* BOOKMARK NUMBER                                 */}
            {/* =============================================== */}

            <div
              className="
                absolute
                right-7
                top-0
                flex
                h-[92px]
                w-[64px]
                items-start
                justify-center
                bg-white
                pt-7
                shadow-sm
                [clip-path:polygon(0_0,100%_0,100%_72%,50%_100%,0_72%)]
              "
            >
              <span className="text-sm font-black text-orange-600">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* =============================================== */}
            {/* CONTENT                                         */}
            {/* =============================================== */}

            <div className="relative z-10 flex h-full flex-col pr-14">

              {/* small label */}
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">
                Focus Area
              </p>

              {/* title */}
              <h3 className="mt-4 text-[24px] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
                Objective{" "}
                {String(index + 1).padStart(2, "0")}
              </h3>

              {/* description */}
              <p className="mt-5 max-w-[290px] text-sm font-medium leading-7 text-white/90">
                {objective}
              </p>

              {/* bottom accent */}
              <div className="mt-auto pt-6">
                <div
                  className="
                    h-[3px]
                    w-10
                    rounded-full
                    bg-white/90
                    transition-all
                    duration-500

                    group-hover:w-20
                  "
                />
              </div>
            </div>

            {/* =============================================== */}
            {/* LARGE NUMBER WATERMARK                          */}
            {/* =============================================== */}

            <span
              className="
                pointer-events-none
                absolute
                -bottom-6
                right-4
                text-[92px]
                font-black
                leading-none
                tracking-[-0.08em]
                text-white/[0.07]
              "
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* =============================================== */}
            {/* HOVER SHINE                                     */}
            {/* =============================================== */}

            <div
              className="
                pointer-events-none
                absolute
                inset-y-0
                -left-[120%]
                w-[55%]
                skew-x-[-18deg]
                bg-gradient-to-r
                from-transparent
                via-white/20
                to-transparent
                transition-all
                duration-700

                group-hover:left-[140%]
              "
            />
          </div>
        );
      })}
    </div>

  </div>
</section>

{/* ============================================================ */}
{/* 08 — STRATEGY                                                */}
{/* ============================================================ */}

<section
  id="strategy"
  className="scroll-mt-24 overflow-hidden bg-white px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
>
  <div className="mx-auto max-w-7xl">

    {/* ======================================================== */}
    {/* TOP — IMAGE 2/5 + CONTENT 3/5                            */}
    {/* ======================================================== */}

    <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">

      {/* LEFT — IMAGE */}
      <div className="relative flex min-h-[300px] items-center justify-center sm:min-h-[360px] lg:min-h-[410px]">
        <div className="relative h-[300px] w-full sm:h-[360px] lg:h-[410px]">
          <Image
            src="/images/companypage/companyculture/EMCompanyStrategy.png"
            alt="EasyMaster strategy illustration"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-contain object-center"
          />
        </div>
      </div>

      {/* RIGHT — CONTENT */}
      <div className="max-w-3xl lg:ml-auto">
        <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
          Our Strategy
        </p>

        <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[60px]">
          A Thoughtful Approach
          <span className="block text-orange-500">
            From Idea to Impact.
          </span>
        </h2>

        <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">
          We combine{" "}
          <span className="font-semibold text-slate-900">
            understanding, planning, creativity, technology,
          </span>{" "}
          and continuous improvement to approach each project with intention
          and move ideas toward meaningful outcomes.
        </p>

        <div className="mt-7 flex items-center gap-3">
          <div className="h-[3px] w-14 rounded-full bg-orange-500" />
          <div className="h-px w-24 bg-orange-200" />
        </div>

        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
          Understand • Plan • Create • Evaluate • Improve
        </p>
      </div>
    </div>

    {/* ======================================================== */}
    {/* DESKTOP — CONNECTED STRATEGY FLOW                        */}
    {/* ======================================================== */}

    <div
  className="
    relative
    left-1/2
    mt-14
    hidden
    w-screen
    -translate-x-1/2
    lg:block
  "
>
      <div className="flex w-full items-stretch">

        {strategySteps.map((step, index) => {
          const Icon = step.icon;

          const cardThemes = [
            {
              base: "bg-[#9a3412]",
              overlay:
                "from-[#7c2d12]/88 via-[#c2410c]/76 to-[#ea580c]/66",
            },
            {
              base: "bg-[#ea580c]",
              overlay:
                "from-[#c2410c]/86 via-[#ea580c]/74 to-[#f97316]/62",
            },
            {
              base: "bg-[#f97316]",
              overlay:
                "from-[#ea580c]/82 via-[#f97316]/70 to-[#fb923c]/58",
            },
            {
              base: "bg-[#fb923c]",
              overlay:
                "from-[#f97316]/78 via-[#fb923c]/66 to-[#f59e0b]/56",
            },
            {
              base: "bg-[#f59e0b]",
              overlay:
                "from-[#d97706]/80 via-[#f59e0b]/66 to-[#fbbf24]/56",
            },
          ];

          const theme = cardThemes[index % cardThemes.length];

          return (
            <div
              key={step.number}
              className={`
                group
                relative
                flex-1
                overflow-hidden
                ${theme.base}
                transition-all
                duration-500

                hover:z-20
                hover:-translate-y-2
                hover:shadow-[0_28px_60px_-24px_rgba(234,88,12,0.55)]
              `}
              style={{
                clipPath:
                  index === 0
                    ? "polygon(0 0, calc(100% - 28px) 0, 100% 50%, calc(100% - 28px) 100%, 0 100%)"
                    : index === strategySteps.length - 1
                    ? "polygon(0 0, 100% 0, 100% 100%, 0 100%, 28px 50%)"
                    : "polygon(0 0, calc(100% - 28px) 0, 100% 50%, calc(100% - 28px) 100%, 0 100%, 28px 50%)",
              }}
            >
              {/* IMAGE */}
              <div className="absolute inset-0">
                <Image
                  src={step.image}
                  alt={`${step.title} strategy`}
                  fill
                  sizes="20vw"
                  className="
                    object-cover
                    object-center
                    opacity-50
                    transition-all
                    duration-700

                    group-hover:scale-110
                    group-hover:opacity-60
                  "
                />
              </div>

              {/* PER-CARD COLOR OVERLAY */}
              <div
                className={`
                  pointer-events-none
                  absolute
                  inset-0
                  bg-gradient-to-br
                  ${theme.overlay}
                `}
              />

              {/* dark bottom fade */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/[0.03]" />

              {/* dotted texture */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
                  backgroundSize: "12px 12px",
                }}
              />

              {/* large watermark number */}
              <span
                className="
                  pointer-events-none
                  absolute
                  right-7
                  top-5
                  text-[72px]
                  font-black
                  leading-none
                  tracking-[-0.08em]
                  text-white/[0.11]
                  transition-all
                  duration-500

                  group-hover:text-white/[0.18]
                "
              >
                {step.number}
              </span>

              {/* CONTENT */}
              <div
                className={`
                  relative
                  z-10
                  flex
                  min-h-[350px]
                  flex-col
                  px-8
                  py-8
                  text-white

                  ${index !== 0 ? "pl-12" : ""}
                `}
              >
                {/* STEP */}
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/75">
                  Step {step.number}
                </p>

                {/* ICON */}
                <div
                  className="
                    mt-7
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-white/35
                    bg-white/15
                    text-white
                    backdrop-blur-sm
                    transition-all
                    duration-300

                    group-hover:scale-110
                    group-hover:bg-white
                    group-hover:text-orange-600
                  "
                >
                  <Icon size={22} strokeWidth={1.8} />
                </div>

                {/* TITLE */}
                <h3 className="mt-6 text-[27px] font-extrabold leading-[1.05] tracking-[-0.035em]">
                  {step.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 max-w-[245px] text-sm font-medium leading-7 text-white/90">
                  {step.description}
                </p>

                {/* bottom line */}
                <div className="mt-auto pt-7">
                  <div
                    className="
                      h-[3px]
                      w-10
                      rounded-full
                      bg-white/75
                      transition-all
                      duration-500

                      group-hover:w-20
                      group-hover:bg-white
                    "
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>

    {/* ======================================================== */}
    {/* MOBILE / TABLET                                          */}
    {/* ======================================================== */}

    <div className="mt-10 space-y-4 lg:hidden">
      {strategySteps.map((step, index) => {
        const Icon = step.icon;

        const mobileThemes = [
          "from-[#7c2d12]/88 via-[#c2410c]/78 to-[#ea580c]/68",
          "from-[#c2410c]/86 via-[#ea580c]/76 to-[#f97316]/64",
          "from-[#ea580c]/84 via-[#f97316]/72 to-[#fb923c]/62",
          "from-[#f97316]/80 via-[#fb923c]/70 to-[#f59e0b]/60",
          "from-[#d97706]/82 via-[#f59e0b]/70 to-[#fbbf24]/60",
        ];

        return (
          <div
            key={step.number}
            className="
              group
              relative
              min-h-[220px]
              overflow-hidden
              rounded-[1.75rem]
              bg-orange-600
              text-white
            "
          >
            {/* IMAGE */}
            <Image
              src={step.image}
              alt={`${step.title} strategy`}
              fill
              sizes="100vw"
              className="object-cover object-center opacity-50"
            />

            {/* COLOR OVERLAY */}
            <div
              className={`
                absolute
                inset-0
                bg-gradient-to-r
                ${mobileThemes[index % mobileThemes.length]}
              `}
            />

            {/* LARGE NUMBER */}
            <span className="pointer-events-none absolute -bottom-3 right-4 text-[80px] font-black leading-none tracking-[-0.08em] text-white/[0.10]">
              {step.number}
            </span>

            {/* CONTENT */}
            <div className="relative z-10 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/15 backdrop-blur-sm">
                  <Icon size={21} strokeWidth={1.8} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">
                    Step {step.number}
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold tracking-[-0.03em]">
                    {step.title}
                  </h3>
                </div>
              </div>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/90">
                {step.description}
              </p>

              <div className="mt-5 h-[3px] w-10 rounded-full bg-white/80" />
            </div>
          </div>
        );
      })}
    </div>

    {/* ======================================================== */}
    {/* BOTTOM                                                   */}
    {/* ======================================================== */}

    <div className="mt-9 flex items-center gap-4">
      <div className="h-px flex-1 bg-orange-200" />

      <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em]">
        <span className="text-slate-400">Understand</span>
        <ArrowRight size={12} className="text-orange-300" />

        <span className="text-slate-400">Plan</span>
        <ArrowRight size={12} className="text-orange-400" />

        <span className="text-slate-400">Create</span>
        <ArrowRight size={12} className="text-orange-400" />

        <span className="text-slate-400">Evaluate</span>
        <ArrowRight size={12} className="text-orange-500" />

        <span className="text-orange-500">Improve</span>
      </div>

      <div className="h-px flex-1 bg-orange-200" />
    </div>
  </div>
</section>



{/* ============================================================ */}
{/* 09 — COMMITMENTS                                             */}
{/* ============================================================ */}

<section
  id="commitments"
  className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
>
  <div className="mx-auto max-w-7xl">
    <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

      {/* ====================================================== */}
      {/* LEFT — CONTENT + IMAGE                                 */}
      {/* ====================================================== */}

      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
          Our Commitments
        </p>

        <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[58px]">
          Trust Is Built
          <span className="block text-orange-500">
            Through What We Do.
          </span>
        </h2>

        <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
          Our commitments reflect the standards we aim to uphold in our
          relationships with clients, collaborators, team members, and the
          wider community.
        </p>

        <div className="mt-7 flex items-center gap-3">
          <div className="h-[3px] w-14 rounded-full bg-orange-500" />
          <div className="h-px w-24 bg-orange-200" />
        </div>

        {/* IMAGE */}
        <div className="relative mt-5 h-[260px] w-full sm:h-[320px] lg:h-[350px]">
          <Image
            src="/images/companypage/companyculture/EMCompanyCommitment.png"
            alt="EasyMaster commitments illustration"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-contain object-center"
          />
        </div>
      </div>

      {/* ====================================================== */}
      {/* RIGHT — COMPACT CUT-CORNER CARDS                       */}
      {/* ====================================================== */}

      <div className="space-y-3">
        {commitments.map((commitment, index) => {
          const Icon = commitment.icon;

          const themes = [
            {
              main: "bg-[#fff1e8]",
              number: "bg-[#c2410c]",
              icon: "bg-[#ea580c]",
              border: "#fed7aa",
              corner: "bg-[#fed7aa]",
            },
            {
              main: "bg-[#fff5eb]",
              number: "bg-[#ea580c]",
              icon: "bg-[#f97316]",
              border: "#fdba74",
              corner: "bg-[#fdba74]",
            },
            {
              main: "bg-[#fff8ef]",
              number: "bg-[#f97316]",
              icon: "bg-[#fb923c]",
              border: "#fed7aa",
              corner: "bg-[#fed7aa]",
            },
            {
              main: "bg-[#fff7e8]",
              number: "bg-[#fb923c]",
              icon: "bg-[#f59e0b]",
              border: "#fde68a",
              corner: "bg-[#fde68a]",
            },
            {
              main: "bg-[#fff9e9]",
              number: "bg-[#f59e0b]",
              icon: "bg-[#f59e0b]",
              border: "#fde68a",
              corner: "bg-[#fde68a]",
            },
          ];

          const theme = themes[index % themes.length];

          return (
            <div
              key={commitment.title}
              className="
                group
                relative
                transition-all
                duration-500

                hover:-translate-y-[2px]
                hover:drop-shadow-[0_14px_18px_rgba(249,115,22,0.10)]
              "
            >
              {/* ================================================= */}
              {/* MAIN CARD                                         */}
              {/* ================================================= */}

              <div
                className={`
                  relative
                  grid
                  overflow-hidden
                  ${theme.main}

                  sm:grid-cols-[82px_1fr]
                `}
                style={{
                  clipPath:
                    "polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)",
                  border: `1px solid ${theme.border}`,
                }}
              >
                {/* ============================================= */}
                {/* NUMBER BLOCK                                  */}
                {/* ============================================= */}

                <div
                  className={`
                    relative
                    flex
                    min-h-[70px]
                    items-center
                    justify-between
                    px-5
                    text-white

                    sm:min-h-full
                    sm:flex-col
                    sm:justify-center
                    sm:px-2

                    ${theme.number}
                  `}
                >
                  <span className="text-[28px] font-black tracking-[-0.06em] sm:text-[34px]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-white/65 sm:mt-1">
                    Commitment
                  </span>

                  <div className="absolute bottom-0 right-0 top-0 hidden w-[3px] bg-white/20 sm:block" />
                </div>

                {/* ============================================= */}
                {/* CONTENT                                       */}
                {/* ============================================= */}

                <div className="relative flex items-center gap-4 px-5 py-4 sm:px-6">
                  {/* ICON */}
                  <div
                    className={`
                      relative
                      z-10
                      flex
                      h-10
                      w-10
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      ${theme.icon}
                      text-white
                      transition-all
                      duration-300

                      group-hover:scale-110
                      group-hover:-rotate-6
                    `}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                  </div>

                  {/* TEXT */}
                  <div className="relative z-10">
                    <h3 className="text-lg font-extrabold tracking-[-0.025em] text-slate-950 transition-colors duration-300 group-hover:text-orange-600 sm:text-xl">
                      {commitment.title}
                    </h3>

                    <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-600">
                      {commitment.description}
                    </p>
                  </div>

                  {/* WATERMARK */}
                  <span
                    className="
                      pointer-events-none
                      absolute
                      -bottom-3
                      right-5
                      text-[64px]
                      font-black
                      leading-none
                      tracking-[-0.08em]
                      text-orange-500/[0.05]
                    "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* BOTTOM HOVER LINE */}
                  <div
                    className="
                      absolute
                      bottom-0
                      left-0
                      h-[3px]
                      w-0
                      bg-orange-500
                      transition-all
                      duration-700

                      group-hover:w-full
                    "
                  />
                </div>
              </div>

              {/* ================================================= */}
              {/* CUT CORNER                                        */}
              {/* ================================================= */}

              <div
                className={`
                  pointer-events-none
                  absolute
                  right-0
                  top-0
                  h-[22px]
                  w-[22px]
                  ${theme.corner}
                `}
                style={{
                  clipPath: "polygon(0 0, 100% 100%, 0 100%)",
                }}
              />

              {/* WHITE INNER TRIANGLE */}
              <div
                className="
                  pointer-events-none
                  absolute
                  right-[1px]
                  top-[1px]
                  h-[19px]
                  w-[19px]
                  bg-white/80
                "
                style={{
                  clipPath: "polygon(100% 0, 100% 100%, 0 0)",
                }}
              />
            </div>
          );
        })}

        {/* ==================================================== */}
        {/* BOTTOM                                               */}
        {/* ==================================================== */}

        <div className="flex items-center gap-4 pt-3">
          <div className="h-px flex-1 bg-orange-200" />

          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-500">
            Commit • Act • Build Trust
          </p>
        </div>
      </div>
    </div>
  </div>
</section>


{/* ============================================================ */}
{/* 10 — PHILOSOPHY                                              */}
{/* ============================================================ */}

<section
  id="philosophy"
  className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
>
  {/* soft background */}
  <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-orange-100/35 blur-[120px]" />
  <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-amber-100/30 blur-[130px]" />

  <div className="relative mx-auto max-w-7xl">
    <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">

      {/* ====================================================== */}
      {/* LEFT — IMAGE + TITLE                                   */}
      {/* ====================================================== */}

      <div>
        {/* IMAGE */}
        <div className="relative mb-5 h-[240px] w-full sm:h-[290px] lg:h-[320px]">
          <Image
            src="/images/companypage/companyculture/EMCompanyPhilosophy.png"
            alt="EasyMaster philosophy illustration"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-contain object-center"
          />
        </div>

        <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
          Our Philosophy
        </p>

        <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[58px]">
          Think Creatively.
          <span className="block text-orange-500">
            Build Thoughtfully.
          </span>
          Keep Improving.
        </h2>

        <div className="mt-7 flex items-center gap-3">
          <div className="h-[3px] w-14 rounded-full bg-orange-500" />
          <div className="h-px w-24 bg-orange-200" />
        </div>

        
      </div>

      {/* ====================================================== */}
      {/* RIGHT — PHILOSOPHY CARDS + CONTENT                     */}
      {/* ====================================================== */}

      <div>
        <div className="grid gap-4 sm:grid-cols-3">

          {/* ================================================== */}
          {/* 01 — TOP RIGHT CUT                                 */}
          {/* ================================================== */}

          <div
            className="
              group
              relative
              min-h-[370px]
              overflow-hidden
              bg-gradient-to-b
              from-[#c2410c]
              via-[#ea580c]
              to-[#f97316]
              p-6
              text-white
              transition-all
              duration-500

              hover:-translate-y-2
              hover:shadow-[0_26px_55px_-25px_rgba(234,88,12,0.5)]

              sm:min-h-[430px]
            "
            style={{
              clipPath:
                "polygon(0 0, 82% 0, 100% 10%, 100% 100%, 0 100%)",
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            />

            <span className="pointer-events-none absolute -bottom-5 right-3 text-[110px] font-black leading-none tracking-[-0.08em] text-white/[0.07]">
              01
            </span>

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/15 backdrop-blur-sm">
                <Code2 size={22} strokeWidth={1.8} />
              </div>

              <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
                Philosophy 01
              </p>

              <h3 className="mt-3 text-xl font-extrabold leading-tight tracking-[-0.035em] sm:text-[21px]">
                Technology
                <span className="block">With Purpose</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-white/85">
                We use technology to solve problems, create opportunities, and
                make everyday experiences more effective.
              </p>

              <div className="mt-auto pt-8">
                <div className="h-[3px] w-9 rounded-full bg-white/70 transition-all duration-500 group-hover:w-16" />
              </div>
            </div>
          </div>

          {/* ================================================== */}
          {/* 02 — BOTTOM RIGHT CUT                              */}
          {/* ================================================== */}

          <div
            className="
              group
              relative
              min-h-[370px]
              overflow-hidden
              bg-gradient-to-b
              from-[#f97316]
              via-[#fb923c]
              to-[#f59e0b]
              p-6
              text-white
              transition-all
              duration-500

              hover:-translate-y-2
              hover:shadow-[0_26px_55px_-25px_rgba(249,115,22,0.5)]

              sm:min-h-[430px]
            "
            style={{
              clipPath:
                "polygon(0 0, 100% 0, 100% 90%, 82% 100%, 0 100%)",
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            />

            <span className="pointer-events-none absolute -bottom-5 right-3 text-[110px] font-black leading-none tracking-[-0.08em] text-white/[0.07]">
              02
            </span>

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/15 backdrop-blur-sm">
                <Palette size={22} strokeWidth={1.8} />
              </div>

              <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
                Philosophy 02
              </p>

              <h3 className="mt-3 text-xl font-extrabold leading-tight tracking-[-0.035em] sm:text-[21px]">
                Creativity
                <span className="block">With Clarity</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-white/85">
                We encourage fresh thinking while keeping usability,
                practicality, and meaningful outcomes at the center.
              </p>

              <div className="mt-auto pt-8">
                <div className="h-[3px] w-9 rounded-full bg-white/70 transition-all duration-500 group-hover:w-16" />
              </div>
            </div>
          </div>

          {/* ================================================== */}
          {/* 03 — TOP RIGHT CUT                                 */}
          {/* ================================================== */}

          <div
            className="
              group
              relative
              min-h-[370px]
              overflow-hidden
              bg-gradient-to-b
              from-[#fb923c]
              via-[#f59e0b]
              to-[#fbbf24]
              p-6
              text-white
              transition-all
              duration-500

              hover:-translate-y-2
              hover:shadow-[0_26px_55px_-25px_rgba(245,158,11,0.5)]

              sm:min-h-[430px]
            "
            style={{
              clipPath:
                "polygon(0 0, 82% 0, 100% 10%, 100% 100%, 0 100%)",
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            />

            <span className="pointer-events-none absolute -bottom-5 right-3 text-[110px] font-black leading-none tracking-[-0.08em] text-white/[0.07]">
              03
            </span>

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/15 backdrop-blur-sm">
                <BookOpen size={22} strokeWidth={1.8} />
              </div>

              <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
                Philosophy 03
              </p>

              <h3 className="mt-3 text-xl font-extrabold leading-tight tracking-[-0.035em] sm:text-[21px]">
                Progress Through
                <span className="block">Learning</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-white/85">
                We believe growth comes from curiosity, collaboration,
                reflection, and the willingness to improve.
              </p>

              <div className="mt-auto pt-8">
                <div className="h-[3px] w-9 rounded-full bg-white/70 transition-all duration-500 group-hover:w-16" />
              </div>
            </div>
          </div>
        </div>

        {/* ==================================================== */}
        {/* PHILOSOPHY DESCRIPTION — UNDER RIGHT CONTENT         */}
        {/* ==================================================== */}

        <div className="mt-8 border-orange-500 pl-5">
          <p className="max-w-3xl text-base leading-8 text-slate-600">
            We believe technology is most valuable when it serves a{" "}
            <span className="font-semibold text-slate-900">
              clear purpose
            </span>{" "}
            and makes something better for the people who use it. Our
            philosophy brings together{" "}
            <span className="font-semibold text-slate-900">
              purposeful technology, thoughtful creativity, and continuous
              learning
            </span>{" "}
            — seeing every solution as a foundation for progress and what
            comes next.
          </p>
        </div>
      </div>
    </div>

    {/* ======================================================== */}
    {/* BOTTOM                                                   */}
    {/* ======================================================== */}

    <div className="mt-10 flex items-center gap-4">
      <div className="h-px flex-1 bg-orange-200" />

      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-500">
        Think • Build • Learn • Improve
      </p>

      <div className="h-px flex-1 bg-orange-200" />
    </div>
  </div>
</section>
      {/* ============================================================ */}
      {/* FINAL CTA                                                    */}
      {/* ============================================================ */}



{/* ============================================================ */}
{/* FINAL CTA — THE FOUNDATION IS JUST THE BEGINNING             */}
{/* ============================================================ */}

<section
  className="
    relative
    left-1/2
    w-screen
    -translate-x-1/2
    overflow-hidden
    py-20
    text-white
    lg:py-24
  "
  style={{
    backgroundImage:
      "linear-gradient(120deg, #9a3412, #ea580c, #f97316, #fb923c, #f59e0b, #9a3412)",
    backgroundSize: "500% 500%",
    animation: "foundationGradient 16s ease-in-out infinite",
  }}
>
  {/* ======================================================== */}
  {/* ANIMATED BACKGROUND CIRCLES                              */}
  {/* ======================================================== */}

  {/* TOP RIGHT CIRCLE */}
  <div
    className="
      foundation-circle-one
      pointer-events-none
      absolute
      -right-20
      -top-24
      h-72
      w-72
      rounded-full
      border-[45px]
      border-white/10
    "
  />

  {/* BOTTOM CIRCLE */}
  <div
    className="
      foundation-circle-two
      pointer-events-none
      absolute
      -bottom-36
      left-[28%]
      h-80
      w-80
      rounded-full
      border-[45px]
      border-white/10
    "
  />

  {/* EXTRA SMALL FLOATING RING */}
  <div
    className="
      foundation-circle-three
      pointer-events-none
      absolute
      right-[28%]
      top-[18%]
      h-24
      w-24
      rounded-full
      border-[12px]
      border-white/[0.08]
    "
  />

  {/* SOFT GLOW */}
  <div className="pointer-events-none absolute left-[10%] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-white/[0.06] blur-[100px]" />

  {/* DOTTED TEXTURE */}
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.10]"
    style={{
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
      backgroundSize: "16px 16px",
    }}
  />

  {/* ======================================================== */}
  {/* CONTENT                                                  */}
  {/* ======================================================== */}

  <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
    <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">

      {/* LEFT */}
      <div className="max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
          Built on Purpose. Moving With Direction.
        </p>

        <h2 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl lg:text-[62px]">
          The Foundation Is
          <span className="block">Just the Beginning.</span>
        </h2>

        <p className="mt-7 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
          Our mission gives us purpose. Our vision gives us direction. Our
          values and principles shape how we work, while our goals and
          commitments guide the progress we make.
        </p>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
          Discover how these beliefs come to life through our people, our
          journey, and the work we do.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <div className="h-[3px] w-14 rounded-full bg-white" />
          <div className="h-px w-24 bg-white/35" />
        </div>
      </div>

      {/* RIGHT — BUTTONS */}
      <div className="flex flex-col gap-3 sm:flex-row lg:min-w-[220px] lg:flex-col">
        <Link
          href="/company/story"
          className="
            group
            inline-flex
            items-center
            justify-center
            gap-3
            rounded-full
            bg-white
            px-7
            py-4
            text-sm
            font-bold
            text-orange-600
            shadow-[0_12px_30px_-15px_rgba(0,0,0,0.35)]
            transition-all
            duration-300

            hover:-translate-y-1
            hover:bg-orange-50
            hover:shadow-[0_18px_35px_-14px_rgba(0,0,0,0.35)]
          "
        >
          Discover Our Story

          <ArrowRight
            size={17}
            strokeWidth={2}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        <Link
          href="/company/team"
          className="
            group
            inline-flex
            items-center
            justify-center
            gap-3
            rounded-full
            border
            border-white/45
            bg-white/[0.08]
            px-7
            py-4
            text-sm
            font-bold
            text-white
            backdrop-blur-sm
            transition-all
            duration-300

            hover:-translate-y-1
            hover:border-white
            hover:bg-white/15
          "
        >
          Meet Our Team

          <Users
            size={17}
            strokeWidth={1.9}
            className="transition-transform duration-300 group-hover:scale-110"
          />
        </Link>
      </div>
    </div>

    {/* BOTTOM */}
    <div className="mt-14 flex items-center gap-4">
      <div className="h-px flex-1 bg-white/25" />

      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
        Purpose • Direction • Progress
      </p>

      <div className="h-px flex-1 bg-white/25" />
    </div>
  </div>

  {/* ======================================================== */}
  {/* ANIMATIONS                                               */}
  {/* ======================================================== */}

  <style>{`
    @keyframes foundationGradient {
      0% {
        background-position: 0% 50%;
      }

      20% {
        background-position: 25% 50%;
      }

      40% {
        background-position: 50% 50%;
      }

      60% {
        background-position: 75% 50%;
      }

      80% {
        background-position: 100% 50%;
      }

      100% {
        background-position: 0% 50%;
      }
    }

    /* TOP RIGHT CIRCLE */
    @keyframes foundationCircleOne {
      0% {
        transform: translate(0, 0) rotate(0deg) scale(1);
      }

      25% {
        transform: translate(-24px, 18px) rotate(45deg) scale(1.06);
      }

      50% {
        transform: translate(-8px, 38px) rotate(90deg) scale(0.96);
      }

      75% {
        transform: translate(20px, 16px) rotate(135deg) scale(1.04);
      }

      100% {
        transform: translate(0, 0) rotate(180deg) scale(1);
      }
    }

    /* BOTTOM CIRCLE */
    @keyframes foundationCircleTwo {
      0% {
        transform: translate(0, 0) rotate(0deg) scale(1);
      }

      25% {
        transform: translate(32px, -18px) rotate(-45deg) scale(0.95);
      }

      50% {
        transform: translate(52px, -38px) rotate(-90deg) scale(1.06);
      }

      75% {
        transform: translate(18px, -24px) rotate(-135deg) scale(0.98);
      }

      100% {
        transform: translate(0, 0) rotate(-180deg) scale(1);
      }
    }

    /* SMALL RING */
    @keyframes foundationCircleThree {
      0% {
        transform: translateY(0) scale(1);
        opacity: 0.45;
      }

      50% {
        transform: translateY(28px) scale(1.15);
        opacity: 0.8;
      }

      100% {
        transform: translateY(0) scale(1);
        opacity: 0.45;
      }
    }

    .foundation-circle-one {
      animation: foundationCircleOne 18s ease-in-out infinite alternate;
      will-change: transform;
    }

    .foundation-circle-two {
      animation: foundationCircleTwo 22s ease-in-out infinite alternate;
      will-change: transform;
    }

    .foundation-circle-three {
      animation: foundationCircleThree 9s ease-in-out infinite;
      will-change: transform, opacity;
    }

    @media (prefers-reduced-motion: reduce) {
      .foundation-circle-one,
      .foundation-circle-two,
      .foundation-circle-three {
        animation: none;
      }
    }
  `}</style>
</section>

      {/* ============================================================ */}
{/* FINAL CTA — THE FOUNDATION IS JUST THE BEGINNING             */}
{/* ============================================================ */}

<section className="relative overflow-hidden px-6 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-28">
  <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-500 via-orange-500 to-amber-400 px-7 py-16 text-white sm:px-12 sm:py-20 lg:px-16">

    {/* Decorative background elements */}
    <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[45px] border-white/10" />
    <div className="pointer-events-none absolute -bottom-36 left-1/3 h-80 w-80 rounded-full border-[45px] border-white/10" />

    <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">

      {/* CTA Content */}
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-100">
          Built on Purpose. Moving With Direction.
        </p>

        <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          The Foundation Is Just the Beginning.
        </h2>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-orange-50 sm:text-base">
          Our mission gives us purpose. Our vision gives us direction.
          Our values and principles shape how we work, while our goals
          and commitments guide the progress we make.
        </p>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-orange-50 sm:text-base">
          Discover how these beliefs come to life through our people,
          our journey, and the work we do.
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">

        <Link
          href="/company/story"
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-orange-600 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50 hover:shadow-xl"
        >
          Discover Our Story
          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        <Link
          href="/company/team"
          className="inline-flex items-center justify-center gap-3 rounded-full border border-white/40 px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-white/10"
        >
          Meet Our Team
          <Users size={17} />
        </Link>

      </div>
    </div>
  </div>
</section>

{/* ============================================================ */}
{/* FINAL CTA — THE FOUNDATION IS JUST THE BEGINNING             */}
{/* ============================================================ */}

<section
  className="
    relative
    left-1/2
    w-screen
    -translate-x-1/2
    overflow-hidden
    py-20
    text-white
    lg:py-24
  "
  style={{
    backgroundImage:
      "linear-gradient(120deg, #9a3412, #ea580c, #f97316, #fb923c, #f59e0b, #9a3412)",
    backgroundSize: "500% 500%",
    animation: "foundationGradient 16s ease-in-out infinite",
  }}
>
  {/* ======================================================== */}
  {/* BACKGROUND DECORATION                                    */}
  {/* ======================================================== */}

  <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[45px] border-white/10" />

  <div className="pointer-events-none absolute -bottom-36 left-[28%] h-80 w-80 rounded-full border-[45px] border-white/10" />

  {/* soft glow */}
  <div className="pointer-events-none absolute left-[10%] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-white/[0.06] blur-[100px]" />

  {/* dotted texture */}
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.10]"
    style={{
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
      backgroundSize: "16px 16px",
    }}
  />

  {/* ======================================================== */}
  {/* CONTENT                                                  */}
  {/* ======================================================== */}

  <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
    <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">

      {/* ====================================================== */}
      {/* LEFT — CTA CONTENT                                     */}
      {/* ====================================================== */}

      <div className="max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
          Built on Purpose. Moving With Direction.
        </p>

        <h2 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl lg:text-[62px]">
          The Foundation Is
          <span className="block">Just the Beginning.</span>
        </h2>

        <p className="mt-7 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
          Our mission gives us purpose. Our vision gives us direction. Our
          values and principles shape how we work, while our goals and
          commitments guide the progress we make.
        </p>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
          Discover how these beliefs come to life through our people, our
          journey, and the work we do.
        </p>

        {/* accent */}
        <div className="mt-8 flex items-center gap-3">
          <div className="h-[3px] w-14 rounded-full bg-white" />
          <div className="h-px w-24 bg-white/35" />
        </div>
      </div>

      {/* ====================================================== */}
      {/* RIGHT — CTA BUTTONS                                    */}
      {/* ====================================================== */}

      <div className="flex flex-col gap-3 sm:flex-row lg:min-w-[220px] lg:flex-col">
        <Link
          href="/company/story"
          className="
            group
            inline-flex
            items-center
            justify-center
            gap-3
            rounded-full
            bg-white
            px-7
            py-4
            text-sm
            font-bold
            text-orange-600
            shadow-[0_12px_30px_-15px_rgba(0,0,0,0.35)]
            transition-all
            duration-300

            hover:-translate-y-1
            hover:bg-orange-50
            hover:shadow-[0_18px_35px_-14px_rgba(0,0,0,0.35)]
          "
        >
          Discover Our Story

          <ArrowRight
            size={17}
            strokeWidth={2}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        <Link
          href="/company/team"
          className="
            group
            inline-flex
            items-center
            justify-center
            gap-3
            rounded-full
            border
            border-white/45
            bg-white/[0.08]
            px-7
            py-4
            text-sm
            font-bold
            text-white
            backdrop-blur-sm
            transition-all
            duration-300

            hover:-translate-y-1
            hover:border-white
            hover:bg-white/15
          "
        >
          Meet Our Team

          <Users
            size={17}
            strokeWidth={1.9}
            className="transition-transform duration-300 group-hover:scale-110"
          />
        </Link>
      </div>
    </div>

    {/* ======================================================== */}
    {/* BOTTOM DETAIL                                           */}
    {/* ======================================================== */}

    <div className="mt-14 flex items-center gap-4">
      <div className="h-px flex-1 bg-white/25" />

      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
        Purpose • Direction • Progress
      </p>

      <div className="h-px flex-1 bg-white/25" />
    </div>
  </div>

  {/* ======================================================== */}
  {/* GRADIENT ANIMATION                                       */}
  {/* ======================================================== */}

  <style>{`
    @keyframes foundationGradient {
      0% {
        background-position: 0% 50%;
      }

      20% {
        background-position: 25% 50%;
      }

      40% {
        background-position: 50% 50%;
      }

      60% {
        background-position: 75% 50%;
      }

      80% {
        background-position: 100% 50%;
      }

      100% {
        background-position: 0% 50%;
      }
    }
  `}</style>
</section>

{/* ============================================================ */}
{/* PAGE CLOSING                                                  */}
{/* ============================================================ */}

<footer className="border-t border-slate-100 bg-white px-6 py-8 sm:px-8 lg:px-12">
  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

    <Link
      href="/company"
      className="text-sm font-bold tracking-tight text-slate-900 transition-colors hover:text-orange-500"
    >
      EasyMaster <span className="text-orange-500">IT Solutions</span>
    </Link>

    <p className="text-xs leading-6 text-slate-400">
      Built with purpose. Driven by creativity. Always moving forward.
    </p>

    <Link
      href="/company"
      className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition-colors hover:text-orange-500"
    >
      Back to About Us
      <ArrowRight size={14} />
    </Link>

  </div>
</footer>

</main>
  )
}