"use client";

import React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Check,
  ChevronRight,
  Code2,
  Compass,
  HeartHandshake,
  Lightbulb,
  MessageSquareQuote,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Zap,
  ArrowRight,
  History,
  Briefcase,
} from "lucide-react";


const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});







const stats = [
  {
    value: "2020",
    title: "Our Journey",
    description: "The year our journey began.",
    label: "Since",
    color: "bg-[#E85D04]",
  },
  {
    value: "360°",
    title: "Digital Solutions",
    description: "End-to-end solutions built around real needs.",
    label: "Approach",
    color: "bg-[#F97316]",
  },
  {
    value: "100%",
    title: "Client Focused",
    description: "Every solution starts with understanding people.",
    label: "Commitment",
    color: "bg-[#FB923C]",
  },
  {
    value: "∞",
    title: "Ideas to Explore",
    description: "Always curious. Always creating what comes next.",
    label: "Possibilities",
    color: "bg-[#F59E0B]",
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We explore better technologies, smarter workflows, and thoughtful ideas to create solutions that move businesses forward.",
  },
  {
    icon: ShieldCheck,
    title: "Quality",
    description:
      "From design details to development standards, we care about creating reliable digital experiences with purpose.",
  },
  {
    icon: HeartHandshake,
    title: "Partnership",
    description:
      "We work collaboratively, communicate clearly, and build around the real objectives behind every project.",
  },
  {
    icon: Zap,
    title: "Progress",
    description:
      "We believe great digital products keep evolving. We learn, improve, adapt, and continuously raise the standard.",
  },
];

const aboutLinks = [
  {
    number: "01",
    eyebrow: "Purpose & Direction",
    title: "Mission & Vision",
    description:
      "Discover the purpose that guides our work today and the future we are working to create through technology, creativity, and meaningful digital experiences.",
    href: "/company/mission-vision",
    icon: Target,
  },
  {
    number: "02",
    eyebrow: "Where It Started",
    title: "Our Story",
    description:
      "From creative beginnings to a growing technology-focused team, explore the journey, ideas, lessons, and ambition behind EasyMaster IT Solutions.",
    href: "/company/story",
    icon: Rocket,
  },
  {
    number: "03",
    eyebrow: "People Behind the Work",
    title: "Our Team",
    description:
      "Meet the people, skills, collaboration, and perspectives that turn ideas into useful digital products and memorable creative experiences.",
    href: "/company/team",
    icon: Users,
  },
  {
    number: "04",
    eyebrow: "Grow With Us",
    title: "Careers",
    description:
      "Explore opportunities to learn, contribute, experiment, and grow with a team interested in technology, design, creativity, and real-world problem solving.",
    href: "/company/careers",
    icon: BriefcaseBusiness,
  },
  {
    number: "05",
    eyebrow: "From Our Leadership",
    title: "CEO Message",
    description:
      "Read the perspective behind our direction, the principles that shape our decisions, and the ambition driving the next chapter of EasyMaster.",
    href: "/company/ceo",
    icon: MessageSquareQuote,
  },
];

export default function CompanyOverview() {

const [activePrinciple, setActivePrinciple] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setActivePrinciple((current) => (current + 1) % values.length);
  }, 3500);

  return () => clearInterval(interval);
}, []);




  return (
    <main
      className={`${plusJakarta.className} overflow-hidden bg-slate-50 text-slate-950`}
    >
      {/* ================================================================ */}
      {/* HERO                                                             */}
      {/* ================================================================ */}






<section className="relative overflow-hidden bg-[#100400] text-white">
  <style>{`
    /* ==========================================================
       DIAGONAL PHOTO CONVEYOR
       ========================================================== */

    @keyframes diagonalShowcase {
      0%, 15% {
        transform:
          translate(-50%, -50%)
          translate3d(-250px, 145px, 0)
          scale(0.68)
          rotate(-8deg);
        opacity: 0.35;
        filter: brightness(0.6) saturate(0.7);
        z-index: 10;
      }

      20%, 35% {
        transform:
          translate(-50%, -50%)
          translate3d(-135px, 72px, 0)
          scale(0.82)
          rotate(-4deg);
        opacity: 0.7;
        filter: brightness(0.8) saturate(0.85);
        z-index: 25;
      }

      40%, 55% {
        transform:
          translate(-50%, -50%)
          translate3d(0, 0, 0)
          scale(1.08)
          rotate(0deg);
        opacity: 1;
        filter: brightness(1.04) saturate(1.05);
        z-index: 60;
      }

      60%, 75% {
        transform:
          translate(-50%, -50%)
          translate3d(135px, -72px, 0)
          scale(0.82)
          rotate(4deg);
        opacity: 0.7;
        filter: brightness(0.8) saturate(0.85);
        z-index: 25;
      }

      80%, 95% {
        transform:
          translate(-50%, -50%)
          translate3d(250px, -145px, 0)
          scale(0.68)
          rotate(8deg);
        opacity: 0.35;
        filter: brightness(0.6) saturate(0.7);
        z-index: 10;
      }

      100% {
        transform:
          translate(-50%, -50%)
          translate3d(-250px, 145px, 0)
          scale(0.68)
          rotate(-8deg);
        opacity: 0.35;
        filter: brightness(0.6) saturate(0.7);
        z-index: 10;
      }
    }

    @keyframes diagonalGlow {
      0%, 100% {
        opacity: 0.28;
        transform: translate(-50%, -50%) scale(0.92);
      }

      50% {
        opacity: 0.58;
        transform: translate(-50%, -50%) scale(1.12);
      }
    }

    @keyframes bgMoveOne {
      0%, 100% {
        transform: translate3d(0,0,0) scale(1);
      }

      50% {
        transform: translate3d(90px,50px,0) scale(1.15);
      }
    }

    @keyframes bgMoveTwo {
      0%, 100% {
        transform: translate3d(0,0,0) scale(1);
      }

      50% {
        transform: translate3d(-80px,40px,0) scale(1.12);
      }
    }

    .diagonal-card {
      animation: diagonalShowcase 20s
        cubic-bezier(0.65, 0, 0.35, 1)
        infinite;

      transform-origin: center center;
      will-change: transform, opacity, filter;
    }

    .diagonal-card-1 {
      animation-delay: 0s;
    }

    .diagonal-card-2 {
      animation-delay: -4s;
    }

    .diagonal-card-3 {
      animation-delay: -8s;
    }

    .diagonal-card-4 {
      animation-delay: -12s;
    }

    .diagonal-card-5 {
      animation-delay: -16s;
    }

    .diagonal-halo {
      animation: diagonalGlow 8s ease-in-out infinite;
    }

    .bg-orange-one {
      animation: bgMoveOne 13s ease-in-out infinite;
    }

    .bg-orange-two {
      animation: bgMoveTwo 15s ease-in-out infinite;
    }

    @media (max-width: 640px) {
      @keyframes diagonalShowcase {
        0%, 15% {
          transform:
            translate(-50%, -50%)
            translate3d(-120px, 85px, 0)
            scale(0.62)
            rotate(-7deg);
          opacity: 0.28;
          z-index: 10;
        }

        20%, 35% {
          transform:
            translate(-50%, -50%)
            translate3d(-65px, 42px, 0)
            scale(0.78)
            rotate(-4deg);
          opacity: 0.68;
          z-index: 25;
        }

        40%, 55% {
          transform:
            translate(-50%, -50%)
            translate3d(0,0,0)
            scale(1)
            rotate(0deg);
          opacity: 1;
          z-index: 60;
        }

        60%, 75% {
          transform:
            translate(-50%, -50%)
            translate3d(65px, -42px, 0)
            scale(0.78)
            rotate(4deg);
          opacity: 0.68;
          z-index: 25;
        }

        80%, 95% {
          transform:
            translate(-50%, -50%)
            translate3d(120px, -85px, 0)
            scale(0.62)
            rotate(7deg);
          opacity: 0.28;
          z-index: 10;
        }

        100% {
          transform:
            translate(-50%, -50%)
            translate3d(-120px, 85px, 0)
            scale(0.62)
            rotate(-7deg);
          opacity: 0.28;
            z-index: 10;
        }
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .diagonal-card,
      .diagonal-halo,
      .bg-orange-one,
      .bg-orange-two {
        animation: none;
      }
    }
  `}</style>

  {/* ============================================================ */}
  {/* BACKGROUND */}
  {/* ============================================================ */}

  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div
      className="
        absolute
        inset-0
bg-[linear-gradient(135deg,#1a0700_0%,#321000_32%,#5a1d00_68%,#241000_100%)]      "
    />

    <div
      className="
        bg-orange-one
        absolute
        -left-40
        -top-40
        h-[540px]
        w-[540px]
        rounded-full
        bg-orange-500/40
        blur-[145px]
      "
    />

    <div
      className="
        bg-orange-two
        absolute
        right-[-180px]
        top-[-90px]
        h-[700px]
        w-[700px]
        rounded-full
        bg-amber-500/20
        blur-[175px]
      "
    />

    <div
      className="
        absolute
        right-[5%]
        top-[20%]
        h-[470px]
        w-[700px]
        rounded-full
        bg-orange-500/10
        blur-[165px]
      "
    />

    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />

    <div
      className="
        absolute
        inset-0
        opacity-[0.025]
        [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
        [background-size:48px_48px]
      "
    />
  </div>

  {/* ============================================================ */}
  {/* HERO */}
  {/* ============================================================ */}

  <div
  className="
    relative
    z-10
    mx-auto
    grid
    w-full
    max-w-[1500px]
    items-center
    gap-10

    px-6
    py-14

    sm:px-10
    sm:py-16

    lg:min-h-[620px]
    lg:grid-cols-[0.85fr_1.15fr]
    lg:gap-6
    lg:px-12
    lg:py-14

    xl:px-16
    xl:py-16
  "
>
    {/* ========================================================== */}
    {/* LEFT */}
    {/* ========================================================== */}

    <div
  className="
    relative
    z-30
    mx-auto
    max-w-2xl
    text-center

    lg:mx-0
    lg:pl-8
    lg:text-left

    xl:pl-12
    2xl:pl-16
  "
>
      

      <h1
        className="
          text-4xl
          font-extrabold
          leading-[1.04]
          tracking-tight
          text-white

          sm:text-5xl
          lg:text-[56px]
          xl:text-[64px]
        "
      >
        Technology that turns

        <span className="block">
          ideas into{" "}

          <span
            className="
              bg-gradient-to-r
              from-orange-300
              via-amber-300
              to-orange-500
              bg-clip-text
              text-transparent
            "
          >
            possibilities.
          </span>
        </span>
      </h1>

      <p
        className="
          mx-auto
          mt-5
          max-w-xl
          text-sm
          leading-7
          text-orange-50/65

          sm:text-base

          lg:mx-0
          lg:text-[17px]
        "
      >
        EasyMaster IT Solutions combines technology, creativity, and thoughtful
        problem solving to transform ideas into meaningful digital experiences
        built for growth.
      </p>

      <div
        className="
          mt-7
          flex
          flex-col
          items-center
          justify-center
          gap-3

          sm:flex-row
          lg:justify-start
        "
      >
        <a
          href="#discover"
          className="
            group
            inline-flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-full
            bg-gradient-to-r
            from-orange-500
            to-amber-500
            px-6
            py-3.5
            text-sm
            font-bold
            text-white
            shadow-[0_15px_40px_rgba(249,115,22,0.25)]
            transition-all
            duration-300

            hover:-translate-y-1
            hover:shadow-[0_20px_50px_rgba(249,115,22,0.38)]

            sm:w-auto
          "
        >
          Discover Our Story

          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>

        <Link
          href="/contact"
          className="
            group
            inline-flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-full
            border
            border-orange-300/20
            bg-white/[0.04]
            px-6
            py-3.5
            text-sm
            font-semibold
            text-white
            backdrop-blur-xl
            transition-all
            duration-300

            hover:-translate-y-1
            hover:border-orange-300/40
            hover:bg-orange-400/10

            sm:w-auto
          "
        >
          Talk to Our Team

          <ArrowUpRight
            size={16}
            className="
              transition-transform
              duration-300
              group-hover:-translate-y-1
              group-hover:translate-x-1
            "
          />
        </Link>
      </div>
    </div>

    {/* ========================================================== */}
    {/* RIGHT — DIAGONAL CONVEYOR */}
    {/* ========================================================== */}

    <div
      className="
        relative
        mx-auto
        h-[420px]
        w-full
        max-w-[780px]

        sm:h-[500px]
        lg:h-[540px]
      "
    >
      {/* MAIN GLOW */}
      <div
        className="
          diagonal-halo
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[430px]
          w-[620px]
          rounded-full
          bg-orange-500/18
          blur-[120px]
        "
      />

      {/* ======================================================== */}
      {/* DIAGONAL GUIDE */}
      {/* ======================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-px
          w-[85%]
          -translate-x-1/2
          -translate-y-1/2
          -rotate-[28deg]
          bg-gradient-to-r
          from-transparent
          via-orange-300/20
          to-transparent
        "
      />

      {/* small decorative dots */}

      <div
        className="
          pointer-events-none
          absolute
          bottom-[18%]
          left-[14%]
          h-2
          w-2
          rounded-full
          bg-orange-400/60
          shadow-[0_0_18px_rgba(251,146,60,0.7)]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          right-[14%]
          top-[18%]
          h-2
          w-2
          rounded-full
          bg-amber-300/50
          shadow-[0_0_18px_rgba(252,211,77,0.6)]
        "
      />

      {/* ======================================================== */}
      {/* IMAGE 01 */}
      {/* ======================================================== */}

      <div
        className="
          diagonal-card
          diagonal-card-1
          group
          absolute
          left-1/2
          top-1/2

          h-[275px]
          w-[190px]

          overflow-hidden
          rounded-[30px]

          border
          border-orange-300/20

          bg-orange-950

          shadow-[0_30px_90px_rgba(0,0,0,0.55)]

          sm:h-[330px]
          sm:w-[225px]

          lg:h-[360px]
          lg:w-[245px]
        "
      >
        <Image
          src="/images/companypage/company_Main_Hero_01.webp"
          alt="EasyMaster IT Solutions team member"
          fill
          priority
          sizes="245px"
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-[#351000]/50
            via-transparent
            to-white/[0.04]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-[30px]
            ring-1
            ring-inset
            ring-white/10
          "
        />
      </div>

      {/* ======================================================== */}
      {/* IMAGE 02 */}
      {/* ======================================================== */}

      <div
        className="
          diagonal-card
          diagonal-card-2
          group
          absolute
          left-1/2
          top-1/2

          h-[275px]
          w-[190px]

          overflow-hidden
          rounded-[30px]

          border
          border-orange-300/20

          bg-orange-950

          shadow-[0_30px_90px_rgba(0,0,0,0.55)]

          sm:h-[330px]
          sm:w-[225px]

          lg:h-[360px]
          lg:w-[245px]
        "
      >
        <Image
          src="/images/companypage/company_Main_Hero_02.webp"
          alt="EasyMaster IT Solutions team member"
          fill
          priority
          sizes="245px"
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-[#351000]/50
            via-transparent
            to-white/[0.04]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-[30px]
            ring-1
            ring-inset
            ring-white/10
          "
        />
      </div>

      {/* ======================================================== */}
      {/* IMAGE 03 */}
      {/* ======================================================== */}

      <div
        className="
          diagonal-card
          diagonal-card-3
          group
          absolute
          left-1/2
          top-1/2

          h-[275px]
          w-[190px]

          overflow-hidden
          rounded-[30px]

          border
          border-orange-300/20

          bg-orange-950

          shadow-[0_30px_90px_rgba(0,0,0,0.55)]

          sm:h-[330px]
          sm:w-[225px]

          lg:h-[360px]
          lg:w-[245px]
        "
      >
        <Image
          src="/images/companypage/company_Main_Hero_03.webp"
          alt="EasyMaster IT Solutions featured team member"
          fill
          priority
          sizes="245px"
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-[#351000]/50
            via-transparent
            to-white/[0.04]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-[30px]
            ring-1
            ring-inset
            ring-white/10
          "
        />
      </div>

      {/* ======================================================== */}
      {/* IMAGE 04 */}
      {/* ======================================================== */}

      <div
        className="
          diagonal-card
          diagonal-card-4
          group
          absolute
          left-1/2
          top-1/2

          h-[275px]
          w-[190px]

          overflow-hidden
          rounded-[30px]

          border
          border-orange-300/20

          bg-orange-950

          shadow-[0_30px_90px_rgba(0,0,0,0.55)]

          sm:h-[330px]
          sm:w-[225px]

          lg:h-[360px]
          lg:w-[245px]
        "
      >
        <Image
          src="/images/companypage/company_Main_Hero_04.webp"
          alt="EasyMaster IT Solutions team member"
          fill
          priority
          sizes="245px"
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-[#351000]/50
            via-transparent
            to-white/[0.04]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-[30px]
            ring-1
            ring-inset
            ring-white/10
          "
        />
      </div>

      {/* ======================================================== */}
      {/* IMAGE 05 */}
      {/* ======================================================== */}

      <div
        className="
          diagonal-card
          diagonal-card-5
          group
          absolute
          left-1/2
          top-1/2

          h-[275px]
          w-[190px]

          overflow-hidden
          rounded-[30px]

          border
          border-orange-300/20

          bg-orange-950

          shadow-[0_30px_90px_rgba(0,0,0,0.55)]

          sm:h-[330px]
          sm:w-[225px]

          lg:h-[360px]
          lg:w-[245px]
        "
      >
        <Image
          src="/images/companypage/company_Main_Hero_05.webp"
          alt="EasyMaster IT Solutions team member"
          fill
          priority
          sizes="245px"
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-[#351000]/50
            via-transparent
            to-white/[0.04]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-[30px]
            ring-1
            ring-inset
            ring-white/10
          "
        />
      </div>

      {/* FLOOR SHADOW */}
      <div
        className="
          pointer-events-none
          absolute
          bottom-[4%]
          left-1/2
          h-[55px]
          w-[70%]
          -translate-x-1/2
          rounded-full
          bg-black/45
          blur-[40px]
        "
      />
    </div>
  </div>
</section>








{/* ================================================================ */}
{/* STATS SECTION                                                     */}
{/* ================================================================ */}

<section className="relative overflow-hidden bg-white px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
  <div className="mx-auto max-w-7xl">

    {/* Section heading */}
    <div className="mx-auto max-w-2xl text-center">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
        EasyMaster at a Glance
      </p>

      <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
        A few numbers
        <span className="block text-orange-500">
          behind our journey.
        </span>
      </h2>

      <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
        More than numbers, these represent the ideas, people, and
        possibilities that continue to shape EasyMaster.
      </p>
    </div>


    {/* 4 CARDS — SINGLE ROW */}
    <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

      {stats.map((stat, index) => (
        <div
  key={stat.title}
  className={`
    group
    relative
    min-h-[300px]
    overflow-hidden
    rounded-[2rem]
    ${stat.color}
    p-7
    text-white
    shadow-[0_18px_45px_-20px_rgba(249,115,22,0.35)]
    transition-all
    duration-500
    hover:-translate-y-1
    hover:shadow-[0_25px_55px_-20px_rgba(249,115,22,0.45)]
    sm:p-8
  `}
>

          {/* Dotted background */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              opacity-[0.16]
              [background-image:radial-gradient(circle,white_1px,transparent_1px)]
              [background-size:10px_10px]
            "
          />

          {/* Soft glow */}
          <div
            className="
              pointer-events-none
              absolute
              -right-16
              -top-16
              h-44
              w-44
              rounded-full
              bg-white/20
              blur-3xl
              transition-transform
              duration-700
              group-hover:scale-125
            "
          />

          {/* Bookmark */}
          <div
            className="
              absolute
              right-6
              top-0
              flex
              h-[68px]
              w-12
              items-center
              justify-center
              bg-white
              pt-1
              text-orange-500
              shadow-sm
              [clip-path:polygon(0_0,100%_0,100%_75%,50%_100%,0_75%)]
            "
          >
            <span className="text-xs font-black tracking-wider">
              0{index + 1}
            </span>
          </div>


          {/* Card content */}
          <div className="relative z-10 flex h-full min-h-[244px] flex-col">

            {/* Heading */}
            <div className="pr-10">
              <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                {stat.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-orange-50">
                {stat.description}
              </p>
            </div>


            {/* Bottom */}
            <div className="mt-auto pt-12">

              <p className="text-5xl font-black leading-none tracking-[-0.05em] sm:text-6xl">
                {stat.value}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-orange-50">
                  {stat.label}
                </p>

                <span
                  className="
                    rounded-full
                    bg-white/20
                    px-4
                    py-2
                    text-[11px]
                    font-bold
                    backdrop-blur-sm
                    transition-all
                    duration-300
                    group-hover:bg-white
                    group-hover:text-orange-500
                  "
                >
                  Explore
                </span>
              </div>

            </div>

          </div>
        </div>
      ))}

    </div>

  </div>
</section>




{/* ================================================================ */}
{/* WHO WE ARE                                                       */}
{/* ================================================================ */}


<section className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32">
  {/* Soft background accents */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />
    <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-amber-100/40 blur-3xl" />
  </div>

  <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
<div className="grid items-start gap-14 lg:grid-cols-[11fr_9fr] lg:gap-14">      
      {/* ========================================================== */}
      {/* LEFT CONTENT                                               */}
      {/* ========================================================== */}

      <div className="lg:sticky lg:top-28">



{/* COMPANY LOGO */}
<div className="mb-10">
  <Image
    src="/images/companypage/EM web nav logo LightT .png"
    alt="EasyMaster IT Solutions"
    width={300}
    height={100}
    className="h-auto w-[260px] object-contain object-left"
    priority
  />
</div>




        {/* WHO WE ARE */}
        <div className="mb-6 flex items-center gap-4">
          <div className="h-1 w-12 rounded-full bg-orange-500" />

          <h3 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            WHO{" "}
            <span className="text-orange-500">
              WE ARE
            </span>
          </h3>
        </div>

        {/* Main Heading */}
        <h2 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          <span className="text-slate-950">
            More than a{" "}
          </span>

          <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 bg-clip-text text-transparent">
            technology company.
          </span>
        </h2>

        {/* Main text */}
        <p className="mt-8 max-w-2xl text-xl font-semibold leading-9 text-slate-800 sm:text-2xl sm:leading-10">
          We turn ideas into digital experiences that are useful, meaningful,
          and built to grow.
        </p>

        {/* Supporting paragraph */}
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-500">
          EasyMaster IT Solutions brings together software development,
          creative design, thoughtful strategy, and business understanding.
          We focus on creating solutions that are not only functional, but also
          valuable to the people and businesses that use them.
        </p>

        {/* Extra paragraph */}
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-500">
          From the first idea to the final digital experience, we approach each
          project with curiosity, practical thinking, and a long-term view of
          growth, improvement, and meaningful results.
        </p>

        {/* Button */}
        <Link
          href="/company/story"
          className="group mt-9 inline-flex items-center gap-3 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500"
        >
          Discover Our Story

          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        {/* Bottom accent */}
        <div className="mt-10 flex max-w-2xl items-center gap-4">
          <div className="h-px flex-1 bg-orange-300" />

          <p className="shrink-0 text-xs font-bold uppercase tracking-widest text-slate-400">
            Technology • Creativity • Growth
          </p>

          <div className="h-px flex-1 bg-orange-300" />
        </div>
      </div>

      {/* ========================================================== */}
      {/* RIGHT CONTENT                                              */}
      {/* ========================================================== */}

      <div>
        {/* Intro paragraph */}
        <p className="text-lg font-semibold leading-8 text-slate-800">
          Our work is guided by a simple approach: understand the real need,
          choose the right technology, create with purpose, and keep improving.
        </p>

        <p className="mt-4 text-sm leading-7 text-slate-500">
          These principles shape the way we think, design, build, and support
          every digital solution we create.
        </p>

        {/* Cards */}
        <div className="mt-8 flex flex-col gap-4">
          
          {/* CARD 01 */}
          <div className="group relative w-full overflow-hidden rounded-3xl border border-orange-100 bg-orange-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:bg-orange-50 hover:shadow-xl hover:shadow-orange-900/5">
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-orange-200/50 blur-2xl transition duration-300 group-hover:bg-orange-300/60" />

            <div className="relative flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/20 transition duration-300 group-hover:scale-105 group-hover:bg-orange-600">
                <Code2 size={22} />
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-950">
                  Technology-led Thinking
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  We choose technology based on the real problem, not simply
                  because it is new or popular.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 02 */}
          <div className="group relative w-full overflow-hidden rounded-3xl border border-orange-100 bg-orange-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:bg-orange-50 hover:shadow-xl hover:shadow-orange-900/5">
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-amber-200/50 blur-2xl transition duration-300 group-hover:bg-amber-300/60" />

            <div className="relative flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/20 transition duration-300 group-hover:scale-105 group-hover:bg-orange-600">
                <Users size={22} />
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-950">
                  Human-centered Experiences
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Every experience is shaped around the people who will actually
                  use, understand, and benefit from it.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 03 */}
          <div className="group relative w-full overflow-hidden rounded-3xl border border-orange-100 bg-orange-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:bg-orange-50 hover:shadow-xl hover:shadow-orange-900/5">
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-orange-200/50 blur-2xl transition duration-300 group-hover:bg-orange-300/60" />

            <div className="relative flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/20 transition duration-300 group-hover:scale-105 group-hover:bg-orange-600">
                <Lightbulb size={22} />
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-950">
                  Creative Problem Solving
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  We explore practical and creative ways to turn challenges into
                  better digital opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 04 */}
          <div className="group relative w-full overflow-hidden rounded-3xl border border-orange-100 bg-orange-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:bg-orange-50 hover:shadow-xl hover:shadow-orange-900/5">
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-amber-200/50 blur-2xl transition duration-300 group-hover:bg-amber-300/60" />

            <div className="relative flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/20 transition duration-300 group-hover:scale-105 group-hover:bg-orange-600">
                <Zap size={22} />
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-950">
                  Continuous Improvement
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  We learn, adapt, refine, and improve so the solutions we build
                  can continue creating value over time.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>

      {/* ================================================================ */}
      {/* DISCOVER EASYMASTER                                               */}
      {/* ================================================================ */}

      <section
        id="discover"
        className="border-y border-slate-200 bg-white py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* DISCOVER HEADER */}
{/* DISCOVER EASYMASTER - INTRO PANEL */}
{/* DISCOVER EASYMASTER - INTRO PANEL */}
<div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-gradient-to-br from-orange-500 via-orange-500 to-amber-400 px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20">

  {/* Background Image - 19% Opacity */}
  <div
    className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.59]"
    style={{
      backgroundImage:
        "url('/images/companypage/Em_company_discover_bg.png')",
    }}
  />

  {/* Soft Overlay */}
  <div className="pointer-events-none absolute inset-0 bg-orange-500/10" />

  {/* Decorative Glow */}
  <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-orange-700/20 blur-3xl" />

  {/* Content */}
  <div className="relative mx-auto max-w-5xl text-center">

    {/* Label */}
    <div className="mb-6 flex items-center justify-center gap-3">
      <div className="h-px w-10 bg-white/50" />

      <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/90">
        Discover EasyMaster
      </p>

      <div className="h-px w-10 bg-white/50" />
    </div>

    {/* Heading */}
    <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
      Five perspectives.
      <span className="mt-2 block text-orange-100">
        One evolving company.
      </span>
    </h2>

    {/* Description */}
    <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-orange-50 sm:text-lg">
      Explore the ideas, people, journey, opportunities, and leadership
      behind EasyMaster IT Solutions.
    </p>

    {/* Navigation Cards */}
<div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 lg:grid lg:grid-cols-5">
      {/* Mission & Vision */}
      <a
        href="#mission-vision"
        className="group flex h-[135px] w-full flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-3 text-center text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-orange-600 hover:shadow-2xl"
      >
        <Target
          size={25}
          strokeWidth={1.8}
          className="mb-3 transition-transform duration-300 group-hover:scale-110"
        />
        <span className="text-sm font-bold leading-tight sm:text-base">
          Mission & Vision
        </span>
      </a>

      {/* Our Story */}
      <a
        href="#our-story"
        className="group flex h-[135px] w-full flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-3 text-center text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-orange-600 hover:shadow-2xl"
      >
        <History
          size={25}
          strokeWidth={1.8}
          className="mb-3 transition-transform duration-300 group-hover:scale-110"
        />
        <span className="text-sm font-bold leading-tight sm:text-base">
          Our Story
        </span>
      </a>

      {/* Our Team */}
      <a
        href="#our-team"
        className="group flex h-[135px] w-full flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-3 text-center text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-orange-600 hover:shadow-2xl"
      >
        <Users
          size={25}
          strokeWidth={1.8}
          className="mb-3 transition-transform duration-300 group-hover:scale-110"
        />
        <span className="text-sm font-bold leading-tight sm:text-base">
          Our Team
        </span>
      </a>

      {/* Careers */}
      <a
        href="#careers"
        className="group flex h-[135px] w-full flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-3 text-center text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-orange-600 hover:shadow-2xl"
      >
        <BriefcaseBusiness
          size={25}
          strokeWidth={1.8}
          className="mb-3 transition-transform duration-300 group-hover:scale-110"
        />
        <span className="text-sm font-bold leading-tight sm:text-base">
          Careers
        </span>
      </a>

      {/* CEO Message */}
      <a
        href="#ceo-message"
        className="group flex h-[135px] w-full flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-3 text-center text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-orange-600 hover:shadow-2xl"
      >
        <MessageSquareQuote
          size={25}
          strokeWidth={1.8}
          className="mb-3 transition-transform duration-300 group-hover:scale-110"
        />
        <span className="text-sm font-bold leading-tight sm:text-base">
          CEO Message
        </span>
      </a>

    </div>
  </div>
</div>

          {/* Our Foundation */}
<div id="mission-vision" className="scroll-mt-24 py-20 lg:py-28">
  <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

    {/* LEFT — Content */}
    <div className="max-w-xl">

      {/* Section Label */}
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-slate-400">
        01 - Purpose & Direction
      </p>

      {/* Main Heading */}
      <h3 className="text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
        <span className="block text-slate-950">
          Our
        </span>
        <span className="block text-orange-500">
          Foundation
        </span>
      </h3>

      {/* Description */}
      <p className="mt-7 max-w-lg text-base leading-8 text-slate-500 sm:text-lg">
        The foundation of EasyMaster is shaped by the purpose, direction,
        values, and principles that guide how we think, create, and grow.
      </p>

      <p className="mt-4 max-w-lg text-base leading-8 text-slate-500">
        From our mission and vision to our goals, strategy, and commitments,
        these core elements define the direction we take and the value we
        aim to create.
      </p>

      {/* CTA */}
      <div className="mt-9">
        <Link
          href="/company/mission-vision"
          className="group inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-slate-950/10 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-xl hover:shadow-orange-500/20"
        >
          Explore Our Foundation

          <ArrowRight
            size={18}
            strokeWidth={2}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>

    </div>


   {/* RIGHT — Image Only */}
<div className="relative flex items-center justify-center lg:-mr-20 lg:justify-end">
  <img
    src="/images/companypage/Purpose_Direction_img.png"
    alt="EasyMaster Purpose and Direction"
    className="h-auto w-[115%] max-w-none object-contain transition-transform duration-500 hover:scale-[1.02]"
  />
</div>

  </div>
</div>


{/* Divider */}

<div className="h-px w-full bg-slate-200" />



          {/* Our Story */}
<div id="our-story" className="scroll-mt-24 py-20 lg:py-28">
  <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

    {/* LEFT — Image Only */}
    <div className="relative flex items-center justify-center lg:justify-start">
      <img
        src="/images/companypage/JourneyProgress.png"
        alt="EasyMaster journey and progress"
        className="h-auto w-[120%] max-w-none -translate-x-22 object-contain transition-transform duration-500 hover:scale-[1.02]"
      />
    </div>

    {/* RIGHT — Content */}
    <div className="max-w-xl lg:pl-4">

      {/* Section Label */}
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-slate-400">
        02 - Where It Started
      </p>

      {/* Main Heading */}
      <h3 className="text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
        <span className="block text-slate-950">
          Our
        </span>

        <span className="block text-orange-500">
          Story
        </span>
      </h3>

      {/* Description */}
      <p className="mt-7 max-w-lg text-base leading-8 text-slate-500 sm:text-lg">
        From creative beginnings to a growing technology-focused team,
        explore the journey, ideas, lessons, and ambition behind
        EasyMaster IT Solutions.
      </p>


<p className="mt-4 max-w-lg text-base leading-8 text-slate-500">
  What started with a passion for creativity and digital solutions
  has continued to evolve through new challenges, meaningful
  experiences, and a constant drive to build better solutions for
  people and businesses.
</p>

      {/* CTA */}
      <div className="mt-9">
        <Link
          href="/company/story"
          className="group inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-slate-950/10 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-xl hover:shadow-orange-500/20"
        >
          Explore Our Story

          <ArrowRight
            size={18}
            strokeWidth={2}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>

    </div>

  </div>
</div>


{/* Divider */}

<div className="h-px w-full bg-slate-200" />


          {/* Our Team */}
<div id="our-team" className="scroll-mt-24 py-20 lg:py-28">
  <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

    {/* LEFT — Content */}
    <div className="max-w-xl">
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-slate-400">
        03 - The People Behind It
      </p>

      <h3 className="text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
        <span className="block text-slate-950">Our</span>
        <span className="block text-orange-500">Team</span>
      </h3>

      <p className="mt-7 max-w-lg text-base leading-8 text-slate-500 sm:text-lg">
        Behind every idea, solution, and achievement at EasyMaster is a
        team of people who bring different skills, perspectives, and
        experiences together.
      </p>

      <p className="mt-4 max-w-lg text-base leading-8 text-slate-500">
        From software engineering and creative design to quality
        assurance and project management, our team works together to
        turn ideas into meaningful digital experiences.
      </p>

      <div className="mt-9">
        <Link
          href="/company/team"
          className="group inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-slate-950/10 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-xl hover:shadow-orange-500/20"
        >
          Explore Our Team

          <ArrowRight
            size={18}
            strokeWidth={2}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>

    {/* RIGHT — Image Only */}
    <div className="relative flex items-center justify-center lg:-mr-16 lg:justify-end">
      <img
        src="/images/companypage/Our_Team.png"
        alt="EasyMaster team"
        className="h-auto w-[105%] max-w-none object-contain transition-transform duration-500 hover:scale-[1.02]"
      />
    </div>

  </div>
</div>


{/* Divider */}

<div className="h-px w-full bg-slate-200" />


{/* Careers */}
<div id="careers" className="scroll-mt-24 py-20 lg:py-28">
  <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

    {/* LEFT — Image Only */}
    <div className="relative flex items-center justify-center lg:justify-start">
      <img
        src="/images/companypage/careers.png"
        alt="EasyMaster careers"
        className="h-auto w-[110%] max-w-none object-contain transition-transform duration-500 hover:scale-[1.02]"
      />
    </div>

    {/* RIGHT — Content */}
    <div className="max-w-xl lg:pl-4">
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-slate-400">
        04 - Build Your Future
      </p>

      <h3 className="text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
        <span className="block text-slate-950">Our</span>
        <span className="block text-orange-500">Careers</span>
      </h3>

      <p className="mt-7 max-w-lg text-base leading-8 text-slate-500 sm:text-lg">
        At EasyMaster, we believe great work begins with curious,
        passionate, and driven people who are ready to learn, create,
        and grow.
      </p>

      <p className="mt-4 max-w-lg text-base leading-8 text-slate-500">
        Whether you are starting your career or looking for your next
        opportunity, discover a collaborative environment where your
        ideas can make an impact and your potential can keep growing.
      </p>

      <div className="mt-9">
        <Link
          href="/company/careers"
          className="group inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-slate-950/10 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-xl hover:shadow-orange-500/20"
        >
          Explore Careers

          <ArrowRight
            size={18}
            strokeWidth={2}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>

  </div>
</div>

{/* Divider */}

<div className="h-px w-full bg-slate-200" />

         {/* Our Leadership */}
<div id="ceo-message" className="scroll-mt-24 py-20 lg:py-28">
  <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

    {/* LEFT — Content */}
    <div className="max-w-xl">
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-slate-400">
        05 - Vision & Leadership
      </p>

      <h3 className="text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
        <span className="block text-slate-950">Our</span>
        <span className="block text-orange-500">Leadership</span>
      </h3>

      <p className="mt-7 max-w-lg text-base leading-8 text-slate-500 sm:text-lg">
        Strong ideas need strong direction. Our leadership provides the
        vision, guidance, and perspective that shape how EasyMaster
        grows, creates, and serves its clients.
      </p>

      <p className="mt-4 max-w-lg text-base leading-8 text-slate-500">
        Discover the people behind our direction and hear their thoughts,
        experiences, and messages on building a technology company driven
        by creativity, purpose, and continuous growth.
      </p>

      <div className="mt-9">
        <Link
          href="/company/leadership"
          className="group inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-slate-950/10 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-xl hover:shadow-orange-500/20"
        >
          Meet Our Leadership

          <ArrowRight
            size={18}
            strokeWidth={2}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>

    {/* RIGHT — Image Only */}
    <div className="relative flex items-center justify-center lg:-mr-16 lg:justify-end">
      <img
        src="/images/companypage/Leadership.png"
        alt="EasyMaster leadership"
        className="h-auto w-[105%] max-w-none object-contain transition-transform duration-500 hover:scale-[1.02]"
      />
    </div>


  </div>
</div>
        </div>
      </section>

     {/* ================================================================ */}
{/* CORE PRINCIPLES                                                   */}
{/* ================================================================ */}
{/* ================================================================ */}
{/* CORE PRINCIPLES                                                   */}
{/* ================================================================ */}

<section className="relative overflow-hidden bg-slate-50 py-24 sm:py-32">
  <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />
  <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

  <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

    {/* Header */}
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
        What Guides Us
      </p>

      <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
        Principles that shape
        <span className="block text-orange-500">
          everything we do.
        </span>
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
        Technology is only part of what we create. The way we think,
        collaborate, solve problems, and continuously improve defines
        the standard we bring to every project.
      </p>
    </div>

    {/* Auto Loop Principles */}
    <div className="relative mt-16 overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((value, index) => {
          const Icon = value.icon;
          const isActive = activePrinciple === index;

          return (
            <div
              key={value.title}
              className={`relative min-h-[280px] overflow-hidden rounded-[1.5rem] p-7 transition-all duration-700 ease-out sm:p-8 ${
                isActive
                  ? "scale-[1.02] bg-orange-500 shadow-xl shadow-orange-500/20"
                  : "bg-slate-50"
              }`}
            >
              {/* Animated background circle */}
              <div
                className={`absolute -right-16 -top-16 h-44 w-44 rounded-full transition-all duration-1000 ${
                  isActive
                    ? "scale-150 bg-white/10"
                    : "scale-100 bg-orange-500/5"
                }`}
              />

              {/* Number */}
              <div className="relative flex items-center justify-between">
                <span
                  className={`text-xs font-bold tracking-[0.2em] transition-colors duration-500 ${
                    isActive
                      ? "text-orange-100"
                      : "text-slate-300"
                  }`}
                >
                  0{index + 1}
                </span>

                <span
                  className={`text-[10px] font-semibold uppercase tracking-widest transition-colors duration-500 ${
                    isActive
                      ? "text-orange-100"
                      : "text-slate-400"
                  }`}
                >
                  Principle
                </span>
              </div>

              {/* Icon */}
              <div
                className={`relative mt-10 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-700 ${
                  isActive
                    ? "bg-white text-orange-500 shadow-lg"
                    : "border border-slate-200 bg-white text-slate-900"
                }`}
              >
                <Icon size={23} strokeWidth={1.8} />
              </div>

              {/* Content */}
              <div className="relative mt-7">
                <h3
                  className={`text-xl font-bold transition-colors duration-500 ${
                    isActive
                      ? "text-white"
                      : "text-slate-950"
                  }`}
                >
                  {value.title}
                </h3>

                <p
                  className={`mt-3 text-sm leading-6 transition-colors duration-500 ${
                    isActive
                      ? "text-orange-50"
                      : "text-slate-500"
                  }`}
                >
                  {value.description}
                </p>
              </div>

              {/* Bottom animated line */}
              <div
                className={`absolute bottom-0 left-0 h-1 rounded-full bg-white transition-all duration-[3500ms] ${
                  isActive ? "w-full" : "w-0"
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>

    {/* Loop indicator */}
    <div className="mt-8 flex justify-center gap-2">
      {values.map((_, index) => (
        <span
          key={index}
          className={`h-1.5 rounded-full transition-all duration-500 ${
            activePrinciple === index
              ? "w-8 bg-orange-500"
              : "w-1.5 bg-slate-300"
          }`}
        />
      ))}
    </div>

  </div>
</section>
      {/* ================================================================ */}
      {/* FINAL CTA                                                        */}
      {/* ================================================================ */}

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-8 py-16 text-white sm:px-12 lg:px-16 lg:py-20">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative grid items-end gap-12 lg:grid-cols-2">
              <div className="max-w-3xl">
                <div className="mb-6 flex items-center gap-2">
                  <Building2 size={16} className="text-blue-400" />

                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    EasyMaster IT Solutions
                  </p>
                </div>

                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  We&apos;re building
                  <span className="block text-slate-500">
                    what comes next.
                  </span>
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400">
                  Have an idea, project, challenge, or opportunity? Let&apos;s
                  explore what technology and thoughtful design can make
                  possible.
                </p>
              </div>

              <div className="lg:flex lg:justify-end">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-50"
                >
                  Start a conversation

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

type AboutFeatureProps = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  reverse?: boolean;
  visual: React.ReactNode;
};

function AboutFeature({
  number,
  eyebrow,
  title,
  description,
  href,
  icon: Icon,
  reverse = false,
  visual,
}: AboutFeatureProps) {
  return (
    <div className="border-t border-slate-200 py-16 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div className={reverse ? "lg:order-2" : ""}>
          <div className="mb-7 flex items-center gap-4">
            <span className="text-xs font-bold tracking-widest text-slate-300">
              {number}
            </span>

            <div className="h-px w-8 bg-slate-200" />

            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              {eyebrow}
            </span>
          </div>

          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Icon size={22} />
          </div>

          <h3 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {title}
          </h3>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500">
            {description}
          </p>

          <Link
            href={href}
            className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-slate-950"
          >
            Explore {title}

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 transition-all duration-300 group-hover:border-slate-950 group-hover:bg-slate-950 group-hover:text-white">
              <ChevronRight size={14} />
            </span>
          </Link>
        </div>

        <div className={reverse ? "lg:order-1" : ""}>{visual}</div>
      </div>
    </div>
  );
}