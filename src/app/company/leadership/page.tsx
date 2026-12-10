import Image from "next/image";
import Link from "next/link";
import {
  Plus_Jakarta_Sans,
  Dancing_Script,
} from "next/font/google";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Compass,
  Handshake,
  Quote,
  Settings,
  ShieldCheck,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";

import {
  FaLinkedinIn as Linkedin,
  FaFacebookF as Facebook,
  FaInstagram as Instagram,
} from "react-icons/fa6";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const signatureFont = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* ============================================================ */
/* EDIT LEADERSHIP DETAILS HERE                                 */
/* ============================================================ */
// Draft preview only. Set to false before publishing.
// Set approved: true only after confirming the appointment, name,
// photo permission, social profile URLs and the person's approval of their message.
// Only add social profiles that the person has agreed to publish.
// Files in /public are served from / (do not include "public" in image URLs).
const PREVIEW_DRAFTS = true;

const leaders = [
  {
    id: "founder-ceo", number: "01", shortRole: "Founder & CEO",
    role: "Founder & Chief Executive Officer", name: "Mr. Thilanka Kuruwitage",
    photo: "/images/companypage/leadership/FounderAndCEO.jpg",
    photoPosition: "50% 20%", // Adjust to suit the actual portrait.
    social: {
      linkedin: "https://www.linkedin.com/in/thilanka-kuruwitage",
      facebook: "https://www.linkedin.com/in/thilanka-kuruwitage",
      instagram: "https://www.linkedin.com/in/thilanka-kuruwitage",
      x: "https://www.linkedin.com/in/thilanka-kuruwitage",
    },  
    approved: true, future: false, group: "founding",
    focus: "Strategy & Business Leadership", icon: Compass,
    color: "from-[#7c2d12] via-[#9a3412] to-[#c2410c]",
    title: "From a Small Beginning to a Bigger Vision.",
    message: [
      "EasyMaster began in 2022 with a simple creative opportunity. What started as a graphic design project gradually opened the door to new experiences, challenges, and possibilities. That journey has taught us the value of persistence and the importance of being willing to learn.",
      "As we look ahead, my ambition is to build a technology company that creates meaningful solutions, earns trust through its work, and grows with a clear sense of purpose. I believe every step forward should reflect the values and determination that brought us here.",
    ],
  },
  {
    id: "co-founder", number: "02", shortRole: "Co-Founder",
    role: "Co-Founder", name: "Mr. Manujaya Gammachchige",
    photo: "/images/companypage/leadership/CoFounder.jpg",
    photoPosition: "50% 20%", // Adjust to suit the actual portrait.
    social: {
      linkedin: "https://www.linkedin.com/in/manujaya-wimukthi-8451b3420/",
      facebook: "https://www.linkedin.com/in/manujaya-wimukthi-8451b3420/",
      instagram: "https://www.linkedin.com/in/manujaya-wimukthi-8451b3420/",
      x: "https://www.linkedin.com/in/manujaya-wimukthi-8451b3420/",
    },
    approved: true, future: false, group: "founding",
    focus: "Founding Journey", icon: Handshake,
    color: "from-[#9a3412] via-[#c2410c] to-[#ea580c]",
    title: "Remembering Our Roots. Embracing Our Future.",
    message: [
      "Looking back at the beginning of EasyMaster reminds me how a small opportunity can lead to something much bigger. Our early creative journey was shaped by curiosity, shared ideas, and a willingness to try something new, even when the path ahead was uncertain.",
      "I hope EasyMaster continues to carry that spirit into its next chapter. As the company evolves, I believe its beginnings will remain a meaningful reminder of what can grow from creativity, determination, and a shared belief in possibility.",
    ],
  },
  {
    id: "cfo-secretary", number: "03", shortRole: "CFO & Company Secretary",
    role: "Chief Financial Officer & Company Secretary", name: "Ms. Dewindi Wickramasinghe",
    photo: "/images/companypage/leadership/EMSecAndCFO.jpg",
    photoPosition: "50% 20%", // Adjust to suit the actual portrait.
    social: {
      linkedin: "https://www.linkedin.com/in/dewindi-wickramasinghe/",
      facebook: "https://www.linkedin.com/in/dewindi-wickramasinghe/",
      instagram: "https://www.linkedin.com/in/dewindi-wickramasinghe/",
      x: "https://www.linkedin.com/in/dewindi-wickramasinghe/",
    },
    approved: true, future: false, group: "executive",
    focus: "Finance & Corporate Governance", icon: Wallet,
    color: "from-[#c2410c] via-[#ea580c] to-[#f97316]",
    title: "Building Trust Through Responsibility.",
    message: [
      "A strong business needs more than ambition. It needs thoughtful financial planning, accurate records, responsible decisions, and a commitment to good corporate governance.",
      "My aim is to support EasyMaster's growth through careful financial management and transparent corporate practices. By building sound foundations today, we can approach future opportunities with greater clarity and responsibility.",
    ],
  },
  {
    id: "coo", number: "04", shortRole: "COO",
    role: "Chief Operating Officer", name: "Ms. Vimeshie Balangodage",
    photo: "/images/companypage/leadership/EMCOO.jpg",
    photoPosition: "50% 20%", // Adjust to suit the actual portrait.
    social: {
      linkedin: "",
      facebook: "",
      instagram: "",
      x: "",
    },
    approved: true, future: false, group: "executive",
    focus: "Operations & Service Delivery", icon: Settings,
    color: "from-[#ea580c] via-[#f97316] to-[#fb923c]",
    title: "Turning Vision Into Action.",
    message: [
      "A vision becomes meaningful when it is translated into consistent action. Clear communication, organized workflows, and a shared understanding of our responsibilities can make every project a better experience.",
      "My focus is on supporting collaboration, improving the way we work, and helping our team deliver thoughtful solutions. I believe progress is built through the small, consistent efforts we make together every day.",
    ],
  },
  {
    id: "cto", number: "05", shortRole: "CTO",
    role: "Chief Technology Officer", name: "Mr. Prabodha Lakshan",
    photo: "/images/companypage/leadership/EMCTO.jpg",
    photoPosition: "50% 20%", // Adjust to suit the actual portrait.
    social: {
      linkedin: "https://www.linkedin.com/in/prabodha-lakshan-98b960398/",
      facebook: "https://www.linkedin.com/in/prabodha-lakshan-98b960398/",
      instagram: "https://www.linkedin.com/in/prabodha-lakshan-98b960398/",
      x: "https://www.linkedin.com/in/prabodha-lakshan-98b960398/",
    },
    approved: true, future: false, group: "executive",
    focus: "Technology & Innovation", icon: Code2,
    color: "from-[#c2410c] via-[#f97316] to-[#f59e0b]",
    title: "Creating Possibilities Through Technology.",
    message: [
      "Technology is most valuable when it solves meaningful problems. A thoughtful approach to development brings creativity, reliability, and practical thinking together to create solutions that serve real needs.",
      "My focus at EasyMaster is on continuous learning, responsible development, and building dependable digital experiences. As technology evolves, so should our ability to turn ideas into useful solutions.",
    ],
  },
];

type Leader = (typeof leaders)[number];
const visibleLeaders = leaders.filter((person) => PREVIEW_DRAFTS || (person.approved && !person.future));
const founders = visibleLeaders.filter((person) => person.group === "founding");
const executives = visibleLeaders.filter((person) => person.group === "executive");
const gradientText = "bg-gradient-to-r from-[#c2410c] via-[#ea580c] to-[#d97706] bg-clip-text text-transparent";
const sectionContainer = "relative mx-auto w-full max-w-7xl";
const sectionSpacing = "px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20";
const sectionHeading = "text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[56px]";

function SectionLabel({ children }: { children: string }) {
  return <div className="mb-4 flex items-center gap-3"><span className="h-px w-8 bg-orange-500" /><p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-700">{children}</p></div>;
}

function Accent() {
  return <div aria-hidden="true" className="mt-4 flex items-center gap-1.5"><span className="h-[3px] w-12 rounded-full bg-orange-600" /><span className="h-[3px] w-3 rounded-full bg-orange-400" /><span className="h-[3px] w-1.5 rounded-full bg-amber-400" /></div>;
}

// Portrait helper only; all page sections are in the return below.
function Portrait({ person, sizes }: { person: Leader; sizes: string }) {
  return (
    <div className={`em-lead-portrait relative isolate h-full w-full overflow-hidden bg-gradient-to-br ${person.color}`}>
      <div aria-hidden="true" className="em-lead-dots absolute inset-0 opacity-[0.14]" />
      <div aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[32px] border-white/10" />
      <span aria-hidden="true" className="absolute left-4 top-2 text-7xl font-extrabold tracking-tighter text-white/[0.15]">{person.number}</span>
      {person.photo ? (
        <Image src={person.photo} alt={person.name} fill sizes={sizes} className="em-lead-photo object-cover" style={{ objectPosition: person.photoPosition }} />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/[0.85]">
          <UserRound aria-hidden="true" className="h-[36%] w-[36%] max-w-24" strokeWidth={1.1} />
          <span className="px-2 text-center text-[10px] font-semibold uppercase tracking-widest">{person.future ? "Future appointment" : "Portrait placeholder"}</span>
        </div>
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#431407]/45 via-transparent to-transparent" />
    </div>
  );
}

function DraftLabel({ person }: { person: Leader }) {
  return PREVIEW_DRAFTS && !person.approved ? <span className="inline-block rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-800">{person.future ? "Future role · sample message" : "Draft message"}</span> : null;
}

/* ============================================================ */
/* SOCIAL PROFILES — fill in each person's approved URLs above  */
/* ============================================================ */
const socialPlatforms = [
  { key: "linkedin", label: "LinkedIn", mark: "in" },
  { key: "facebook", label: "Facebook", mark: "f" },
  { key: "instagram", label: "Instagram", mark: "ig" },
  { key: "x", label: "X", mark: "X" },
] as const;

function validProfileUrl(value: string): string | null {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function SocialLinks({ person }: { person: Leader }) {
  const profiles = socialPlatforms.map((platform) => ({
    ...platform,
    href: validProfileUrl(person.social[platform.key]),
  }));
  const visible = profiles.filter((platform) => platform.href || PREVIEW_DRAFTS);
  if (visible.length === 0) return null;

  return (
    <div className="mt-5">
      <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-orange-800">
        Connect With {person.name.replace(/^(Mr\.|Ms\.)\s+/, "").split(" ")[0]}
      </p>
      <div className="flex flex-wrap gap-2" aria-label={`Social profiles for ${person.name}`}>
        {visible.map((platform) => {
          const mark = (
            <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[11px] font-extrabold text-orange-800 transition-colors group-hover/social:bg-white group-hover/social:text-orange-800">
              {platform.mark}
            </span>
          );
          return platform.href ? (
            <a
              key={platform.key}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${person.name} on ${platform.label} (opens in a new tab)`}
              className="em-lead-social group/social inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white py-1.5 pl-1.5 pr-3 text-xs font-bold text-orange-900 transition-all duration-300 hover:border-orange-700 hover:bg-orange-700 hover:text-white motion-safe:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
            >
              {mark}
              {platform.label}
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ) : (
            <span
              key={platform.key}
              title="Profile URL not added yet"
              className="inline-flex cursor-default items-center gap-2 rounded-full border border-dashed border-orange-200 bg-orange-50/60 py-1.5 pl-1.5 pr-3 text-xs font-semibold text-orange-800/75"
            >
              {mark}
              {platform.label}
              <span className="sr-only"> (link not added)</span>
            </span>
          );
        })}
      </div>
      {PREVIEW_DRAFTS && profiles.some((platform) => !platform.href) && (
        <p className="mt-2 text-[10px] leading-5 text-slate-500">Preview only — add the approved profile URLs to enable the links.</p>
      )}
    </div>
  );
}

export default function OurLeadershipPage() {
  return (
    <main id="em-leadership" className={`${plusJakarta.className} overflow-hidden bg-white text-slate-950`}>
      {PREVIEW_DRAFTS && <div className="border-b border-orange-200 bg-orange-50 px-6 py-2.5 text-center text-xs font-semibold leading-5 text-orange-900">Development preview — confirm appointments, photo permissions, social links and leadership messages before publication.</div>}

      {/* 01 — HERO */}
      <section id="leadership-hero" className="em-lead-hero relative isolate overflow-hidden bg-[#321005] px-6 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="em-lead-hero-gradient absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#160703]/75 via-[#321005]/40 to-[#431407]/20" />
          <div className="em-lead-dots absolute inset-0 opacity-[0.09]" />
          <div className="absolute -right-28 -top-48 h-[550px] w-[550px] rounded-full border-[60px] border-white/[0.07]" />
          <div className="absolute -bottom-64 left-[20%] h-[500px] w-[500px] rounded-full border-[50px] border-white/[0.06]" />
        </div>
        <div className={`${sectionContainer} grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16`}>
          <div className="em-lead-enter">
            <p className="flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.23em] text-orange-200"><span className="h-px w-8 bg-orange-300" /> Our Leadership</p>
            <h1 className="mt-6 text-[clamp(2.6rem,4.7vw,4.5rem)] font-extrabold leading-[1.06] tracking-[-0.05em]">Leading With Purpose.<span className="block bg-gradient-to-r from-[#fdba74] to-[#fde68a] bg-clip-text pb-2 text-transparent">Building With Vision.</span></h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-orange-50">Meet the people, perspectives, and responsibilities that help shape the direction of EasyMaster IT Solutions.</p>
            <a href="#leadership-intro" className="group mt-8 inline-flex items-center gap-4 rounded-full bg-white py-2.5 pl-6 pr-2.5 text-sm font-extrabold text-orange-900 transition-colors hover:bg-orange-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore Our Leadership <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-800 transition-colors group-hover:bg-orange-700 group-hover:text-white"><ArrowDown size={18} /></span></a>
          </div>
          {visibleLeaders.length > 0 && <div className="em-lead-enter em-lead-hero-people relative grid grid-cols-2 gap-3 sm:gap-4">
            {visibleLeaders.map((person, index) => (
              <a key={person.id} href={`#${person.id}`} className={`em-lead-hero-tile group relative isolate min-w-0 overflow-hidden rounded-2xl border border-white/25 bg-white/10 transition-colors hover:border-orange-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${index === 0 ? "col-span-2 grid grid-cols-[1fr_1.1fr] items-stretch" : "flex flex-col sm:grid sm:grid-cols-[0.65fr_1fr] sm:items-stretch"}`}>
                <div className={index === 0 ? "relative min-h-[185px] sm:min-h-[195px]" : "relative aspect-[4/3] sm:aspect-auto sm:min-h-[135px]"}><Portrait person={person} sizes="(max-width: 640px) 45vw, 260px" /></div>
                <div className="relative flex min-w-0 flex-col justify-center gap-1 p-3 sm:p-4">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-orange-200">{person.number} · {person.future ? "Future role" : person.group === "founding" ? "Founding leadership" : "Executive leadership"}</p>
                  <h2 className="break-words text-sm font-extrabold leading-snug sm:text-base">{person.name}</h2>
                  <p className="text-[10px] font-semibold leading-4 text-orange-100">{person.shortRole}</p>
                  <span className="mt-1 flex items-center gap-2 text-[10px] font-semibold text-orange-100">{person.future ? "Preview" : "Read message"}<ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                </div>
              </a>
            ))}
          </div>}
        </div>
      </section>



{/* ============================================================ */}
{/* 02 — OUR LEADERSHIP PHILOSOPHY                                */}
{/* ============================================================ */}

<section
  id="leadership-intro"
  className={`${sectionSpacing} relative isolate scroll-mt-24 overflow-hidden bg-white`}
>
  <div
    className={`${sectionContainer} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}
  >

    {/* ======================================================== */}
    {/* LEFT — TITLE & LEADERSHIP IMAGE                          */}
    {/* ======================================================== */}

    <div className="relative">

      {/* SECTION TITLE */}
      <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
        Our Leadership Philosophy
      </p>

      {/* MAIN HEADING */}
      <h2 className={`${sectionHeading} mt-5`}>
        Leadership Is More
        <span className="block pb-2 text-orange-500">
          Than a Position.
        </span>
      </h2>

      {/* ACCENT LINE */}
      <div className="mt-5 flex items-center gap-3">
        <div className="h-[3px] w-14 rounded-full bg-orange-500" />
        <div className="h-px w-24 bg-orange-200" />
      </div>

      {/* LEADERSHIP IMAGE */}
      <div className="group relative mt-8">

        <div className="relative h-[280px] w-full sm:h-[360px] lg:h-[400px] xl:h-[440px]">

          <Image
            src="/images/companypage/leadership/LeadershipIntro.jpg"
            alt="EasyMaster leadership philosophy"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none"
          />

        </div>

      </div>

      

    </div>

    {/* ======================================================== */}
    {/* RIGHT — LEADERSHIP CONTENT                               */}
    {/* ======================================================== */}

    <div className="relative">

      {/* CONTENT LABEL */}
      <div className="mb-6 flex items-center gap-3">

        <span className="h-2 w-2 rounded-full bg-orange-500" />

        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-orange-500">
          The Way We Lead
        </p>

        <div className="h-px flex-1 bg-gradient-to-r from-orange-200 to-transparent" />

      </div>

      {/* DESCRIPTION */}
      <div className="space-y-5">

        <p className="text-base leading-8 text-slate-600">
          Leadership is about direction, responsibility, and the
          ability to turn shared ideas into meaningful action. At
          EasyMaster, our aim is to bring different perspectives
          together while building a company with a clear purpose.
        </p>

        <p className="text-base leading-8 text-slate-600">
          We believe effective leadership begins with listening,
          understanding, and making thoughtful decisions. It means
          creating an environment where ideas are valued,
          responsibilities are shared, and everyone has the
          opportunity to contribute towards collective progress.
        </p>

        <p className="text-base leading-8 text-slate-600">
          Our approach is built around a shared sense of direction,
          mutual trust, and the willingness to learn together.
          Leadership is not simply about guiding others, but about
          creating the conditions for meaningful work and
          sustainable growth.
        </p>

      </div>

      {/* ====================================================== */}
      {/* LEADERSHIP CONCEPT CARDS                               */}
      {/* ====================================================== */}

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">

        {[
          {
            number: "01",
            title: "Direction",
            description: "Moving with a clear purpose.",
            icon: Compass,
            gradient:
              "from-[#ea580c] via-[#f97316] to-[#fb923c]",
          },
          {
            number: "02",
            title: "Responsibility",
            description: "Leading with accountability.",
            icon: ShieldCheck,
            gradient:
              "from-[#f97316] via-[#fb923c] to-[#f59e0b]",
          },
          {
            number: "03",
            title: "Collaboration",
            description: "Growing through shared ideas.",
            icon: Users,
            gradient:
              "from-[#fb923c] via-[#f59e0b] to-[#fbbf24]",
          },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.number}
              className={`
                leadership-philosophy-card
                group
                relative
                isolate
                min-h-[185px]
                overflow-hidden
                rounded-2xl
                bg-gradient-to-br
                ${item.gradient}
                p-4
                text-white
                shadow-[0_12px_30px_-18px_rgba(249,115,22,0.45)]
                transition-all
                duration-500
                ease-out

                hover:-translate-y-2
                hover:shadow-[0_22px_40px_-15px_rgba(249,115,22,0.5)]
                motion-reduce:transform-none
              `}
            >

              {/* ANIMATED BACKGROUND */}
              <div
                className="leadership-philosophy-ring pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full border-[18px] border-white/15"
                style={{
                  animationDelay: `${index * -2}s`,
                }}
              />

              <div
                className="leadership-philosophy-ring pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full border-[18px] border-white/10"
                style={{
                  animationDelay: `${index * -3}s`,
                  animationDirection: "reverse",
                }}
              />

              {/* ANIMATED SHINE */}
              <div className="pointer-events-none absolute inset-y-0 -left-[100%] w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-1000 group-hover:left-[150%]" />

              {/* DECORATIVE NUMBER */}
              <span className="pointer-events-none absolute -bottom-4 right-1 select-none text-[78px] font-extrabold leading-none tracking-[-0.08em] text-white/10 transition-all duration-500 group-hover:-translate-y-2 group-hover:text-white/20">
                {item.number}
              </span>

              {/* CARD CONTENT */}
              <div className="relative z-10">

                {/* ICON AND NUMBER */}
                <div className="flex items-center justify-between gap-2">

                  <div
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-white/30
                      bg-white/20
                      text-white
                      backdrop-blur-sm
                      transition-all
                      duration-500

                      group-hover:rotate-6
                      group-hover:scale-110
                      group-hover:bg-white
                      group-hover:text-orange-500
                    "
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <span className="text-xl font-extrabold tracking-tight text-white/50 transition-colors duration-300 group-hover:text-white">
                    {item.number}
                  </span>

                </div>

                {/* CARD TITLE */}
                <h3 className="mt-5 text-sm font-extrabold tracking-[-0.025em] text-white xl:text-base">
                  {item.title}
                </h3>

                {/* CARD DESCRIPTION */}
                <p className="mt-2 text-xs font-medium leading-5 text-white/90">
                  {item.description}
                </p>

                {/* ANIMATED ACCENT */}
                <div className="mt-5 h-[3px] w-7 rounded-full bg-white/70 transition-all duration-500 group-hover:w-14 group-hover:bg-white" />

              </div>

              {/* HOVER BOTTOM LINE */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 rounded-full bg-white/80 transition-all duration-500 group-hover:w-full" />

            </div>
          );
        })}

      </div>

      

    </div>

  </div>

  {/* ========================================================== */}
  {/* SECTION ANIMATIONS                                         */}
  {/* ========================================================== */}

  <style>{`
    @keyframes leadershipPhilosophyFloat {
      0% {
        transform: translate(0, 0) rotate(0deg) scale(1);
      }

      50% {
        transform: translate(-12px, 15px) rotate(90deg) scale(1.12);
      }

      100% {
        transform: translate(0, 0) rotate(180deg) scale(1);
      }
    }

    .leadership-philosophy-ring {
      animation: leadershipPhilosophyFloat 9s ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      .leadership-philosophy-ring {
        animation: none;
      }

      .leadership-philosophy-card,
      .leadership-philosophy-card * {
        transition: none !important;
        transform: none !important;
      }
    }
  `}</style>

</section>

      {/* 03 — FOUNDING LEADERSHIP */}

{/* ============================================================ */}
{/* 03 — FOUNDING LEADERSHIP                                     */}
{/* ============================================================ */}

{founders.length > 0 && (
  <section
    id="founding-leadership"
    className={`${sectionSpacing} relative isolate scroll-mt-24 overflow-hidden bg-[#fffaf5]`}
  >

    {/* ======================================================== */}
    {/* BACKGROUND DECORATIONS                                   */}
    {/* ======================================================== */}

    <div className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-orange-200/30 blur-[130px]" />

    <div className="pointer-events-none absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-amber-200/30 blur-[130px]" />

    <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full border-[35px] border-orange-200/20" />

    <div className={`${sectionContainer} relative`}>

      {/* ====================================================== */}
      {/* TOP SECTION LABEL                                      */}
      {/* ====================================================== */}

      <div className="mb-7 flex items-center gap-4">

        <div className="h-[3px] w-10 shrink-0 rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400" />

        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-orange-500">
          The Beginning of EasyMaster
        </p>

        <div className="h-px flex-1 bg-gradient-to-r from-orange-200 to-transparent" />

      </div>

      {/* ====================================================== */}
      {/* SECTION HEADING                                        */}
      {/* ====================================================== */}

      <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

        {/* LEFT — TITLE */}

        <div>

          <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
            Founding Leadership
          </p>

          <h2 className={`${sectionHeading} mt-5`}>
            Where Our{" "}
            <span className="text-orange-500">
              Vision Began.
            </span>
          </h2>

          {/* ACCENT LINE */}

          <div className="mt-5 flex items-center gap-3">

            <div className="h-[3px] w-14 rounded-full bg-orange-500" />

            <div className="h-px w-24 bg-orange-200" />

          </div>

        </div>

        {/* RIGHT — INTRODUCTION */}

        <div className="border-l-[3px] border-orange-400 py-2 pl-6">

          <p className="text-base leading-8 text-slate-600">
            Every company begins with an idea and the determination
            to turn that idea into something meaningful. Our founding
            leadership represents the perspectives, responsibilities,
            and shared direction behind the beginning of EasyMaster.
          </p>

        </div>

      </div>

      {/* ====================================================== */}
      {/* FOUNDERS GRID                                          */}
      {/* ====================================================== */}

      <div
        className={`mx-auto mt-12 grid gap-6 xl:gap-8 ${
          founders.length === 1
            ? "max-w-2xl grid-cols-1"
            : "grid-cols-1 lg:grid-cols-2"
        }`}
      >

        {founders.map((person, index) => (

          <a
            key={person.id}
            href={`#${person.id}`}
            className="
              em-lead-profile
              em-founding-card
              group
              relative
              grid
              min-w-0
              grid-cols-[minmax(100px,0.8fr)_1.2fr]
              overflow-hidden
              rounded-[1.5rem]
              border
              border-orange-200/80
              bg-white
              shadow-[0_16px_45px_-30px_rgba(249,115,22,0.3)]
              transition-all
              duration-500
              ease-out

              sm:grid-cols-[0.85fr_1.15fr]

              hover:-translate-y-1.5
              hover:border-orange-400
              hover:shadow-[0_28px_65px_-30px_rgba(249,115,22,0.45)]

              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-orange-500

              motion-reduce:transform-none
            "
          >

            {/* ============================================== */}
            {/* LEFT — FOUNDER PORTRAIT                        */}
            {/* ============================================== */}

            <div
              className={`
                relative
                isolate
                min-h-[270px]
                overflow-hidden
                bg-gradient-to-br

                sm:min-h-[290px]

                ${
                  index % 2 === 0
                    ? "from-[#ea580c] via-[#f97316] to-[#fb923c]"
                    : "from-[#f97316] via-[#fb923c] to-[#f59e0b]"
                }
              `}
            >

              {/* BACKGROUND GLOW */}

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.25),transparent_65%)]" />

              {/* ANIMATED BACKGROUND RING 01 */}

              <div
                className="
                  em-founding-ring
                  pointer-events-none
                  absolute
                  -left-16
                  -top-16
                  h-52
                  w-52
                  rounded-full
                  border-[25px]
                  border-white/15
                "
                style={{
                  animationDelay: `${index * -3}s`,
                }}
              />

              {/* ANIMATED BACKGROUND RING 02 */}

              <div
                className="
                  em-founding-ring
                  pointer-events-none
                  absolute
                  -bottom-20
                  -right-20
                  h-64
                  w-64
                  rounded-full
                  border-[30px]
                  border-white/15
                "
                style={{
                  animationDelay: `${index * -2}s`,
                  animationDirection: "reverse",
                }}
              />

              {/* CENTER DECORATIVE CIRCLE */}

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 sm:h-[230px] sm:w-[230px]" />

              {/* DECORATIVE GRID */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  opacity-[0.06]
                  [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
                  [background-size:30px_30px]
                "
              />

              {/* LARGE BACKGROUND NUMBER */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  -bottom-5
                  -right-1
                  select-none
                  text-[140px]
                  font-extrabold
                  leading-none
                  tracking-[-0.09em]
                  text-white/15
                  transition-all
                  duration-700

                  group-hover:-translate-y-3
                  group-hover:text-white/25
                "
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* FOUNDER PORTRAIT */}

              <div
                className="
                  absolute
                  inset-0
                  z-10
                  transition-transform
                  duration-700
                  ease-out

                  group-hover:scale-[1.035]
                  motion-reduce:transform-none
                "
              >

                <Portrait
                  person={person}
                  sizes="(max-width: 640px) 40vw, (max-width: 1024px) 45vw, 300px"
                />

              </div>

              {/* ============================================ */}
              {/* SMALL PROFILE NUMBER CARD                    */}
              {/* ============================================ */}

              <div className="absolute left-3 top-3 z-20 sm:left-4 sm:top-4">

                <div
                  className="
                    relative
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-xl
                    border
                    border-white/40
                    bg-white/20
                    shadow-[0_8px_20px_rgba(154,52,18,0.15)]
                    backdrop-blur-xl
                    transition-all
                    duration-500

                    sm:h-11
                    sm:w-11

                    group-hover:border-white/80
                    group-hover:bg-white
                    group-hover:shadow-lg
                  "
                >

                  {/* NUMBER */}

                  <span
                    className="
                      relative
                      text-sm
                      font-extrabold
                      tracking-[-0.04em]
                      text-white
                      transition-colors
                      duration-500

                      sm:text-base

                      group-hover:text-orange-500
                    "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* NUMBER CARD SHINE */}

                  <div className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-all duration-700 group-hover:left-[150%]" />

                </div>

              </div>

              {/* IMAGE BOTTOM ACCENT */}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-orange-950/15 to-transparent" />

              {/* IMAGE SIDE HIGHLIGHT */}

              <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-px bg-white/30" />

            </div>

            {/* ============================================== */}
            {/* RIGHT — FOUNDER CONTENT & MESSAGE FOOTER       */}
            {/* ============================================== */}

            <div className="relative flex min-w-0 flex-col bg-white">

              {/* ============================================ */}
              {/* TOP — FOUNDER INFORMATION                    */}
              {/* ============================================ */}

              <div className="relative flex flex-1 flex-col justify-center overflow-hidden p-4 sm:p-6 xl:p-7">

                {/* DECORATIVE BACKGROUND NUMBER */}

                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    -right-2
                    -top-5
                    select-none
                    text-[115px]
                    font-extrabold
                    leading-none
                    tracking-[-0.08em]
                    text-orange-500/[0.045]
                    transition-all
                    duration-500

                    group-hover:text-orange-500/[0.09]
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* TOP ACCENT */}

                <div className="relative mb-4 flex items-center gap-2">

                  <div className="h-[2px] w-6 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-10" />

                  <span className="h-1.5 w-1.5 rounded-full bg-orange-300" />

                  <div className="h-px flex-1 bg-gradient-to-r from-orange-100 to-transparent" />

                </div>

                {/* FOUNDER ROLE — PLAIN TEXT */}

                <p
                  className="
                    relative
                    break-words
                    text-[10px]
                    font-extrabold
                    uppercase
                    leading-5
                    tracking-[0.13em]
                    text-orange-500

                    sm:text-[11px]
                  "
                >
                  {person.shortRole}
                </p>

                {/* ========================================== */}
                {/* FOUNDER NAME — SINGLE SHINE ANIMATION      */}
                {/* ========================================== */}

                <h3
                  className="
                    em-founding-name
                    relative
                    mt-2
                    break-words
                    text-xl
                    font-extrabold
                    leading-[1.15]
                    tracking-[-0.045em]
                    text-slate-950

                    sm:text-2xl
                    xl:text-[30px]
                  "
                >
                  {person.name}
                </h3>

                {/* ANIMATED ACCENT LINE */}

                <div
                  className="
                    relative
                    mt-4
                    h-[3px]
                    w-10
                    rounded-full
                    bg-gradient-to-r
                    from-orange-500
                    via-orange-400
                    to-amber-400
                    transition-all
                    duration-500

                    group-hover:w-20
                  "
                />

                {/* FOUNDER DESCRIPTION */}

                <p className="relative mt-4 text-xs leading-6 text-slate-600 sm:text-sm sm:leading-7">
                  {person.focus}
                </p>

              </div>

              {/* ============================================ */}
              {/* BOTTOM — ANIMATED MESSAGE FOOTER             */}
              {/* ============================================ */}

              <div
                className="
                  em-founding-message-footer
                  relative
                  isolate
                  mt-auto
                  overflow-hidden
                  px-4
                  py-4
                  text-white

                  sm:px-6
                  sm:py-5

                  xl:px-7
                "
                style={{
                  backgroundImage:
                    "linear-gradient(120deg, #9a3412, #ea580c, #f97316, #fb923c, #f59e0b, #9a3412)",
                  backgroundSize: "500% 500%",
                  animationDelay: `${index * -4}s`,
                }}
              >

                {/* ANIMATED FOOTER CIRCLE 01 */}

                <div
                  className="
                    em-founding-footer-ring
                    pointer-events-none
                    absolute
                    -right-12
                    -top-20
                    h-44
                    w-44
                    rounded-full
                    border-[22px]
                    border-white/15
                  "
                />

                {/* ANIMATED FOOTER CIRCLE 02 */}

                <div
                  className="
                    em-founding-footer-ring
                    pointer-events-none
                    absolute
                    -bottom-24
                    -left-12
                    h-44
                    w-44
                    rounded-full
                    border-[20px]
                    border-white/10
                  "
                  style={{
                    animationDelay: "-4s",
                    animationDirection: "reverse",
                  }}
                />

                {/* FOOTER SHINE ON CARD HOVER */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-y-0
                    -left-full
                    w-1/2
                    -skew-x-12
                    bg-gradient-to-r
                    from-transparent
                    via-white/30
                    to-transparent
                    transition-all
                    duration-1000

                    group-hover:left-[150%]
                  "
                />

                {/* TOP HIGHLIGHT LINE */}

                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/30" />

                {/* FOOTER CONTENT */}

                <div className="relative flex items-center justify-between gap-3">

                  {/* MESSAGE LABEL & TITLE */}

                  <div className="min-w-0">

                    <p
                      className="
                        text-[8px]
                        font-bold
                        uppercase
                        leading-4
                        tracking-[0.14em]
                        text-white/85

                        sm:text-[9px]
                        sm:tracking-[0.18em]
                      "
                    >
                      Leadership Perspective
                    </p>

                    <p
                      className="
                        mt-1.5
                        text-xs
                        font-extrabold
                        leading-snug
                        tracking-[-0.015em]
                        text-white

                        sm:text-sm
                        xl:text-base
                      "
                    >
                      <span className="block">
                        A Message from
                      </span>

                      <span className="block">
                        {index === 0
                          ? "Our Founder & CEO"
                          : "Our Co-Founder"}
                      </span>
                    </p>

                  </div>

                  {/* ======================================== */}
                  {/* ANIMATED ARROW BUTTON                    */}
                  {/* ======================================== */}

                  <div
                    className="
                      relative
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/40
                      bg-white/15
                      text-white
                      backdrop-blur-md
                      transition-all
                      duration-500
                      ease-out

                      sm:h-11
                      sm:w-11

                      group-hover:translate-x-1
                      group-hover:scale-105
                      group-hover:border-white
                      group-hover:bg-white
                      group-hover:text-orange-500
                      group-hover:shadow-lg
                    "
                  >

                    <ArrowRight
                      size={19}
                      strokeWidth={2}
                      className="transition-transform duration-500 group-hover:-rotate-12"
                    />

                  </div>

                </div>

              </div>

            </div>

          </a>

        ))}

      </div>

      {/* ====================================================== */}
      {/* BOTTOM LEADERSHIP STATEMENT                            */}
      {/* ====================================================== */}

      <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:justify-center">

        {/* LEFT LINE */}

        <div className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-orange-300 sm:block" />

        {/* CENTER STATEMENT */}

        <div className="group flex items-center gap-4">

          <div
            className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-full
              border
              border-orange-200
              bg-white
              transition-all
              duration-500

              group-hover:border-orange-500
              group-hover:bg-orange-500
            "
          >

            <span
              className="
                h-2.5
                w-2.5
                rotate-45
                rounded-[2px]
                bg-orange-500
                transition-all
                duration-500

                group-hover:rotate-[135deg]
                group-hover:bg-white
              "
            />

          </div>

          <p className="text-center text-base font-extrabold tracking-[-0.025em] text-slate-950 sm:text-lg">

            Different perspectives.{" "}

            <span className="text-orange-500">
              One shared vision.
            </span>

          </p>

        </div>

        {/* RIGHT LINE */}

        <div className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-orange-300 sm:block" />

      </div>

    </div>

    {/* ======================================================== */}
    {/* SECTION ANIMATIONS                                       */}
    {/* ======================================================== */}

    <style>{`

      /* ====================================================== */
      /* 01 — FLOATING PORTRAIT BACKGROUND RINGS                 */
      /* ====================================================== */

      @keyframes emFoundingRingFloat {

        0%, 100% {
          transform: translate(0, 0) scale(1);
        }

        50% {
          transform: translate(18px, -14px) scale(1.12);
        }

      }

      .em-founding-ring {
        animation: emFoundingRingFloat
          10s ease-in-out infinite;
      }


      /* ====================================================== */
      /* 02 — FOUNDER NAME SINGLE SHINING EFFECT                 */
      /* ====================================================== */

      .em-founding-name {
        color: #020617;
        transition: color 0.3s ease;
      }

      .em-founding-card:hover .em-founding-name,
      .em-founding-card:focus-visible .em-founding-name {

        background-image: linear-gradient(
          110deg,
          #f97316 0%,
          #f97316 25%,
          #fb923c 40%,
          #fed7aa 50%,
          #fb923c 60%,
          #f97316 75%,
          #f97316 100%
        );

        background-size: 300% 100%;

        background-clip: text;
        -webkit-background-clip: text;

        color: transparent;
        -webkit-text-fill-color: transparent;

        animation: emFoundingNameShine
          1.4s ease-in-out 1 forwards;

      }

      @keyframes emFoundingNameShine {

        0% {
          background-position: 150% center;
        }

        100% {
          background-position: -100% center;
        }

      }


      /* ====================================================== */
      /* 03 — MESSAGE FOOTER ORANGE GRADIENT ANIMATION           */
      /* ====================================================== */

      @keyframes emFoundingFooterGradient {

        0% {
          background-position: 0% 50%;
        }

        50% {
          background-position: 100% 50%;
        }

        100% {
          background-position: 0% 50%;
        }

      }

      .em-founding-message-footer {

        animation: emFoundingFooterGradient
          14s ease-in-out infinite;

      }


      /* ====================================================== */
      /* 04 — FOOTER FLOATING BACKGROUND RINGS                   */
      /* ====================================================== */

      @keyframes emFoundingFooterRing {

        0%, 100% {
          transform: translate(0, 0) scale(1);
        }

        50% {
          transform: translate(-15px, 12px) scale(1.1);
        }

      }

      .em-founding-footer-ring {

        animation: emFoundingFooterRing
          9s ease-in-out infinite;

      }


      /* ====================================================== */
      /* 05 — REDUCED MOTION SUPPORT                            */
      /* ====================================================== */

      @media (prefers-reduced-motion: reduce) {

        .em-founding-ring,
        .em-founding-footer-ring,
        .em-founding-message-footer {
          animation: none !important;
        }

        .em-founding-card,
        .em-founding-card * {
          transition: none !important;
          animation: none !important;
        }

        .em-founding-card:hover {
          transform: none;
        }

        .em-founding-card:hover .em-founding-name,
        .em-founding-card:focus-visible .em-founding-name {

          background-image: none;
          color: #f97316;
          -webkit-text-fill-color: #f97316;

        }

      }

    `}</style>

  </section>
)}


{/* ============================================================ */}
{/* 04 — FOUNDER'S MESSAGE                                       */}
{/* 05 — CO-FOUNDER'S MESSAGE                                    */}
{/* ============================================================ */}
{/* ============================================================ */}
{/* 04 — FOUNDER'S MESSAGE                                       */}
{/* 05 — CO-FOUNDER'S MESSAGE                                    */}
{/* ============================================================ */}

{founders.map((person, index) => {

  const cleanName = person.name.replace(
    /^(Mr\.|Ms\.|Mrs\.)\s+/i,
    ""
  );

  const firstName = cleanName.split(" ")[0];

  const profiles = socialPlatforms
    .map((platform) => ({
      ...platform,
      href: validProfileUrl(person.social[platform.key]),
    }))
    .filter((platform) => platform.href !== null);

  return (

    <section
      key={person.id}
      id={person.id}
      className={`
        ${sectionSpacing}
        em-founder-message-section
        relative isolate scroll-mt-24 overflow-hidden

        ${index % 2 === 0 ? "bg-white" : "bg-[#fffaf5]"}
      `}
    >

      {/* ====================================================== */}
      {/* BACKGROUND DECORATIONS                                 */}
      {/* ====================================================== */}

      <div
        aria-hidden="true"
        className={`
          pointer-events-none absolute top-0
          h-[420px] w-[420px] rounded-full
          bg-orange-100/50 blur-[130px]

          ${index % 2 === 0 ? "-left-48" : "-right-48"}
        `}
      />

      <div
        aria-hidden="true"
        className={`
          pointer-events-none absolute bottom-0
          h-[380px] w-[380px] rounded-full
          bg-amber-100/40 blur-[130px]

          ${index % 2 === 0 ? "-right-40" : "-left-40"}
        `}
      />

      {/* ====================================================== */}
      {/* MAIN SECTION GRID                                      */}
      {/* ====================================================== */}

      <div
        className={`
          ${sectionContainer}
          relative grid items-start gap-12
          lg:gap-16 xl:gap-20

          ${
            index % 2 === 0
              ? "lg:grid-cols-[0.85fr_1.15fr]"
              : "lg:grid-cols-[1.15fr_0.85fr]"
          }
        `}
      >

        {/* ==================================================== */}
        {/* 01 — PORTRAIT COLUMN                                 */}
        {/* ==================================================== */}

        <div
          className={`
            relative mx-auto w-full max-w-[470px]
            min-w-0

            ${index % 2 !== 0 ? "lg:order-2" : ""}
          `}
        >

          {/* ================================================ */}
          {/* LEADERSHIP PERSPECTIVE — TOP LABEL               */}
          {/* ================================================ */}

          <div className="mb-8 flex items-center gap-3 sm:gap-4">

            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-orange-500 sm:text-[11px]">
              Leadership Perspective
            </p>

            <div className="h-px min-w-4 flex-1 bg-gradient-to-r from-orange-300 via-orange-200 to-transparent" />

            <span className="text-sm font-extrabold tracking-tight text-orange-500">
              {person.number}
            </span>

          </div>

          {/* ================================================ */}
          {/* PORTRAIT WRAPPER                                 */}
          {/* ================================================ */}

          <div className="em-message-profile group relative isolate pb-5 pr-5 sm:pb-7 sm:pr-7">

            {/* BACKGROUND GLOW */}

            <div className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem] bg-orange-200/25 blur-2xl" />

            {/* ============================================== */}
            {/* ANIMATED ORANGE BACK LAYER                     */}
            {/* ============================================== */}

            <div
              aria-hidden="true"
              className="
                em-message-back-layer
                pointer-events-none
                absolute bottom-0 right-0
                h-[88%] w-[88%]
                overflow-hidden
                rounded-[1.8rem]
                shadow-[0_20px_45px_-20px_rgba(249,115,22,0.45)]
                transition-transform duration-700

                group-hover:translate-x-1
                group-hover:translate-y-1
                motion-reduce:transform-none
              "
              style={{
                animationDelay: `${index * -3}s`,
              }}
            >

              {/* DOT PATTERN */}

              <div className="em-message-back-dots absolute inset-0 opacity-40" />

              {/* FLOATING BACKGROUND RINGS */}

              <div className="em-message-floating-ring absolute -right-20 -top-20 h-64 w-64 rounded-full border-[28px] border-white/15" />

              <div
                className="em-message-floating-ring absolute -bottom-16 -left-16 h-52 w-52 rounded-full border-[25px] border-white/15"
                style={{
                  animationDelay: "-4s",
                  animationDirection: "reverse",
                }}
              />

              {/* BACKGROUND LIGHT */}

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.2),transparent_60%)]" />

            </div>

            {/* ============================================== */}
            {/* MAIN PORTRAIT CARD                             */}
            {/* ============================================== */}

            <div
              className={`
                relative isolate
                aspect-[4/4.4]
                overflow-hidden
                rounded-[1.8rem]
                bg-gradient-to-br
                shadow-[0_25px_65px_-30px_rgba(249,115,22,0.45)]

                ${
                  index % 2 === 0
                    ? "from-[#ea580c] via-[#f97316] to-[#fb923c]"
                    : "from-[#f97316] via-[#fb923c] to-[#f59e0b]"
                }
              `}
            >

              {/* BACKGROUND LIGHT */}

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.25),transparent_65%)]" />

              {/* CENTER DECORATIVE CIRCLES */}

              <div className="pointer-events-none absolute left-1/2 top-[45%] h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[22px] border-white/10" />

              <div className="pointer-events-none absolute left-1/2 top-[45%] h-[55%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" />

              {/* BACKGROUND GRID */}

              <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:35px_35px]" />

              {/* LARGE BACKGROUND NUMBER */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute -bottom-10 right-1
                  select-none text-[220px]
                  font-extrabold leading-none
                  tracking-[-0.09em] text-white/10
                  transition-all duration-700

                  group-hover:-translate-y-4
                  group-hover:text-white/20
                "
              >
                {person.number}
              </span>

              {/* ============================================ */}
              {/* PORTRAIT IMAGE                               */}
              {/* ============================================ */}

              <div
                className="
                  absolute inset-0 z-10
                  transition-transform duration-700 ease-out

                  group-hover:scale-[1.035]
                  motion-reduce:transform-none
                "
              >

                <Portrait
                  person={person}
                  sizes="(max-width: 1024px) 90vw, 450px"
                />

              </div>

              {/* ============================================ */}
              {/* SMALL PROFILE NUMBER CARD                    */}
              {/* ============================================ */}

              <div className="absolute left-5 top-5 z-20">

                <div
                  className="
                    flex h-12 w-12
                    items-center justify-center
                    rounded-xl border border-white/40
                    bg-white/20 shadow-sm
                    backdrop-blur-md
                    transition-all duration-500

                    group-hover:bg-white
                    group-hover:shadow-lg
                  "
                >

                  <span className="text-base font-extrabold text-white transition-colors duration-500 group-hover:text-orange-500">
                    {person.number}
                  </span>

                </div>

              </div>

              {/* ============================================ */}
              {/* TRANSPARENT NAME CARD                        */}
              {/* ============================================ */}

              <div className="absolute inset-x-4 bottom-4 z-20 sm:inset-x-5 sm:bottom-5">

                <div
                  className="
                    relative overflow-hidden
                    rounded-2xl
                    border border-white/45
                    bg-white/55
                    px-5 py-4
                    shadow-[0_12px_35px_rgba(67,20,7,0.12)]
                    backdrop-blur-lg
                    transition-all duration-500

                    sm:px-6 sm:py-5

                    group-hover:bg-white/65
                  "
                >

                  {/* FOUNDER NAME */}

                  <h3
                    className="
                      em-message-profile-name
                      break-words text-xl font-extrabold
                      leading-tight tracking-[-0.035em]
                      text-slate-950 sm:text-2xl
                    "
                  >
                    {person.name}
                  </h3>

                  {/* FOUNDER POSITION */}

                  <p className="mt-2 text-xs font-bold leading-5 text-orange-800 sm:text-sm">
                    {person.role}
                  </p>

                  {/* ANIMATED BOTTOM ACCENT */}

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-orange-600 via-orange-400 to-amber-400 transition-all duration-700 group-hover:w-full" />

                </div>

              </div>

            </div>

          </div>

          {/* ================================================ */}
          {/* PORTRAIT BOTTOM CAPTION                          */}
          {/* ================================================ */}

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-8">

            <span className="h-2 w-2 shrink-0 rounded-full bg-orange-500" />

            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-slate-500 sm:text-[10px]">
              Founding Leadership
            </p>

            <span className="h-px min-w-4 flex-1 bg-gradient-to-r from-orange-300 to-orange-100" />

            <span className="text-[9px] font-extrabold uppercase tracking-[0.1em] text-orange-500 sm:text-[10px]">
              EasyMaster IT Solutions
            </span>

          </div>

        </div>

        {/* ==================================================== */}
        {/* 02 — LEADERSHIP MESSAGE COLUMN                       */}
        {/* ==================================================== */}

        <div
          className={`
            relative min-w-0

            ${index % 2 !== 0 ? "lg:order-1" : ""}
          `}
        >

          {/* ================================================ */}
          {/* SECTION HEADING                                  */}
          {/* ================================================ */}

          <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
            A Message from
          </p>

          <h2
            className="
              mt-2 text-4xl font-extrabold
              leading-[1.08] tracking-[-0.045em]
              text-orange-500
              sm:text-5xl lg:text-[54px]
            "
          >
            {person.id === "founder-ceo"
              ? "Our Founder & CEO"
              : "Our Co-Founder"}
          </h2>

          {/* ACCENT LINE */}

          <div className="mt-5 flex items-center gap-3">

            <div className="h-[3px] w-14 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />

            <div className="h-px w-24 bg-orange-200" />

          </div>

          {/* APPROVAL / DRAFT STATUS */}

          <DraftLabel person={person} />

          {/* ================================================ */}
          {/* MESSAGE TITLE                                    */}
          {/* ================================================ */}

          <div className="relative mt-8">

            {/* LARGE BACKGROUND QUOTE */}

            <Quote
              aria-hidden="true"
              size={125}
              strokeWidth={1}
              className="pointer-events-none absolute -right-2 -top-8 text-orange-500/[0.055]"
            />

            <div className="relative flex items-start gap-3 sm:gap-4">

              {/* SMALL QUOTE ICON */}

              <Quote
                aria-hidden="true"
                size={35}
                strokeWidth={1.5}
                className="mt-1 shrink-0 text-orange-500"
              />

              {/* MESSAGE TITLE */}

              <h3
                className="
                  text-2xl font-extrabold
                  leading-[1.25] tracking-[-0.035em]
                  text-slate-950
                  sm:text-3xl lg:text-[34px]
                "
              >
                {person.title}
              </h3>

            </div>

          </div>

          {/* ================================================ */}
          {/* MESSAGE PARAGRAPHS                               */}
          {/* ================================================ */}

          <div className="relative mt-7 pl-5 sm:pl-6">

            {/* VERTICAL ORANGE ACCENT */}

            <div className="absolute bottom-0 left-0 top-0 w-[3px] rounded-full bg-gradient-to-b from-orange-500 via-orange-300 to-orange-100" />

            <div className="space-y-5 text-base leading-[1.95] text-slate-600">

              {person.message.map((paragraph, paragraphIndex) => (

                <p key={paragraphIndex}>
                  {paragraph}
                </p>

              ))}

            </div>

          </div>

          {/* ================================================== */}
          {/* 03 — SIGNATURE & SOCIAL PROFILES                   */}
          {/* ================================================== */}

          <div className="relative mt-8 border-t border-orange-200/70 pt-6">

            {/* ============================================== */}
            {/* CONTINUOUS HANDWRITTEN SIGNATURE LOOP          */}
            {/* ============================================== */}

            <div
              aria-hidden="true"
              className="em-message-signature-wrapper relative w-fit max-w-full"
            >

              {/* HANDWRITTEN NAME */}

              <div
                className={`
                  ${signatureFont.className}
                  em-message-handwritten
                  w-fit max-w-full
                  break-words
                  pb-1 pr-2
                  text-[26px]
                  font-semibold
                  leading-[1.4]
                  text-slate-950

                  sm:text-[30px]
                  lg:text-[34px]
                `}
              >
                {cleanName}
              </div>

              {/* ANIMATED HANDWRITTEN UNDERLINE */}

              <svg
                viewBox="0 0 320 20"
                preserveAspectRatio="none"
                className="h-3 w-full overflow-visible"
              >

                <path
                  className="em-message-signature-stroke"
                  d="M3 15 C75 1, 180 1, 315 9"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  pathLength="1"
                />

              </svg>

            </div>

            {/* ============================================== */}
            {/* NAME, POSITION & SOCIAL LINKS                  */}
            {/* ============================================== */}

            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">

              {/* LEFT — FOUNDER DETAILS */}

              <div className="min-w-0 flex-1">

                {/* FULL NAME */}

                <p
                  className="
                    break-words
                    text-lg font-extrabold
                    tracking-[-0.025em]
                    text-slate-950
                    sm:text-xl
                  "
                >
                  {person.name}
                </p>

                {/* POSITION */}

                <p className="mt-1.5 text-sm font-semibold leading-6 text-orange-500">
                  {person.role}
                </p>

                {/* COMPANY NAME */}

                <p className="mt-1 text-xs font-medium leading-5 text-slate-500 sm:text-sm">
                  EasyMaster IT Solutions
                </p>

              </div>

              {/* ============================================ */}
              {/* RIGHT — SOCIAL MEDIA ICONS                   */}
              {/* ============================================ */}

              {profiles.length > 0 && (

                <div className="shrink-0">

                  {/* CONNECT WITH LABEL */}

                  <p
                    className="
                      mb-3
                      text-[10px]
                      font-extrabold
                      uppercase
                      tracking-[0.16em]
                      text-orange-500
                      sm:text-right
                    "
                  >
                    Connect With {firstName}
                  </p>

                  {/* SOCIAL ICONS */}

                  <div
                    className="flex flex-wrap items-center gap-2.5 sm:justify-end"
                    aria-label={`Social profiles for ${person.name}`}
                  >

                    {profiles.map((platform) => {

                      const SocialIcon =
                        platform.key === "linkedin"
                          ? Linkedin
                          : platform.key === "facebook"
                          ? Facebook
                          : platform.key === "instagram"
                          ? Instagram
                          : null;

                      return (

                        <a
                          key={platform.key}
                          href={platform.href!}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${person.name} on ${platform.label}`}
                          title={platform.label}
                          className="
                            group/social
                            relative isolate
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            overflow-hidden
                            rounded-xl
                            border border-orange-200
                            bg-white text-orange-500
                            shadow-sm
                            transition-all duration-500

                            hover:-translate-y-1
                            hover:border-orange-500
                            hover:bg-orange-500
                            hover:text-white
                            hover:shadow-[0_10px_25px_-10px_rgba(249,115,22,0.55)]

                            focus-visible:outline
                            focus-visible:outline-2
                            focus-visible:outline-offset-2
                            focus-visible:outline-orange-500

                            motion-reduce:transform-none

                            sm:h-11 sm:w-11
                          "
                        >

                          {/* HOVER SHINE */}

                          <span
                            aria-hidden="true"
                            className="
                              pointer-events-none
                              absolute inset-y-0 -left-full
                              w-1/2 -skew-x-12
                              bg-gradient-to-r
                              from-transparent
                              via-white/40
                              to-transparent
                              transition-all duration-700

                              group-hover/social:left-[150%]
                            "
                          />

                          {/* SOCIAL MEDIA BRAND ICON */}

                          {SocialIcon ? (

                            <SocialIcon
                              aria-hidden="true"
                              size={19}
                              className="relative transition-transform duration-500 group-hover/social:scale-110"
                            />

                          ) : (

                            /* X / TWITTER ICON */

                            <svg
                              aria-hidden="true"
                              width="17"
                              height="17"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="relative transition-transform duration-500 group-hover/social:scale-110"
                            >
                              <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933zm-1.29 19.49h2.039L6.488 3.24H4.3l13.31 17.403z" />
                            </svg>

                          )}

                        </a>

                      );

                    })}

                  </div>

                </div>

              )}

            </div>

          </div>

        </div>

      </div>

      {/* ====================================================== */}
      {/* SECTION ANIMATIONS                                     */}
      {/* ====================================================== */}

      {index === 0 && (

        <style>{`

          /* ================================================== */
          /* 01 — SIX COLOUR ORANGE GRADIENT ANIMATION           */
          /* ================================================== */

          .em-message-back-layer {

            background-image: linear-gradient(
              125deg,
              #c2410c 0%,
              #ea580c 20%,
              #f97316 40%,
              #fb923c 60%,
              #f59e0b 80%,
              #fbbf24 100%
            );

            background-size: 300% 300%;

            animation:
              emMessageBackGradient 10s ease-in-out infinite,
              emMessageBackColours 12s linear infinite;

          }

          @keyframes emMessageBackGradient {

            0%, 100% {
              background-position: 0% 0%;
            }

            25% {
              background-position: 100% 0%;
            }

            50% {
              background-position: 100% 100%;
            }

            75% {
              background-position: 0% 100%;
            }

          }

          @keyframes emMessageBackColours {

            0%, 100% {
              background-color: #c2410c;
            }

            16.66% {
              background-color: #ea580c;
            }

            33.33% {
              background-color: #f97316;
            }

            50% {
              background-color: #fb923c;
            }

            66.66% {
              background-color: #f59e0b;
            }

            83.33% {
              background-color: #fbbf24;
            }

          }


          /* ================================================== */
          /* 02 — ORANGE LAYER DOT PATTERN                     */
          /* ================================================== */

          .em-message-back-dots {

            background-image: radial-gradient(
              circle,
              rgba(255, 255, 255, 0.9) 1.2px,
              transparent 1.2px
            );

            background-size: 15px 15px;

          }


          /* ================================================== */
          /* 03 — FLOATING BACKGROUND RINGS                    */
          /* ================================================== */

          .em-message-floating-ring {

            animation:
              emMessageRingFloat 10s ease-in-out infinite;

          }

          @keyframes emMessageRingFloat {

            0%, 100% {

              transform: translate(0, 0) scale(1);

            }

            50% {

              transform: translate(18px, -14px) scale(1.1);

            }

          }


          /* ================================================== */
          /* 04 — PORTRAIT NAME SINGLE SHINING EFFECT           */
          /* ================================================== */

          .em-message-profile:hover .em-message-profile-name {

            background-image: linear-gradient(
              110deg,
              #f97316 0%,
              #f97316 35%,
              #fb923c 43%,
              #fed7aa 50%,
              #fb923c 57%,
              #f97316 65%,
              #f97316 100%
            );

            background-size: 300% 100%;

            background-clip: text;
            -webkit-background-clip: text;

            color: transparent;
            -webkit-text-fill-color: transparent;

            animation:
              emMessageNameShine 1.4s ease-in-out 1 forwards;

          }

          @keyframes emMessageNameShine {

            from {
              background-position: 100% center;
            }

            to {
              background-position: 0% center;
            }

          }


          /* ================================================== */
          /* 05 — CONTINUOUS HANDWRITTEN SIGNATURE LOOP         */
          /* ================================================== */

          .em-founder-message-section
          .em-message-signature-wrapper {

            position: relative;
            width: fit-content;
            max-width: 100%;

          }

          .em-founder-message-section
          .em-message-handwritten {

            width: fit-content !important;
            max-width: 100%;
            white-space: normal !important;

            opacity: 1;

            animation:
              emSignatureWritingLoop 8s linear infinite !important;

            animation-timeline: auto !important;

            animation-delay: 0s !important;

          }

          @keyframes emSignatureWritingLoop {

            /* EMPTY SIGNATURE */

            0% {

              clip-path: inset(0 100% 0 0);
              opacity: 1;

            }

            /* WRITING ANIMATION */

            10% {

              clip-path: inset(0 72% 0 0);
              opacity: 1;

            }

            20% {

              clip-path: inset(0 36% 0 0);
              opacity: 1;

            }

            /* FULL SIGNATURE */

            32% {

              clip-path: inset(0 0 0 0);
              opacity: 1;

            }

            /* HOLD COMPLETED SIGNATURE */

            82% {

              clip-path: inset(0 0 0 0);
              opacity: 1;

            }

            /* FADE OUT */

            94% {

              clip-path: inset(0 0 0 0);
              opacity: 0;

            }

            /* RESET */

            100% {

              clip-path: inset(0 100% 0 0);
              opacity: 0;

            }

          }


          /* ================================================== */
          /* 06 — SIGNATURE UNDERLINE CONTINUOUS LOOP           */
          /* ================================================== */

          .em-founder-message-section
          .em-message-signature-stroke {

            stroke-dasharray: 1;
            stroke-dashoffset: 1;

            animation:
              emSignatureUnderlineLoop 8s linear infinite !important;

            animation-timeline: auto !important;

            animation-delay: 0s !important;

          }

          @keyframes emSignatureUnderlineLoop {

            /* WAIT UNTIL NAME IS WRITTEN */

            0%, 32% {

              stroke-dashoffset: 1;
              opacity: 1;

            }

            /* DRAW UNDERLINE */

            44% {

              stroke-dashoffset: 0;
              opacity: 1;

            }

            /* HOLD UNDERLINE */

            82% {

              stroke-dashoffset: 0;
              opacity: 1;

            }

            /* FADE OUT */

            94% {

              stroke-dashoffset: 0;
              opacity: 0;

            }

            /* RESET UNDERLINE */

            100% {

              stroke-dashoffset: 1;
              opacity: 0;

            }

          }


          /* ================================================== */
          /* 07 — REDUCED MOTION SUPPORT                        */
          /* ================================================== */

          @media (prefers-reduced-motion: reduce) {

            .em-founder-message-section,
            .em-founder-message-section * {

              animation: none !important;
              transition: none !important;

            }

            .em-founder-message-section
            .em-message-handwritten {

              clip-path: none !important;
              width: fit-content !important;
              opacity: 1 !important;

            }

            .em-founder-message-section
            .em-message-signature-stroke {

              stroke-dashoffset: 0 !important;
              opacity: 1 !important;

            }

            .em-message-profile:hover .em-message-profile-name {

              background-image: none;
              color: #f97316;
              -webkit-text-fill-color: #f97316;

            }

          }

        `}</style>

      )}

    </section>

  );

})}
      {/* 06 — EXECUTIVE LEADERSHIP & MESSAGES */}
      
  {/* ============================================================ */}
{/* 06 — EXECUTIVE LEADERSHIP                                    */}
{/* ============================================================ */}

{executives.length > 0 && (
  <section
  id="executive-leadership"
  className={`${sectionSpacing} relative isolate scroll-mt-24 overflow-hidden bg-gradient-to-b from-white via-[#fffdfb] to-[#fffaf5]`}
>

    {/* ======================================================== */}
    {/* BACKGROUND DECORATIONS                                   */}
    {/* ======================================================== */}

    <div className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-orange-200/30 blur-[130px]" />

    <div className="pointer-events-none absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-amber-200/30 blur-[130px]" />

    <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full border-[35px] border-orange-200/20" />

    <div className={`${sectionContainer} relative`}>

    {/* ============================================================ */}
{/* CENTERED SECTION HEADING                                    */}
{/* ============================================================ */}

<div className="relative mx-auto max-w-4xl text-center">

  {/* TOP LABEL */}

  <div className="mb-7 flex items-center justify-center gap-4">

    <span className="h-px w-10 bg-gradient-to-r from-transparent to-orange-400 sm:w-16" />

    <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-orange-500">
      Turning Vision Into Action
    </p>

    <span className="h-px w-10 bg-gradient-to-l from-transparent to-orange-400 sm:w-16" />

  </div>

  {/* SECTION TITLE */}

  <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
    Executive Leadership
  </p>

  {/* MAIN HEADING */}

  <h2 className={`${sectionHeading} mt-5`}>

    Different Roles.{" "}

    <span className="text-orange-500">
      Shared Purpose.
    </span>

  </h2>

  {/* CENTERED ACCENT LINE */}

  <div className="mt-6 flex items-center justify-center gap-2">

    <span className="h-[3px] w-4 rounded-full bg-orange-300" />

    <span className="h-[3px] w-14 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />

    <span className="h-[3px] w-4 rounded-full bg-orange-300" />

  </div>

  {/* SECTION DESCRIPTION */}

  <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-[17px]">
    Finance, operations, and technology each play a distinct
    role in turning our direction into meaningful progress.
    Explore the perspectives behind these responsibilities.
  </p>

</div>

      {/* ====================================================== */}
      {/* EXECUTIVE PROFILE CARDS                                */}
      {/* ====================================================== */}

      <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 xl:gap-8">

        {executives.map((person, index) => {

          const Icon = person.icon;

          /* FULL EXECUTIVE POSITION */

          const fullRole =
            person.id === "cfo-secretary"
              ? "Chief Financial Officer"
              : person.id === "coo"
              ? "Chief Operating Officer"
              : person.id === "cto"
              ? "Chief Technology Officer"
              : person.role;

          const messageRole = `Our ${fullRole}`;

          return (

            <a
              key={person.id}
              href={`#${person.id}`}
              className="
                em-executive-profile-card
                group relative flex min-w-0 flex-col
                overflow-hidden rounded-[1.6rem]
                border border-orange-200/80
                bg-white
                shadow-[0_18px_45px_-30px_rgba(249,115,22,0.35)]
                transition-all duration-500 ease-out

                hover:-translate-y-2
                hover:border-orange-400
                hover:shadow-[0_28px_65px_-25px_rgba(249,115,22,0.4)]

                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-orange-500

                motion-reduce:transform-none
              "
            >

              {/* ============================================== */}
              {/* PORTRAIT AREA                                  */}
              {/* ============================================== */}

              <div
                className={`
                  relative isolate aspect-[4/3.5]
                  overflow-hidden bg-gradient-to-br

                  ${
                    index === 0
                      ? "from-[#ea580c] via-[#f97316] to-[#fb923c]"
                      : index === 1
                      ? "from-[#f97316] via-[#fb923c] to-[#f59e0b]"
                      : "from-[#fb923c] via-[#f59e0b] to-[#fbbf24]"
                  }
                `}
              >

                {/* BACKGROUND LIGHT */}

                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.25),transparent_65%)]" />

                {/* DOT DESIGN */}

                <div className="em-executive-dots pointer-events-none absolute inset-0 opacity-25" />

                {/* FLOATING RINGS */}

                <div
                  className="em-executive-ring pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full border-[28px] border-white/15"
                  style={{
                    animationDelay: `${index * -2}s`,
                  }}
                />

                <div
                  className="em-executive-ring pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full border-[30px] border-white/15"
                  style={{
                    animationDelay: "-4s",
                    animationDirection: "reverse",
                  }}
                />

                {/* DECORATIVE NUMBER */}

                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute -bottom-8 right-1
                    select-none text-[190px]
                    font-extrabold leading-none
                    tracking-[-0.09em]
                    text-white/15
                    transition-transform duration-700

                    group-hover:-translate-y-4
                  "
                >
                  {person.number}
                </span>

                {/* ACTUAL PORTRAIT */}

                <div className="absolute inset-0 z-10 transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none">

                  <Portrait
                    person={person}
                    sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 380px"
                  />

                </div>

                {/* PROFILE NUMBER CARD */}

                <div className="absolute left-4 top-4 z-20">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/40 bg-white/20 shadow-sm backdrop-blur-md transition-all duration-500 group-hover:bg-white">

                    <span className="text-sm font-extrabold text-white transition-colors duration-500 group-hover:text-orange-500">
                      {person.number}
                    </span>

                  </div>

                </div>

                {/* RESPONSIBILITY ICON */}

                <div className="absolute bottom-4 right-4 z-20">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/40 bg-[#431407]/40 text-white backdrop-blur-md transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-white group-hover:text-orange-500">

                    <Icon
                      size={23}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                  </div>

                </div>

              </div>

              {/* ============================================== */}
              {/* EXECUTIVE INFORMATION                          */}
              {/* ============================================== */}

              <div className="relative flex flex-1 flex-col overflow-hidden p-6 xl:p-7">

                {/* DECORATIVE BACKGROUND NUMBER */}

                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute -right-2 -top-5
                    select-none text-[130px]
                    font-extrabold leading-none
                    tracking-[-0.08em]
                    text-orange-500/[0.045]
                  "
                >
                  {person.number}
                </span>

                {/* TOP ACCENT */}

                <div className="relative mb-4 flex items-center gap-2">

                  <span className="h-[2px] w-7 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-12" />

                  <span className="h-1.5 w-1.5 rounded-full bg-orange-300" />

                  <span className="h-px flex-1 bg-gradient-to-r from-orange-100 to-transparent" />

                </div>

                {/* ============================================ */}
                {/* FULL EXECUTIVE POSITION                      */}
                {/* ============================================ */}

                <p
                  className="
                    relative
                    text-[10px]
                    font-extrabold
                    uppercase
                    leading-5
                    tracking-[0.1em]
                    text-orange-500

                    sm:text-[11px]
                    lg:min-h-[40px]
                    xl:min-h-0
                  "
                >
                  {fullRole}
                </p>

                {/* ============================================ */}
                {/* EXECUTIVE NAME — SMALLER SIZE                */}
                {/* ============================================ */}

                <h3
                  className="
                    em-executive-profile-name
                    relative mt-2
                    break-words
                    text-xl
                    font-extrabold
                    leading-[1.25]
                    tracking-[-0.035em]
                    text-slate-950

                    xl:text-[22px]
                  "
                >
                  {person.name}
                </h3>

                {/* ANIMATED ACCENT LINE */}

                <div className="relative mt-4 h-[3px] w-9 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500 group-hover:w-16" />

                {/* ============================================ */}
                {/* AREA OF RESPONSIBILITY                       */}
                {/* ============================================ */}

                <div className="relative mt-5 flex items-start gap-3">

                  <Icon
                    aria-hidden="true"
                    size={19}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-orange-500"
                  />

                  <div className="min-w-0">

                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Area of Responsibility
                    </p>

                    <p className="mt-1.5 text-sm font-semibold leading-6 text-slate-700">
                      {person.focus}
                    </p>

                  </div>

                </div>

                {/* NO REPEATED POSITION */}

              </div>

              {/* ============================================== */}
              {/* ANIMATED MESSAGE FOOTER                        */}
              {/* ============================================== */}

              <div
                className="
                  em-executive-message-footer
                  relative isolate mt-auto
                  flex min-h-[140px] items-center
                  overflow-hidden
                  px-6 py-5 text-white

                  xl:px-7
                "
                style={{
                  animationDelay: `${index * -3}s`,
                }}
              >

                {/* FOOTER DOT DESIGN */}

                <div className="em-executive-dots pointer-events-none absolute inset-0 opacity-15" />

                {/* FOOTER RING */}

                <div className="em-executive-ring pointer-events-none absolute -right-12 -top-20 h-44 w-44 rounded-full border-[22px] border-white/15" />

                {/* HOVER SHINE */}

                <div className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-1000 group-hover:left-[150%]" />

                {/* TOP HIGHLIGHT */}

                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/30" />

                {/* ============================================ */}
                {/* FOOTER CONTENT                               */}
                {/* ============================================ */}

                <div className="relative flex w-full items-center justify-between gap-3">

                  <div className="min-w-0">

                    <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-white/85">
                      Leadership Perspective
                    </p>

                    {/* FIRST LINE */}

                    <p className="mt-2 text-xs font-semibold leading-5 text-white/90 sm:text-sm">
                      A Message from
                    </p>

                    {/* SECOND LINE — FULL POSITION */}

                    <p
                      className="
                        mt-1
                        text-base
                        font-extrabold
                        leading-[1.3]
                        tracking-[-0.025em]
                        text-white

                        xl:text-lg
                      "
                    >
                      {messageRole}
                    </p>

                  </div>

                  {/* ANIMATED ARROW */}

                  <div
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-full
                      border border-white/40
                      bg-white/15
                      text-white
                      backdrop-blur-md
                      transition-all duration-500

                      xl:h-11 xl:w-11

                      group-hover:translate-x-1
                      group-hover:bg-white
                      group-hover:text-orange-500
                    "
                  >

                    <ArrowRight
                      size={20}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="transition-transform duration-500 group-hover:-rotate-12"
                    />

                  </div>

                </div>

              </div>

            </a>

          );

        })}

      </div>

      {/* ====================================================== */}
      {/* BOTTOM STATEMENT                                       */}
      {/* ====================================================== */}

      <div className="mt-12 flex items-center justify-center gap-5">

        <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-orange-300 sm:block" />

        <div className="group flex items-center gap-4">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-orange-200 bg-white transition-all duration-500 group-hover:border-orange-500 group-hover:bg-orange-500">

            <span className="h-2.5 w-2.5 rotate-45 rounded-sm bg-orange-500 transition-all duration-500 group-hover:rotate-[135deg] group-hover:bg-white" />

          </div>

          <p className="text-center text-base font-extrabold tracking-[-0.025em] text-slate-950 sm:text-lg">

            Different responsibilities.{" "}

            <span className="text-orange-500">
              One collective direction.
            </span>

          </p>

        </div>

        <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-orange-300 sm:block" />

      </div>

    </div>

    {/* ======================================================== */}
    {/* EXECUTIVE CARD ANIMATIONS                                */}
    {/* ======================================================== */}

    <style>{`

      /* ====================================================== */
      /* DOT DESIGN                                             */
      /* ====================================================== */

      .em-executive-dots {

        background-image: radial-gradient(
          circle,
          rgba(255,255,255,0.9) 1.2px,
          transparent 1.2px
        );

        background-size: 15px 15px;

      }


      /* ====================================================== */
      /* FLOATING RINGS                                         */
      /* ====================================================== */

      .em-executive-ring {

        animation: emExecutiveRingFloat
          10s ease-in-out infinite;

      }

      @keyframes emExecutiveRingFloat {

        0%, 100% {

          transform: translate(0,0) scale(1);

        }

        50% {

          transform: translate(18px,-14px) scale(1.1);

        }

      }


      /* ====================================================== */
      /* SINGLE NAME SHINING EFFECT                             */
      /* ====================================================== */

      .em-executive-profile-card:hover
      .em-executive-profile-name,

      .em-executive-profile-card:focus-visible
      .em-executive-profile-name {

        background-image: linear-gradient(
          110deg,
          #f97316 0%,
          #f97316 35%,
          #fb923c 43%,
          #fed7aa 50%,
          #fb923c 57%,
          #f97316 65%,
          #f97316 100%
        );

        background-size: 300% 100%;

        background-clip: text;
        -webkit-background-clip: text;

        color: transparent;
        -webkit-text-fill-color: transparent;

        animation: emExecutiveNameShine
          1.4s ease-in-out 1 forwards;

      }

      @keyframes emExecutiveNameShine {

        from {

          background-position: 100% center;

        }

        to {

          background-position: 0% center;

        }

      }


      /* ====================================================== */
      /* SIX COLOUR ANIMATED FOOTER                             */
      /* ====================================================== */

      .em-executive-message-footer {

        background-image: linear-gradient(
          120deg,
          #c2410c,
          #ea580c,
          #f97316,
          #fb923c,
          #f59e0b,
          #fbbf24
        );

        background-size: 400% 400%;

        animation: emExecutiveFooterGradient
          12s ease-in-out infinite;

      }

      @keyframes emExecutiveFooterGradient {

        0%, 100% {

          background-position: 0% 50%;

        }

        50% {

          background-position: 100% 50%;

        }

      }


      /* ====================================================== */
      /* REDUCED MOTION SUPPORT                                 */
      /* ====================================================== */

      @media (prefers-reduced-motion: reduce) {

        .em-executive-profile-card,
        .em-executive-profile-card * {

          animation: none !important;
          transition: none !important;

        }

        .em-executive-profile-card:hover {

          transform: none;

        }

        .em-executive-profile-card:hover
        .em-executive-profile-name,

        .em-executive-profile-card:focus-visible
        .em-executive-profile-name {

          background-image: none;
          color: #f97316;
          -webkit-text-fill-color: #f97316;

        }

      }

    `}</style>

  </section>
)}



{/* ============================================================ */}
{/* 07 — CHIEF FINANCIAL OFFICER'S MESSAGE                       */}
{/* 08 — CHIEF OPERATING OFFICER'S MESSAGE                       */}
{/* 09 — CHIEF TECHNOLOGY OFFICER'S MESSAGE                      */}
{/* ============================================================ */}

{executives.map((person, index) => {
  const Icon = person.icon;

  const cleanName = person.name.replace(
    /^(Mr\.|Ms\.|Mrs\.)\s+/i,
    ""
  );

  const firstName = cleanName.split(" ")[0];

  const profiles = socialPlatforms
    .map((platform) => ({
      ...platform,
      href: validProfileUrl(person.social[platform.key]),
    }))
    .filter((platform) => platform.href !== null);

  /* FULL EXECUTIVE POSITION */

  const fullRole =
    person.id === "cfo-secretary"
      ? "Chief Financial Officer"
      : person.id === "coo"
      ? "Chief Operating Officer"
      : person.id === "cto"
      ? "Chief Technology Officer"
      : person.role;

  const messageRole = `Our ${fullRole}`;

  return (
    <section
      key={person.id}
      id={person.id}
      className={`
        ${sectionSpacing}
        em-executive-message-section
        relative isolate scroll-mt-24 overflow-hidden
        ${index % 2 === 0 ? "bg-white" : "bg-[#fffaf5]"}
      `}
    >

      {/* ====================================================== */}
      {/* BACKGROUND DECORATIONS                                 */}
      {/* ====================================================== */}

      <div
        aria-hidden="true"
        className={`
          pointer-events-none absolute top-0
          h-[420px] w-[420px] rounded-full
          bg-orange-100/50 blur-[130px]
          ${index % 2 === 0 ? "-left-48" : "-right-48"}
        `}
      />

      <div
        aria-hidden="true"
        className={`
          pointer-events-none absolute bottom-0
          h-[380px] w-[380px] rounded-full
          bg-amber-100/40 blur-[130px]
          ${index % 2 === 0 ? "-right-40" : "-left-40"}
        `}
      />

      {/* ====================================================== */}
      {/* MAIN SECTION GRID                                      */}
      {/* ====================================================== */}

      <div
        className={`
          ${sectionContainer}
          relative grid items-start gap-12
          lg:gap-16 xl:gap-20

          ${
            index % 2 === 0
              ? "lg:grid-cols-[0.85fr_1.15fr]"
              : "lg:grid-cols-[1.15fr_0.85fr]"
          }
        `}
      >

        {/* ==================================================== */}
        {/* 01 — PORTRAIT COLUMN                                 */}
        {/* ==================================================== */}

        <div
          className={`
            relative mx-auto w-full max-w-[470px]
            min-w-0
            ${index % 2 !== 0 ? "lg:order-2" : ""}
          `}
        >

          {/* ================================================ */}
          {/* TOP LABEL                                        */}
          {/* ================================================ */}

          <div className="mb-8 flex items-center gap-3 sm:gap-4">

            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-orange-500 sm:text-[11px]">
              Leadership Perspective
            </p>

            <span className="h-px min-w-4 flex-1 bg-gradient-to-r from-orange-300 via-orange-200 to-transparent" />

            <span className="text-sm font-extrabold tracking-tight text-orange-500">
              {person.number}
            </span>

          </div>

          {/* ================================================ */}
          {/* PORTRAIT WRAPPER                                 */}
          {/* ================================================ */}

          <div className="em-executive-message-profile group relative isolate pb-5 pr-5 sm:pb-7 sm:pr-7">

            {/* BACKGROUND GLOW */}

            <div className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem] bg-orange-200/25 blur-2xl" />

            {/* ============================================== */}
            {/* SIX COLOUR ANIMATED BACK LAYER                 */}
            {/* ============================================== */}

            <div
              aria-hidden="true"
              className="
                em-executive-back-layer
                pointer-events-none
                absolute bottom-0 right-0
                h-[88%] w-[88%]
                overflow-hidden rounded-[1.8rem]
                shadow-[0_20px_45px_-20px_rgba(249,115,22,0.45)]
                transition-transform duration-700

                group-hover:translate-x-1
                group-hover:translate-y-1
                motion-reduce:transform-none
              "
              style={{
                animationDelay: `${index * -3}s`,
              }}
            >

              {/* DOT DESIGN */}

              <div className="em-executive-message-dots absolute inset-0 opacity-40" />

              {/* FLOATING RINGS */}

              <div className="em-executive-message-ring absolute -right-20 -top-20 h-64 w-64 rounded-full border-[28px] border-white/15" />

              <div
                className="em-executive-message-ring absolute -bottom-16 -left-16 h-52 w-52 rounded-full border-[25px] border-white/15"
                style={{
                  animationDelay: "-4s",
                  animationDirection: "reverse",
                }}
              />

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.2),transparent_60%)]" />

            </div>

            {/* ============================================== */}
            {/* MAIN PORTRAIT CARD                             */}
            {/* ============================================== */}

            <div
              className={`
                relative isolate aspect-[4/4.4]
                overflow-hidden rounded-[1.8rem]
                bg-gradient-to-br
                shadow-[0_25px_65px_-30px_rgba(249,115,22,0.45)]
                ${person.color}
              `}
            >

              {/* BACKGROUND DECORATIONS */}

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.25),transparent_65%)]" />

              <div className="pointer-events-none absolute left-1/2 top-[45%] h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[22px] border-white/10" />

              <div className="pointer-events-none absolute left-1/2 top-[45%] h-[55%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" />

              {/* PORTRAIT IMAGE */}

              <div className="absolute inset-0 z-10 transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none">

                <Portrait
                  person={person}
                  sizes="(max-width: 1024px) 90vw, 450px"
                />

              </div>

              {/* PROFILE NUMBER */}

              <div className="absolute left-5 top-5 z-20">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/40 bg-white/20 shadow-sm backdrop-blur-md transition-all duration-500 group-hover:bg-white">

                  <span className="text-base font-extrabold text-white transition-colors duration-500 group-hover:text-orange-500">
                    {person.number}
                  </span>

                </div>

              </div>

              {/* RESPONSIBILITY ICON */}

              <div className="absolute right-5 top-5 z-20">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/40 bg-white/20 text-white backdrop-blur-md transition-all duration-500 group-hover:bg-white group-hover:text-orange-500">

                  <Icon
                    size={23}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                </div>

              </div>

              {/* ============================================ */}
              {/* TRANSPARENT NAME CARD                        */}
              {/* ============================================ */}

              <div className="absolute inset-x-4 bottom-4 z-20 sm:inset-x-5 sm:bottom-5">

                <div className="relative overflow-hidden rounded-2xl border border-white/45 bg-white/55 px-5 py-4 shadow-[0_12px_35px_rgba(67,20,7,0.12)] backdrop-blur-lg transition-all duration-500 sm:px-6 sm:py-5 group-hover:bg-white/65">

                  {/* EXECUTIVE NAME */}

                  <h3 className="em-executive-portrait-name break-words text-xl font-extrabold leading-tight tracking-[-0.035em] text-slate-950 sm:text-2xl">
                    {person.name}
                  </h3>

                  {/* FULL POSITION */}

                  <p className="mt-2 text-xs font-bold leading-5 text-orange-800 sm:text-sm">
                    {fullRole}
                  </p>

                  {/* ANIMATED BOTTOM LINE */}

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-orange-600 via-orange-400 to-amber-400 transition-all duration-700 group-hover:w-full" />

                </div>

              </div>

            </div>

          </div>

          {/* ================================================== */}
          {/* NEW — AREA OF RESPONSIBILITY CARD                  */}
          {/* ================================================== */}

          <div
            className="
              em-executive-focus-card
              group relative isolate mt-6
              overflow-hidden rounded-2xl
              border border-orange-400/30
              px-4 py-3 text-white
              shadow-[0_18px_40px_-22px_rgba(249,115,22,0.5)]
              transition-all duration-500

              hover:-translate-y-1
              hover:shadow-[0_22px_45px_-20px_rgba(249,115,22,0.65)]

              motion-reduce:transform-none

              sm:px-5 sm:py-3.5
            "
            style={{
              animationDelay: `${index * -3}s`,
            }}
          >

            {/* CONTRAST OVERLAY */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#431407]/30"
            />

            {/* DOT DESIGN */}

            <div
              aria-hidden="true"
              className="em-executive-message-dots pointer-events-none absolute inset-0 opacity-20"
            />

            {/* FLOATING BACKGROUND RING */}

            <div
              aria-hidden="true"
              className="em-executive-message-ring pointer-events-none absolute -right-14 -top-20 h-52 w-52 rounded-full border-[26px] border-white/15"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 right-5 h-28 w-28 rounded-full border border-white/25"
            />

            {/* HOVER SHINE */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-y-0 -left-full
                w-1/2 -skew-x-12
                bg-gradient-to-r
                from-transparent via-white/25 to-transparent
                transition-all duration-1000

                group-hover:left-[150%]
              "
            />

            {/* CARD CONTENT */}

            <div className="relative flex items-center gap-4 sm:gap-5">

              {/* RESPONSIBILITY ICON */}

              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-xl
                  border border-white/40
                  bg-white/20
                  text-white
                  backdrop-blur-md
                  transition-all duration-500

                  group-hover:rotate-6
                  group-hover:bg-white
                  group-hover:text-orange-500

                  sm:h-12 sm:w-12
                "
              >

                <Icon
                  aria-hidden="true"
                  size={23}
                  strokeWidth={1.7}
                />

              </div>

              {/* RESPONSIBILITY TEXT */}

              <div className="min-w-0 flex-1">

                <p className="text-[10px] font-extrabold uppercase leading-5 tracking-[0.16em] text-white/90">
                  Area of Responsibility
                </p>

                <h3 className="mt-1 text-base font-extrabold leading-[1.3] tracking-[-0.025em] text-white sm:text-lg">
                  {person.focus}
                </h3>

              </div>

            </div>

            {/* BOTTOM HIGHLIGHT */}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

          </div>

          {/* ================================================== */}
          {/* PORTRAIT BOTTOM CAPTION                            */}
          {/* ================================================== */}

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">

            <span className="h-2 w-2 shrink-0 rounded-full bg-orange-500" />

            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-slate-500 sm:text-[10px]">
              Executive Leadership
            </p>

            <span className="h-px min-w-4 flex-1 bg-gradient-to-r from-orange-300 to-orange-100" />

            <span className="text-[9px] font-extrabold uppercase tracking-[0.1em] text-orange-500 sm:text-[10px]">
              EasyMaster IT Solutions
            </span>

          </div>

        </div>

        {/* ==================================================== */}
        {/* 02 — MESSAGE CONTENT COLUMN                          */}
        {/* ==================================================== */}

        <div
          className={`
            relative min-w-0
            ${index % 2 !== 0 ? "lg:order-1" : ""}
          `}
        >

          {/* ================================================== */}
          {/* MAIN SECTION HEADING — SMALLER SIZE                */}
          {/* ================================================== */}

          <p
            className="
              text-xl font-extrabold
              tracking-[-0.03em] text-slate-950
              sm:text-2xl lg:text-[28px]
            "
          >
            A Message from
          </p>

          {/* FULL EXECUTIVE POSITION */}

          <h2
            className="
              mt-2
              text-3xl font-extrabold
              leading-[1.12]
              tracking-[-0.04em]
              text-orange-500

              sm:text-4xl
              lg:text-[42px]
            "
          >
            {messageRole}
          </h2>

          {/* ACCENT LINE */}

          <div className="mt-5 flex items-center gap-3">

            <span className="h-[3px] w-14 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />

            <span className="h-px w-24 bg-orange-200" />

          </div>

          {/* APPROVAL STATUS */}

          <DraftLabel person={person} />

          {/* ================================================== */}
          {/* MESSAGE TITLE                                      */}
          {/* ================================================== */}

          <div className="relative mt-8">

            {/* BACKGROUND QUOTE */}

            <Quote
              aria-hidden="true"
              size={125}
              strokeWidth={1}
              className="pointer-events-none absolute -right-2 -top-8 text-orange-500/[0.055]"
            />

            <div className="relative flex items-start gap-3 sm:gap-4">

              {/* SMALL QUOTE ICON */}

              <Quote
                aria-hidden="true"
                size={35}
                strokeWidth={1.5}
                className="mt-1 shrink-0 text-orange-500"
              />

              {/* MESSAGE TITLE */}

              <h3 className="text-2xl font-extrabold leading-[1.25] tracking-[-0.035em] text-slate-950 sm:text-3xl lg:text-[34px]">
                {person.title}
              </h3>

            </div>

          </div>

          {/* ================================================== */}
          {/* MESSAGE PARAGRAPHS                                 */}
          {/* ================================================== */}

          <div className="relative mt-7 pl-5 sm:pl-6">

            {/* VERTICAL ORANGE ACCENT */}

            <span className="absolute bottom-0 left-0 top-0 w-[3px] rounded-full bg-gradient-to-b from-orange-500 via-orange-300 to-orange-100" />

            <div className="space-y-5 text-base leading-[1.95] text-slate-600">

              {person.message.map((paragraph, paragraphIndex) => (

                <p key={paragraphIndex}>
                  {paragraph}
                </p>

              ))}

            </div>

          </div>

          {/* ================================================== */}
          {/* 03 — SIGNATURE & SOCIAL PROFILES                   */}
          {/* ================================================== */}

          <div className="relative mt-8 border-t border-orange-200/70 pt-6">

            {/* ============================================== */}
            {/* HANDWRITTEN SIGNATURE — CONTINUOUS LOOP        */}
            {/* ============================================== */}

            <div
              aria-hidden="true"
              className="relative w-fit max-w-full"
            >

              <div
                className={`
                  ${signatureFont.className}
                  em-executive-handwritten
                  w-fit max-w-full
                  break-words pb-1 pr-2
                  text-[26px] font-semibold
                  leading-[1.4] text-slate-950

                  sm:text-[30px]
                  lg:text-[34px]
                `}
              >
                {cleanName}
              </div>

              {/* SIGNATURE UNDERLINE */}

              <svg
                viewBox="0 0 320 20"
                preserveAspectRatio="none"
                className="h-3 w-full overflow-visible"
              >

                <path
                  className="em-executive-signature-stroke"
                  d="M3 15 C75 1, 180 1, 315 9"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  pathLength="1"
                />

              </svg>

            </div>

            {/* ============================================== */}
            {/* NAME, POSITION & SOCIAL ICONS                 */}
            {/* ============================================== */}

            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">

              {/* EXECUTIVE DETAILS */}

              <div className="min-w-0 flex-1">

                <p className="break-words text-lg font-extrabold tracking-[-0.025em] text-slate-950 sm:text-xl">
                  {person.name}
                </p>

                <p className="mt-1.5 text-sm font-semibold leading-6 text-orange-500">
                  {fullRole}
                </p>

                <p className="mt-1 text-xs font-medium leading-5 text-slate-500 sm:text-sm">
                  EasyMaster IT Solutions
                </p>

              </div>

              {/* ============================================ */}
              {/* SOCIAL MEDIA ICONS                           */}
              {/* ============================================ */}

              {profiles.length > 0 && (

                <div className="shrink-0">

                  {/* CONNECT WITH LABEL */}

                  <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-500 sm:text-right">
                    Connect With {firstName}
                  </p>

                  <div
                    className="flex flex-wrap items-center gap-2.5 sm:justify-end"
                    aria-label={`Social profiles for ${person.name}`}
                  >

                    {profiles.map((platform) => {

                      const SocialIcon =
                        platform.key === "linkedin"
                          ? Linkedin
                          : platform.key === "facebook"
                          ? Facebook
                          : platform.key === "instagram"
                          ? Instagram
                          : null;

                      return (

                        <a
                          key={platform.key}
                          href={platform.href!}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${person.name} on ${platform.label}`}
                          title={platform.label}
                          className="
                            group/social
                            relative isolate flex
                            h-10 w-10 shrink-0
                            items-center justify-center
                            overflow-hidden rounded-xl
                            border border-orange-200
                            bg-white text-orange-500
                            shadow-sm
                            transition-all duration-500

                            hover:-translate-y-1
                            hover:border-orange-500
                            hover:bg-orange-500
                            hover:text-white
                            hover:shadow-[0_10px_25px_-10px_rgba(249,115,22,0.55)]

                            focus-visible:outline
                            focus-visible:outline-2
                            focus-visible:outline-offset-2
                            focus-visible:outline-orange-500

                            motion-reduce:transform-none

                            sm:h-11 sm:w-11
                          "
                        >

                          {/* HOVER SHINE */}

                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-all duration-700 group-hover/social:left-[150%]"
                          />

                          {/* PLATFORM ICON */}

                          {SocialIcon ? (

                            <SocialIcon
                              aria-hidden="true"
                              size={19}
                              className="relative transition-transform duration-500 group-hover/social:scale-110"
                            />

                          ) : (

                            <svg
                              aria-hidden="true"
                              width="17"
                              height="17"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="relative transition-transform duration-500 group-hover/social:scale-110"
                            >

                              <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933zm-1.29 19.49h2.039L6.488 3.24H4.3l13.31 17.403z" />

                            </svg>

                          )}

                        </a>

                      );

                    })}

                  </div>

                </div>

              )}

            </div>

          </div>

        </div>

      </div>

      {/* ====================================================== */}
      {/* EXECUTIVE MESSAGE ANIMATIONS                           */}
      {/* ====================================================== */}

      {index === 0 && (

        <style>{`

          /* ================================================== */
          /* SIX COLOUR ANIMATED BACK LAYER                     */
          /* ================================================== */

          .em-executive-back-layer {

            background-image: linear-gradient(
              125deg,
              #c2410c 0%,
              #ea580c 20%,
              #f97316 40%,
              #fb923c 60%,
              #f59e0b 80%,
              #fbbf24 100%
            );

            background-size: 300% 300%;

            animation: emExecutiveBackGradient
              10s ease-in-out infinite;

          }

          @keyframes emExecutiveBackGradient {

            0%, 100% {
              background-position: 0% 0%;
            }

            25% {
              background-position: 100% 0%;
            }

            50% {
              background-position: 100% 100%;
            }

            75% {
              background-position: 0% 100%;
            }

          }


          /* ================================================== */
          /* RESPONSIBILITY CARD GRADIENT                       */
          /* ================================================== */

          .em-executive-focus-card {

            background-image: linear-gradient(
              120deg,
              #c2410c,
              #ea580c,
              #f97316,
              #fb923c,
              #f59e0b,
              #fbbf24
            );

            background-size: 400% 400%;

            animation: emExecutiveFocusGradient
              12s ease-in-out infinite;

          }

          @keyframes emExecutiveFocusGradient {

            0%, 100% {
              background-position: 0% 50%;
            }

            50% {
              background-position: 100% 50%;
            }

          }


          /* ================================================== */
          /* DOT PATTERN                                        */
          /* ================================================== */

          .em-executive-message-dots {

            background-image: radial-gradient(
              circle,
              rgba(255,255,255,0.9) 1.2px,
              transparent 1.2px
            );

            background-size: 15px 15px;

          }


          /* ================================================== */
          /* FLOATING RINGS                                     */
          /* ================================================== */

          .em-executive-message-ring {

            animation: emExecutiveMessageRingFloat
              10s ease-in-out infinite;

          }

          @keyframes emExecutiveMessageRingFloat {

            0%, 100% {
              transform: translate(0,0) scale(1);
            }

            50% {
              transform: translate(18px,-14px) scale(1.1);
            }

          }


          /* ================================================== */
          /* PORTRAIT NAME SHINE                                */
          /* ================================================== */

          .em-executive-message-profile:hover
          .em-executive-portrait-name {

            background-image: linear-gradient(
              110deg,
              #f97316 0%,
              #f97316 35%,
              #fb923c 43%,
              #fed7aa 50%,
              #fb923c 57%,
              #f97316 65%,
              #f97316 100%
            );

            background-size: 300% 100%;
            background-clip: text;
            -webkit-background-clip: text;

            color: transparent;
            -webkit-text-fill-color: transparent;

            animation: emExecutivePortraitNameShine
              1.4s ease-in-out 1 forwards;

          }

          @keyframes emExecutivePortraitNameShine {

            from {
              background-position: 100% center;
            }

            to {
              background-position: 0% center;
            }

          }


          /* ================================================== */
          /* HANDWRITTEN SIGNATURE — CONTINUOUS LOOP            */
          /* ================================================== */

          .em-executive-message-section
          .em-executive-handwritten {

            width: fit-content !important;
            max-width: 100%;
            white-space: normal !important;

            opacity: 1;

            animation: emExecutiveSignatureLoop
              8s linear infinite !important;

            animation-timeline: auto !important;
            animation-delay: 0s !important;

          }

          @keyframes emExecutiveSignatureLoop {

            0% {
              clip-path: inset(0 100% 0 0);
              opacity: 1;
            }

            10% {
              clip-path: inset(0 72% 0 0);
              opacity: 1;
            }

            20% {
              clip-path: inset(0 36% 0 0);
              opacity: 1;
            }

            32%, 82% {
              clip-path: inset(0 0 0 0);
              opacity: 1;
            }

            94% {
              clip-path: inset(0 0 0 0);
              opacity: 0;
            }

            100% {
              clip-path: inset(0 100% 0 0);
              opacity: 0;
            }

          }


          /* ================================================== */
          /* SIGNATURE UNDERLINE LOOP                           */
          /* ================================================== */

          .em-executive-message-section
          .em-executive-signature-stroke {

            stroke-dasharray: 1;
            stroke-dashoffset: 1;

            animation: emExecutiveSignatureUnderlineLoop
              8s linear infinite !important;

            animation-timeline: auto !important;
            animation-delay: 0s !important;

          }

          @keyframes emExecutiveSignatureUnderlineLoop {

            0%, 32% {
              stroke-dashoffset: 1;
              opacity: 1;
            }

            44%, 82% {
              stroke-dashoffset: 0;
              opacity: 1;
            }

            94% {
              stroke-dashoffset: 0;
              opacity: 0;
            }

            100% {
              stroke-dashoffset: 1;
              opacity: 0;
            }

          }


          /* ================================================== */
          /* REDUCED MOTION SUPPORT                             */
          /* ================================================== */

          @media (prefers-reduced-motion: reduce) {

            .em-executive-message-section,
            .em-executive-message-section * {

              animation: none !important;
              transition: none !important;

            }

            .em-executive-message-section
            .em-executive-handwritten {

              clip-path: none !important;
              width: fit-content !important;
              opacity: 1 !important;

            }

            .em-executive-message-section
            .em-executive-signature-stroke {

              stroke-dashoffset: 0 !important;
              opacity: 1 !important;

            }

            .em-executive-message-profile:hover
            .em-executive-portrait-name {

              background-image: none;
              color: #f97316;
              -webkit-text-fill-color: #f97316;

            }

            .em-executive-focus-card:hover {

              transform: none;

            }

          }

        `}</style>

      )}

    </section>
  );
})}



{/* ============================================================ */}
{/* OUR LEADERSHIP APPROACH                                      */}
{/* ============================================================ */}

<section
  id="leadership-approach"
  className={`
    ${sectionSpacing}
    relative isolate scroll-mt-24 overflow-hidden
    bg-gradient-to-b from-white via-[#fffaf5] to-[#fff8f2]
  `}
>

  {/* ========================================================== */}
  {/* BACKGROUND DECORATIONS                                     */}
  {/* ========================================================== */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-orange-100/50 blur-[130px]"
  />

  <div
    aria-hidden="true"
    className="pointer-events-none absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-amber-100/50 blur-[130px]"
  />

  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full border-[35px] border-orange-200/20"
  />

  <div className={`${sectionContainer} relative`}>

    {/* ======================================================== */}
    {/* CENTERED SECTION HEADING                                 */}
    {/* ======================================================== */}

    <div className="mx-auto max-w-4xl text-center">

      {/* TOP LABEL */}

      <div className="mb-7 flex items-center justify-center gap-4">

        <span className="h-px w-10 bg-gradient-to-r from-transparent to-orange-400 sm:w-16" />

        <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-orange-500">
          The Way We Lead
        </p>

        <span className="h-px w-10 bg-gradient-to-l from-transparent to-orange-400 sm:w-16" />

      </div>

      {/* SECTION TITLE */}

      <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
        Our Leadership Approach
      </p>

      {/* MAIN HEADING */}

      <h2 className={`${sectionHeading} mt-5`}>

        How We{" "}

        <span className="text-orange-500">
          Move Forward.
        </span>

      </h2>

      {/* CENTERED ACCENT */}

      <div className="mt-6 flex items-center justify-center gap-2">

        <span className="h-[3px] w-4 rounded-full bg-orange-300" />

        <span className="h-[3px] w-14 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />

        <span className="h-[3px] w-4 rounded-full bg-orange-300" />

      </div>

      {/* SECTION DESCRIPTION */}

      <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-[17px]">
        Our leadership approach brings together clear direction,
        responsible decisions, consistent execution, and meaningful
        innovation to support the continued growth of EasyMaster.
      </p>

    </div>

    {/* ======================================================== */}
    {/* LEADERSHIP APPROACH CARDS                                */}
    {/* ======================================================== */}

    <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">

      {[
        {
          title: "Strategy",
          description:
            "A clear direction and purposeful decisions.",
          icon: Compass,
        },
        {
          title: "Responsibility",
          description:
            "Thoughtful financial and corporate practices.",
          icon: ShieldCheck,
        },
        {
          title: "Execution",
          description:
            "Turning plans into organized, consistent action.",
          icon: Settings,
        },
        {
          title: "Innovation",
          description:
            "Developing practical and meaningful digital solutions.",
          icon: Code2,
        },
      ].map((item, index) => {

        const Icon = item.icon;

        return (

          <article
            key={item.title}
            className="
              em-approach-card
              group relative isolate
              flex min-w-0 flex-col
              overflow-hidden
              rounded-[1.5rem]
              border border-orange-300/40
              p-6 text-white
              shadow-[0_18px_40px_-24px_rgba(249,115,22,0.45)]
              transition-all duration-500

              hover:-translate-y-2
              hover:shadow-[0_25px_50px_-20px_rgba(249,115,22,0.55)]

              motion-reduce:transform-none

              xl:p-7
            "
            style={{
              animationDelay: `${index * -3}s`,
            }}
          >

            {/* ================================================ */}
            {/* SUBTLE CONTRAST OVERLAY                          */}
            {/* ================================================ */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#431407]/30"
            />

            {/* ================================================ */}
            {/* SOFT BACKGROUND LIGHT                            */}
            {/* ================================================ */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5"
            />

            {/* ================================================ */}
            {/* EASYMASTER DOT PATTERN                           */}
            {/* ================================================ */}

            <div
              aria-hidden="true"
              className="em-approach-dots pointer-events-none absolute inset-0 opacity-25"
            />

            {/* ================================================ */}
            {/* FLOATING BACKGROUND RINGS                        */}
            {/* ================================================ */}

            <div
              aria-hidden="true"
              className="
                em-approach-ring
                pointer-events-none
                absolute -right-20 -top-20
                h-64 w-64 rounded-full
                border-[30px] border-white/15
              "
              style={{
                animationDelay: `${index * -2}s`,
              }}
            />

            <div
              aria-hidden="true"
              className="
                em-approach-ring
                pointer-events-none
                absolute -bottom-20 -left-20
                h-56 w-56 rounded-full
                border-[25px] border-white/10
              "
              style={{
                animationDelay: "-5s",
                animationDirection: "reverse",
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 right-3 h-32 w-32 rounded-full border border-white/25"
            />

            {/* ================================================ */}
            {/* HOVER SHINING EFFECT                             */}
            {/* ================================================ */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-y-0 -left-full
                w-1/2 -skew-x-12
                bg-gradient-to-r
                from-transparent
                via-white/25
                to-transparent
                transition-all duration-1000

                group-hover:left-[150%]
              "
            />

            {/* ================================================ */}
            {/* TOP — ICON & SMALL NUMBER                        */}
            {/* ================================================ */}

            <div className="relative flex items-start justify-between gap-4">

              {/* TRANSPARENT ICON GLASS CARD */}

              <div
                className="
                  flex h-16 w-16 shrink-0
                  items-center justify-center
                  rounded-2xl
                  border border-white/30
                  bg-white/10
                  text-white
                  shadow-sm
                  backdrop-blur-md
                  transition-all duration-500

                  group-hover:-translate-y-1
                  group-hover:border-white/50
                  group-hover:bg-white/25
                  group-hover:shadow-lg
                "
              >

                <Icon
                  aria-hidden="true"
                  size={30}
                  strokeWidth={1.7}
                  className="
                    opacity-70
                    transition-all duration-500

                    group-hover:opacity-100
                    group-hover:-rotate-6
                    group-hover:scale-110
                  "
                />

              </div>

              {/* SMALL NUMBER CARD */}

              <span
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-lg
                  border border-white/30
                  bg-white/10
                  text-xs font-extrabold
                  text-white/90
                  backdrop-blur-sm
                  transition-all duration-500

                  group-hover:border-white/50
                  group-hover:bg-white/25
                  group-hover:text-white
                "
              >
                {String(index + 1).padStart(2, "0")}
              </span>

            </div>

            {/* ================================================ */}
            {/* CARD TITLE — WHITE                               */}
            {/* ================================================ */}

            <h3
              className="
                relative mt-7
                text-2xl font-extrabold
                leading-tight
                tracking-[-0.035em]
                text-white
                drop-shadow-sm
              "
            >
              {item.title}
            </h3>

            {/* ================================================ */}
            {/* CARD DESCRIPTION — WHITE                         */}
            {/* ================================================ */}

            <p
              className="
                relative mt-3
                flex-1
                text-sm font-medium
                leading-7
                text-white
                drop-shadow-sm
              "
            >
              {item.description}
            </p>

            {/* ================================================ */}
            {/* ANIMATED BOTTOM ACCENT                           */}
            {/* ================================================ */}

            <div className="relative mt-7 flex items-center gap-2">

              <span
                className="
                  h-[3px] w-9
                  rounded-full bg-white
                  transition-all duration-500

                  group-hover:w-20
                "
              />

              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />

              <span className="h-px flex-1 bg-gradient-to-r from-white/40 to-transparent" />

            </div>

          </article>

        );

      })}

    </div>

    {/* ======================================================== */}
    {/* BOTTOM STATEMENT                                         */}
    {/* ======================================================== */}

    <div className="mt-12 flex items-center justify-center gap-5">

      <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-orange-300 sm:block" />

      <div className="group flex items-center gap-4">

        <div
          className="
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-full
            border border-orange-200
            bg-white
            transition-all duration-500

            group-hover:border-orange-500
            group-hover:bg-orange-500
          "
        >

          <span className="h-2.5 w-2.5 rotate-45 rounded-sm bg-orange-500 transition-all duration-500 group-hover:rotate-[135deg] group-hover:bg-white" />

        </div>

        <p className="text-center text-base font-extrabold tracking-[-0.025em] text-slate-950 sm:text-lg">

          Four principles.{" "}

          <span className="text-orange-500">
            One shared direction.
          </span>

        </p>

      </div>

      <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-orange-300 sm:block" />

    </div>

  </div>

  {/* ========================================================== */}
  {/* SECTION ANIMATIONS                                         */}
  {/* ========================================================== */}

  <style>{`

    /* ======================================================== */
    /* 01 — EASYMASTER FIVE COLOUR GRADIENT                     */
    /* ======================================================== */

    .em-approach-card {

  background-image: linear-gradient(
    125deg,
    #9C3B17 0%,
    #DA5413 25%,
    #F26D19 50%,
    #FA8935 75%,
    #EA9210 100%
  );

  background-size: 400% 400%;

  animation: emApproachGradient
    14s ease-in-out infinite;

}

@keyframes emApproachGradient {

  0%, 100% {
    background-position: 0% 0%;
  }

  25% {
    background-position: 100% 0%;
  }

  50% {
    background-position: 100% 100%;
  }

  75% {
    background-position: 0% 100%;
  }

}


    /* ======================================================== */
    /* 02 — EASYMASTER DOT PATTERN                              */
    /* ======================================================== */

    .em-approach-dots {

      background-image: radial-gradient(
        circle,
        rgba(255,255,255,0.9) 1.2px,
        transparent 1.2px
      );

      background-size: 15px 15px;

    }


    /* ======================================================== */
    /* 03 — FLOATING RINGS                                      */
    /* ======================================================== */

    .em-approach-ring {

      animation: emApproachRingFloat
        11s ease-in-out infinite;

    }

    @keyframes emApproachRingFloat {

      0%, 100% {

        transform: translate(0,0) scale(1);

      }

      50% {

        transform: translate(18px,-15px) scale(1.1);

      }

    }


    /* ======================================================== */
    /* 04 — REDUCED MOTION SUPPORT                              */
    /* ======================================================== */

    @media (prefers-reduced-motion: reduce) {

      .em-approach-card,
      .em-approach-card * {

        animation: none !important;
        transition: none !important;

      }

      .em-approach-card:hover {

        transform: none;

      }

      .em-approach-card:hover * {

        transform: none !important;

      }

    }

  `}</style>

</section>



{/* ============================================================ */}
{/* SHARED VISION — CURVED SPLIT & DUAL ANIMATION                 */}
{/* ============================================================ */}

<section
  id="leadership-shared-vision"
  className="
    relative isolate scroll-mt-24 overflow-hidden
    bg-gradient-to-br from-[#fffaf5] via-white to-white
  "
>

  {/* ========================================================== */}
  {/* LEFT BACKGROUND DECORATIONS                                */}
  {/* ========================================================== */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute -left-48 -top-48 h-[450px] w-[450px] rounded-full bg-orange-100/50 blur-[130px]"
  />

  <div
    aria-hidden="true"
    className="pointer-events-none absolute -bottom-48 -left-48 h-[400px] w-[400px] rounded-full border-[45px] border-orange-100/40"
  />

  {/* ========================================================== */}
  {/* DESKTOP — CURVED ORANGE BACKGROUND                         */}
  {/* ========================================================== */}

  <div
    aria-hidden="true"
    className="
      em-dual-vision-bg
      em-dual-vision-curve
      pointer-events-none absolute inset-y-0 right-0
      hidden w-[54%] overflow-hidden lg:block
    "
  >

    {/* DOT PATTERN */}

    <div className="em-dual-vision-dots absolute inset-0 opacity-20" />

    {/* FLOATING RINGS */}

    <div className="em-dual-vision-ring absolute -right-40 -top-48 h-[500px] w-[500px] rounded-full border-[50px] border-white/10" />

    <div
      className="em-dual-vision-ring absolute -bottom-40 left-10 h-[380px] w-[380px] rounded-full border-[40px] border-white/10"
      style={{
        animationDelay: "-5s",
        animationDirection: "reverse",
      }}
    />

    <div className="absolute -right-20 bottom-12 h-72 w-72 rounded-full border border-white/20" />

    {/* BACKGROUND SHINE */}

    <div className="em-dual-vision-shine absolute inset-y-0 -left-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

  </div>

  {/* ========================================================== */}
  {/* OUTER SPACING — MATCH OTHER SECTIONS                       */}
  {/* ========================================================== */}

  <div className="relative px-6 sm:px-8 lg:px-12">

    {/* ======================================================== */}
    {/* MAIN SECTION GRID                                        */}
    {/* ======================================================== */}

    <div
      className={`
        ${sectionContainer}
        relative grid items-center

        lg:grid-cols-[0.95fr_1.05fr]
        lg:gap-12 xl:gap-16
      `}
    >

      {/* ====================================================== */}
      {/* LEFT — SHARED VISION CONTENT                           */}
      {/* ====================================================== */}

      <div
        className="
          relative min-w-0
          py-10 sm:py-12
          lg:py-14 lg:pr-4
          xl:py-16
        "
      >

        {/* TOP LABEL */}

        <div className="mb-5 flex items-center gap-4">

          <span className="h-[3px] w-10 shrink-0 rounded-full bg-gradient-to-r from-[#DA5413] to-[#EA9210]" />

          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F26D19]">
            One Shared Direction
          </p>

          <span className="h-px min-w-4 flex-1 bg-gradient-to-r from-orange-200 to-transparent" />

        </div>

        {/* SECTION TITLE */}

        <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
          Our Shared Vision
        </p>

        {/* BACKGROUND QUOTATION MARK */}

        <Quote
          aria-hidden="true"
          strokeWidth={0.8}
          className="
            pointer-events-none absolute
            right-0 top-[22%]
            h-40 w-40
            text-orange-500/[0.045]
            sm:h-56 sm:w-56
          "
        />

        {/* ==================================================== */}
        {/* MAIN HEADING                                         */}
        {/* ==================================================== */}

        <h2
          className="
            relative mt-5
            text-4xl font-extrabold
            leading-[1.12]
            tracking-[-0.045em]
            text-slate-950

            sm:text-5xl
            lg:text-[48px]
            xl:text-[56px]
          "
        >

          Different Perspectives.

          <span className="mt-2 block text-[#F26D19]">
            One Shared Vision.
          </span>

        </h2>

        {/* ANIMATED ACCENT */}

        <div className="mt-5 flex items-center gap-2">

          <span className="em-dual-vision-accent h-[3px] w-14 rounded-full bg-gradient-to-r from-[#DA5413] to-[#EA9210]" />

          <span className="h-1.5 w-1.5 rounded-full bg-orange-300" />

          <span className="h-px w-20 bg-orange-200" />

        </div>

        {/* DESCRIPTION */}

        <p className="relative mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-[17px] sm:leading-9">
          United by purpose, guided by responsibility,
          and committed to building the next chapter of EasyMaster.
        </p>

        {/* BRAND SIGN-OFF */}

        <div className="mt-7 flex items-center gap-3 border-t border-orange-100 pt-5">

          <span className="em-dual-vision-brand-dot h-2 w-2 shrink-0 rounded-full bg-[#F26D19]" />

          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F26D19] sm:text-[11px]">
            EasyMaster Leadership
          </p>

        </div>

      </div>

      {/* ====================================================== */}
      {/* RIGHT — DUAL ANIMATION AREA                            */}
      {/* ====================================================== */}

      <div
        className="
          relative isolate min-w-0
          -mx-6 overflow-hidden

          px-5 py-9

          sm:-mx-8 sm:px-8 sm:py-10

          lg:mx-0 lg:overflow-visible
          lg:py-10 lg:pl-4 lg:pr-0

          xl:py-12 xl:pl-6
        "
      >

        {/* ==================================================== */}
        {/* MOBILE & TABLET ORANGE BACKGROUND                    */}
        {/* ==================================================== */}

        <div
          aria-hidden="true"
          className="
            em-dual-vision-bg
            pointer-events-none
            absolute inset-0 -z-10
            overflow-hidden rounded-t-[2.5rem]
            lg:hidden
          "
        >

          <div className="em-dual-vision-dots absolute inset-0 opacity-20" />

          <div className="em-dual-vision-ring absolute -right-24 -top-32 h-80 w-80 rounded-full border-[35px] border-white/10" />

          <div className="em-dual-vision-ring absolute -bottom-32 -left-24 h-80 w-80 rounded-full border-[35px] border-white/10" />

          <div className="em-dual-vision-shine absolute inset-y-0 -left-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        </div>

        {/* ==================================================== */}
        {/* ANIMATION TOP LABEL                                  */}
        {/* ==================================================== */}

        <div className="relative mx-auto mb-5 flex max-w-xl items-center justify-center gap-4">

          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/50" />

          <p
            className="
              text-center text-xs
              font-extrabold uppercase
              tracking-[0.18em] text-white
              sm:text-sm xl:text-[15px]
            "
          >
            Leadership in Motion
          </p>

          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/50" />

        </div>

        {/* ==================================================== */}
        {/* ANIMATION VIEWPORT                                   */}
        {/* ==================================================== */}

        <div className="relative mx-auto w-full max-w-[600px]">

          <svg
            viewBox="0 0 540 400"
            role="img"
            aria-labelledby="emDualVisionTitle"
            className="em-dual-vision-svg relative h-auto w-full overflow-visible"
          >

            <title id="emDualVisionTitle">
              Leadership principles unite into a shared vision,
              followed by an illustration of alignment,
              action and growth.
            </title>

            {/* ================================================== */}
            {/* SVG DEFINITIONS                                    */}
            {/* ================================================== */}

            <defs>

              {/* EASYMASTER OFFICIAL COLOUR PALETTE */}

              <linearGradient
                id="emDualVisionGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#9C3B17" />
                <stop offset="25%" stopColor="#DA5413" />
                <stop offset="50%" stopColor="#F26D19" />
                <stop offset="75%" stopColor="#FA8935" />
                <stop offset="100%" stopColor="#EA9210" />
              </linearGradient>

              {/* GROWTH BAR GRADIENT */}

              <linearGradient
                id="emDualGrowthGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >

                <stop
                  offset="0%"
                  stopColor="#ffffff"
                  stopOpacity="0.35"
                />

                <stop
                  offset="100%"
                  stopColor="#ffffff"
                  stopOpacity="0.06"
                />

              </linearGradient>

            </defs>

            {/* ================================================== */}
            {/* ANIMATION 01 — VISION FLOW                         */}
            {/* ================================================== */}

            <g className="em-dual-scene-one">

              {/* ANIMATION TITLE */}

              <text
                x="270"
                y="28"
                textAnchor="middle"
                fontSize="16"
                fontWeight="800"
                letterSpacing="1.8"
                fill="white"
              >
                CONNECTED BY PURPOSE
              </text>

              {/* FOUR LEADERSHIP PRINCIPLES */}

              {[
                {
                  title: "Strategy",
                  y: 90,
                  path: "M180 90 H205 C255 90 245 205 290 205",
                },
                {
                  title: "Responsibility",
                  y: 160,
                  path: "M180 160 H205 C255 160 255 205 290 205",
                },
                {
                  title: "Execution",
                  y: 250,
                  path: "M180 250 H205 C255 250 255 205 290 205",
                },
                {
                  title: "Innovation",
                  y: 320,
                  path: "M180 320 H205 C255 320 245 205 290 205",
                },
              ].map((item, index) => (

                <g key={item.title}>

                  {/* PRINCIPLE NUMBER */}

                  <text
                    x="10"
                    y={item.y - 15}
                    fontSize="12"
                    fontWeight="700"
                    letterSpacing="1.5"
                    fill="white"
                    opacity="0.8"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </text>

                  {/* PRINCIPLE NAME */}

                  <text
                    x="10"
                    y={item.y + 9}
                    fontSize="19"
                    fontWeight="800"
                    fill="white"
                    letterSpacing="-0.5"
                  >
                    {item.title}
                  </text>

                  {/* STATIC CONNECTION PATH */}

                  <path
                    d={item.path}
                    fill="none"
                    stroke="white"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {/* SOURCE POINT OUTLINE */}

                  <circle
                    cx="180"
                    cy={item.y}
                    r="10"
                    fill="white"
                    fillOpacity="0.08"
                    stroke="white"
                    strokeOpacity="0.4"
                  />

                  {/* SOURCE POINT */}

                  <circle
                    cx="180"
                    cy={item.y}
                    r="4.5"
                    fill="white"
                  />

                  {/* GLOWING FLOW SIGNAL */}

                  <path
                    d={item.path}
                    pathLength="100"
                    fill="none"
                    stroke="white"
                    strokeWidth="11"
                    strokeOpacity="0.16"
                    strokeLinecap="round"
                    className="em-dual-flow-signal"
                    style={{
                      animationDelay: `${index * 0.1}s`,
                    }}
                  />

                  {/* MAIN FLOW SIGNAL */}

                  <path
                    d={item.path}
                    pathLength="100"
                    fill="none"
                    stroke="white"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    className="em-dual-flow-signal"
                    style={{
                      animationDelay: `${index * 0.1}s`,
                    }}
                  />

                </g>

              ))}

              {/* ================================================= */}
              {/* FORWARD CONNECTION                                */}
              {/* ================================================= */}

              <path
                d="M430 205 H525"
                fill="none"
                stroke="white"
                strokeOpacity="0.35"
                strokeWidth="2"
              />

              {/* OUTGOING SIGNAL */}

              <path
                d="M430 205 H525"
                pathLength="100"
                fill="none"
                stroke="white"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="em-dual-flow-output"
              />

              {/* FORWARD ARROW */}

              <path
                d="M514 194 L525 205 L514 216"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="em-dual-flow-arrow"
              />

              {/* FORWARD LABEL */}

              <text
                x="478"
                y="237"
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                letterSpacing="1.2"
                fill="white"
              >
                FORWARD
              </text>

              {/* ================================================= */}
              {/* CENTRAL SHARED VISION PULSE                       */}
              {/* ================================================= */}

              <circle
                cx="360"
                cy="205"
                r="70"
                fill="none"
                stroke="white"
                strokeWidth="2"
                className="em-dual-flow-pulse"
              />

              <circle
                cx="360"
                cy="205"
                r="70"
                fill="none"
                stroke="white"
                strokeWidth="1.2"
                className="em-dual-flow-pulse"
                style={{
                  animationDelay: "0.35s",
                }}
              />

              {/* OUTER GLASS RING */}

              <circle
                cx="360"
                cy="205"
                r="70"
                fill="white"
                fillOpacity="0.1"
                stroke="white"
                strokeOpacity="0.35"
              />

              {/* SECOND OUTER RING */}

              <circle
                cx="360"
                cy="205"
                r="63"
                fill="none"
                stroke="white"
                strokeOpacity="0.22"
              />

              {/* MAIN VISION CIRCLE */}

              <circle
                cx="360"
                cy="205"
                r="57"
                fill="#9C3B17"
                stroke="white"
                strokeOpacity="0.7"
                strokeWidth="1.5"
              />

              <circle
                cx="360"
                cy="205"
                r="55"
                fill="url(#emDualVisionGradient)"
                opacity="0.35"
              />

              {/* CENTRAL COMPASS ICON */}

              <g
                transform="translate(347 164)"
                fill="none"
                stroke="white"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >

                <circle cx="13" cy="13" r="12" />

                <path d="M18 8 L15 15 L8 18 L11 11 Z" />

              </g>

              {/* CENTRAL TEXT */}

              <text
                x="360"
                y="211"
                textAnchor="middle"
                fontSize="20"
                fontWeight="800"
                letterSpacing="-0.5"
                fill="white"
              >
                Shared
              </text>

              <text
                x="360"
                y="235"
                textAnchor="middle"
                fontSize="20"
                fontWeight="800"
                letterSpacing="-0.5"
                fill="white"
              >
                Vision
              </text>

              {/* ANIMATION BOTTOM LABEL */}

              <text
                x="270"
                y="378"
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                letterSpacing="1.2"
                fill="white"
              >
                FOUR PRINCIPLES · ONE DIRECTION
              </text>

            </g>

            {/* ================================================== */}
            {/* ANIMATION 02 — LEADERSHIP GROWTH                    */}
            {/* ================================================== */}

            <g className="em-dual-scene-two">

              {/* ANIMATION TITLE */}

              <text
                x="270"
                y="28"
                textAnchor="middle"
                fontSize="16"
                fontWeight="800"
                letterSpacing="1.8"
                fill="white"
              >
                FROM VISION TO PROGRESS
              </text>

              {/* SUBTLE GRID LINES */}

              {[100, 150, 200, 250].map((y) => (

                <path
                  key={y}
                  d={`M30 ${y} H510`}
                  fill="none"
                  stroke="white"
                  strokeOpacity="0.15"
                  strokeDasharray="5 7"
                />

              ))}

              {/* BOTTOM BASE LINE */}

              <path
                d="M30 310 H510"
                fill="none"
                stroke="white"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />

              {/* ================================================ */}
              {/* STEP 01 — ALIGN                                  */}
              {/* ================================================ */}

              <rect
                x="45"
                y="235"
                width="120"
                height="75"
                rx="12"
                fill="url(#emDualGrowthGradient)"
                stroke="white"
                strokeOpacity="0.45"
                className="em-dual-growth-bar em-dual-growth-bar-one"
              />

              {/* STEP 01 ICON */}

              <g
                transform="translate(90 257)"
                fill="none"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >

                <g className="em-dual-growth-icon-one">

                  <circle cx="15" cy="15" r="13" />

                  <circle cx="15" cy="15" r="7" />

                  <circle cx="15" cy="15" r="2" />

                </g>

              </g>

              {/* ================================================ */}
              {/* STEP 02 — ACT                                    */}
              {/* ================================================ */}

              <rect
                x="210"
                y="165"
                width="120"
                height="145"
                rx="12"
                fill="url(#emDualGrowthGradient)"
                stroke="white"
                strokeOpacity="0.45"
                className="em-dual-growth-bar em-dual-growth-bar-two"
              />

              {/* STEP 02 ICON */}

              <g
                transform="translate(255 220)"
                fill="none"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >

                <g className="em-dual-growth-icon-two">

                  <path d="M16 2 L5 16 H14 L12 29 L26 12 H16 Z" />

                </g>

              </g>

              {/* ================================================ */}
              {/* STEP 03 — GROW                                   */}
              {/* ================================================ */}

              <rect
                x="375"
                y="90"
                width="120"
                height="220"
                rx="12"
                fill="url(#emDualGrowthGradient)"
                stroke="white"
                strokeOpacity="0.45"
                className="em-dual-growth-bar em-dual-growth-bar-three"
              />

              {/* STEP 03 ICON */}

              <g
                transform="translate(420 184)"
                fill="none"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >

                <g className="em-dual-growth-icon-three">

                  <path d="M3 25 L12 15 L19 20 L28 5" />

                  <path d="M20 5 H28 V13" />

                </g>

              </g>

              {/* ================================================ */}
              {/* STATIC GROWTH PATH                               */}
              {/* ================================================ */}

              <path
                d="
                  M105 235
                  C175 235 200 165 270 165
                  S365 90 435 90
                  L500 52
                "
                fill="none"
                stroke="white"
                strokeOpacity="0.2"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* ANIMATED GROWTH PATH */}

              <path
                d="
                  M105 235
                  C175 235 200 165 270 165
                  S365 90 435 90
                  L500 52
                "
                pathLength="100"
                fill="none"
                stroke="white"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="em-dual-growth-path"
              />

              {/* GROWTH ARROW HEAD */}

              <path
                d="M485 52 H500 V67"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="em-dual-growth-arrow"
              />

              {/* STEP POINTS */}

              <circle
                cx="105"
                cy="235"
                r="6"
                fill="white"
                className="em-dual-growth-icon-one"
              />

              <circle
                cx="270"
                cy="165"
                r="6"
                fill="white"
                className="em-dual-growth-icon-two"
              />

              <circle
                cx="435"
                cy="90"
                r="6"
                fill="white"
                className="em-dual-growth-icon-three"
              />

              {/* GROWTH STEP LABELS */}

              {[
                { title: "Align", x: 105 },
                { title: "Act", x: 270 },
                { title: "Grow", x: 435 },
              ].map((item) => (

                <text
                  key={item.title}
                  x={item.x}
                  y="343"
                  textAnchor="middle"
                  fontSize="23"
                  fontWeight="800"
                  letterSpacing="-0.5"
                  fill="white"
                >
                  {item.title}
                </text>

              ))}

              {/* ANIMATION BOTTOM LABEL */}

              <text
                x="270"
                y="378"
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                letterSpacing="1"
                fill="white"
              >
                SHARED PURPOSE · CONTINUOUS PROGRESS
              </text>

            </g>

          </svg>

        </div>

        {/* ==================================================== */}
        {/* ANIMATION INDICATORS                                 */}
        {/* ==================================================== */}

        <div
          aria-hidden="true"
          className="relative mt-3 flex items-center justify-center gap-2.5"
        >

          {/* ANIMATION 01 INDICATOR */}

          <span className="relative h-[5px] w-9 overflow-hidden rounded-full bg-white/25">

            <span className="em-dual-indicator-one absolute inset-0 rounded-full bg-white" />

          </span>

          {/* ANIMATION 02 INDICATOR */}

          <span className="relative h-[5px] w-9 overflow-hidden rounded-full bg-white/25">

            <span className="em-dual-indicator-two absolute inset-0 rounded-full bg-white" />

          </span>

        </div>

        {/* ==================================================== */}
        {/* BOTTOM BRAND LABEL                                   */}
        {/* ==================================================== */}

        <div className="relative mt-5 flex items-center justify-center gap-3">

          <span className="h-px w-10 bg-gradient-to-r from-transparent to-white/40 sm:w-14" />

          <p
            className="
              text-center text-[11px]
              font-extrabold uppercase
              tracking-[0.18em] text-white/90
              sm:text-xs xl:text-[13px]
            "
          >
            EasyMaster IT Solutions
          </p>

          <span className="h-px w-10 bg-gradient-to-l from-transparent to-white/40 sm:w-14" />

        </div>

      </div>

    </div>

  </div>

  {/* ========================================================== */}
  {/* SECTION ANIMATIONS                                         */}
  {/* ========================================================== */}

  <style>{`

    /* ======================================================== */
    /* 01 — CURVED ORANGE BACKGROUND                            */
    /* ======================================================== */

    .em-dual-vision-curve {
      border-radius: 28% 0 0 28% / 50% 0 0 50%;
    }

    .em-dual-vision-bg {

      background-color: #DA5413;

      background-image: linear-gradient(
        125deg,
        #9C3B17 0%,
        #DA5413 25%,
        #F26D19 50%,
        #FA8935 75%,
        #EA9210 100%
      );

      background-size: 400% 400%;

      animation:
        emDualVisionBackground 16s ease-in-out infinite;

    }

    .em-dual-vision-bg::before {

      content: "";
      position: absolute;
      inset: 0;
      background: rgba(67,20,7,0.40);
      pointer-events: none;

    }

    @keyframes emDualVisionBackground {

      0%, 100% {
        background-position: 0% 0%;
      }

      25% {
        background-position: 100% 0%;
      }

      50% {
        background-position: 100% 100%;
      }

      75% {
        background-position: 0% 100%;
      }

    }


    /* ======================================================== */
    /* 02 — DOT PATTERN                                         */
    /* ======================================================== */

    .em-dual-vision-dots {

      background-image: radial-gradient(
        circle,
        rgba(255,255,255,0.9) 1.2px,
        transparent 1.2px
      );

      background-size: 17px 17px;

    }


    /* ======================================================== */
    /* 03 — BACKGROUND FLOATING RINGS                           */
    /* ======================================================== */

    .em-dual-vision-ring {

      animation:
        emDualVisionRingFloat 12s ease-in-out infinite;

    }

    @keyframes emDualVisionRingFloat {

      0%, 100% {
        transform: translate(0,0) scale(1);
      }

      50% {
        transform: translate(20px,-15px) scale(1.08);
      }

    }


    /* ======================================================== */
    /* 04 — BACKGROUND SHINE                                    */
    /* ======================================================== */

    .em-dual-vision-shine {

      animation:
        emDualVisionShine 10s ease-in-out infinite;

    }

    @keyframes emDualVisionShine {

      0%, 35% {
        left: -100%;
      }

      80%, 100% {
        left: 150%;
      }

    }


    /* ======================================================== */
    /* 05 — SCENE SWITCHING — 12 SECOND LOOP                    */
    /* ======================================================== */

    .em-dual-scene-one,
    .em-dual-indicator-one {

      animation:
        emDualSceneOne 12s linear infinite;

    }

    .em-dual-scene-two,
    .em-dual-indicator-two {

      opacity: 0;

      animation:
        emDualSceneTwo 12s linear infinite;

    }

    @keyframes emDualSceneOne {

      0% {
        opacity: 0;
      }

      4%, 42% {
        opacity: 1;
      }

      48%, 100% {
        opacity: 0;
      }

    }

    @keyframes emDualSceneTwo {

      0%, 48% {
        opacity: 0;
      }

      54%, 94% {
        opacity: 1;
      }

      100% {
        opacity: 0;
      }

    }


    /* ======================================================== */
    /* 06 — ANIMATION 01: INCOMING FLOW SIGNAL                  */
    /* ======================================================== */

    .em-dual-flow-signal {

      stroke-dasharray: 13 100;
      stroke-dashoffset: 13;
      opacity: 0;

      animation:
        emDualFlowSignal 12s linear infinite;

    }

    @keyframes emDualFlowSignal {

      0%, 5% {
        stroke-dashoffset: 13;
        opacity: 0;
      }

      8% {
        opacity: 1;
      }

      25% {
        stroke-dashoffset: -100;
        opacity: 1;
      }

      28%, 100% {
        stroke-dashoffset: -100;
        opacity: 0;
      }

    }


    /* ======================================================== */
    /* 07 — ANIMATION 01: CENTRAL PULSE                         */
    /* ======================================================== */

    .em-dual-flow-pulse {

      transform-box: fill-box;
      transform-origin: center;
      opacity: 0;

      animation:
        emDualFlowPulse 12s ease-out infinite;

    }

    @keyframes emDualFlowPulse {

      0%, 20% {
        transform: scale(1);
        opacity: 0;
      }

      25% {
        opacity: 0.7;
      }

      40%, 100% {
        transform: scale(1.65);
        opacity: 0;
      }

    }


    /* ======================================================== */
    /* 08 — ANIMATION 01: OUTGOING SIGNAL                       */
    /* ======================================================== */

    .em-dual-flow-output {

      stroke-dasharray: 18 100;
      stroke-dashoffset: 18;
      opacity: 0;

      animation:
        emDualFlowOutput 12s linear infinite;

    }

    @keyframes emDualFlowOutput {

      0%, 24% {
        stroke-dashoffset: 18;
        opacity: 0;
      }

      27% {
        opacity: 1;
      }

      39% {
        stroke-dashoffset: -100;
        opacity: 1;
      }

      42%, 100% {
        stroke-dashoffset: -100;
        opacity: 0;
      }

    }


    /* ======================================================== */
    /* 09 — ANIMATION 01: FORWARD ARROW                         */
    /* ======================================================== */

    .em-dual-flow-arrow {

      animation:
        emDualFlowArrow 12s ease-in-out infinite;

    }

    @keyframes emDualFlowArrow {

      0%, 32%, 100% {
        transform: translateX(0);
        opacity: 0.6;
      }

      39% {
        transform: translateX(5px);
        opacity: 1;
      }

      45% {
        transform: translateX(0);
        opacity: 0.6;
      }

    }


    /* ======================================================== */
    /* 10 — ANIMATION 02: GROWING BARS                          */
    /* ======================================================== */

    .em-dual-growth-bar {

      transform-box: fill-box;
      transform-origin: center bottom;

    }

    .em-dual-growth-bar-one {

      animation:
        emDualGrowthBarOne 12s ease-in-out infinite;

    }

    .em-dual-growth-bar-two {

      animation:
        emDualGrowthBarTwo 12s ease-in-out infinite;

    }

    .em-dual-growth-bar-three {

      animation:
        emDualGrowthBarThree 12s ease-in-out infinite;

    }

    @keyframes emDualGrowthBarOne {

      0%, 54% {
        transform: scaleY(0);
      }

      65%, 100% {
        transform: scaleY(1);
      }

    }

    @keyframes emDualGrowthBarTwo {

      0%, 61% {
        transform: scaleY(0);
      }

      73%, 100% {
        transform: scaleY(1);
      }

    }

    @keyframes emDualGrowthBarThree {

      0%, 69% {
        transform: scaleY(0);
      }

      82%, 100% {
        transform: scaleY(1);
      }

    }


    /* ======================================================== */
    /* 11 — ANIMATION 02: DRAWING GROWTH PATH                   */
    /* ======================================================== */

    .em-dual-growth-path {

      stroke-dasharray: 100;
      stroke-dashoffset: 100;

      animation:
        emDualGrowthPath 12s ease-in-out infinite;

    }

    @keyframes emDualGrowthPath {

      0%, 55% {
        stroke-dashoffset: 100;
      }

      82%, 100% {
        stroke-dashoffset: 0;
      }

    }


    /* ======================================================== */
    /* 12 — ANIMATION 02: ICON APPEARANCE                       */
    /* ======================================================== */

    .em-dual-growth-icon-one {

      animation:
        emDualGrowthIconOne 12s linear infinite;

    }

    .em-dual-growth-icon-two {

      animation:
        emDualGrowthIconTwo 12s linear infinite;

    }

    .em-dual-growth-icon-three {

      animation:
        emDualGrowthIconThree 12s linear infinite;

    }

    @keyframes emDualGrowthIconOne {

      0%, 61% {
        opacity: 0;
      }

      66%, 100% {
        opacity: 1;
      }

    }

    @keyframes emDualGrowthIconTwo {

      0%, 69% {
        opacity: 0;
      }

      74%, 100% {
        opacity: 1;
      }

    }

    @keyframes emDualGrowthIconThree {

      0%, 78% {
        opacity: 0;
      }

      83%, 100% {
        opacity: 1;
      }

    }


    /* ======================================================== */
    /* 13 — ANIMATION 02: GROWTH ARROW                          */
    /* ======================================================== */

    .em-dual-growth-arrow {

      animation:
        emDualGrowthArrow 12s ease-in-out infinite;

    }

    @keyframes emDualGrowthArrow {

      0%, 81% {
        opacity: 0;
        transform: translate(-5px,5px);
      }

      87%, 100% {
        opacity: 1;
        transform: translate(0,0);
      }

    }


    /* ======================================================== */
    /* 14 — LEFT CONTENT ACCENT                                 */
    /* ======================================================== */

    .em-dual-vision-accent {

      animation:
        emDualVisionAccent 5s ease-in-out infinite;

    }

    @keyframes emDualVisionAccent {

      0%, 100% {
        width: 56px;
      }

      50% {
        width: 90px;
      }

    }


    /* ======================================================== */
    /* 15 — BRAND DOT PULSE                                     */
    /* ======================================================== */

    .em-dual-vision-brand-dot {

      animation:
        emDualVisionBrandPulse 3s ease-in-out infinite;

    }

    @keyframes emDualVisionBrandPulse {

      0%, 100% {
        box-shadow: 0 0 0 0 rgba(242,109,25,0.35);
      }

      50% {
        box-shadow: 0 0 0 7px rgba(242,109,25,0);
      }

    }


    /* ======================================================== */
    /* 16 — SVG TEXT RENDERING                                  */
    /* ======================================================== */

    .em-dual-vision-svg text {

      text-rendering: optimizeLegibility;

    }


    /* ======================================================== */
    /* 17 — REDUCED MOTION SUPPORT                              */
    /* ======================================================== */

    @media (prefers-reduced-motion: reduce) {

      #leadership-shared-vision,
      #leadership-shared-vision * {

        animation: none !important;
        transition: none !important;

      }

      .em-dual-scene-one,
      .em-dual-indicator-one {

        opacity: 1 !important;

      }

      .em-dual-scene-two,
      .em-dual-indicator-two,
      .em-dual-flow-signal,
      .em-dual-flow-pulse,
      .em-dual-flow-output {

        opacity: 0 !important;

      }

    }

  `}</style>

</section>


      {/* ============================================================ */}
{/* 09 — FINAL LEADERSHIP CTA                                   */}
{/* ============================================================ */}

<section
  id="leadership-final-cta"
  className="
    em-leadership-cta
    relative isolate
    left-1/2 w-screen -translate-x-1/2
    overflow-hidden
    py-20 text-white
    lg:py-24
  "
  style={{
    backgroundImage:
      "linear-gradient(120deg, #9C3B17, #DA5413, #F26D19, #FA8935, #EA9210, #9C3B17)",
    backgroundSize: "500% 500%",
    animation: "emLeadershipCtaGradient 16s ease-in-out infinite",
  }}
>

  {/* ========================================================== */}
  {/* BACKGROUND DECORATIONS                                     */}
  {/* ========================================================== */}

  {/* CONTRAST OVERLAY */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-[#431407]/30"
  />

  {/* TOP RIGHT CIRCLE */}

  <div
    aria-hidden="true"
    className="
      em-leadership-cta-ring
      pointer-events-none absolute
      -right-20 -top-24
      h-72 w-72 rounded-full
      border-[45px] border-white/10
    "
  />

  {/* BOTTOM CIRCLE */}

  <div
    aria-hidden="true"
    className="
      em-leadership-cta-ring
      pointer-events-none absolute
      -bottom-36 left-[28%]
      h-80 w-80 rounded-full
      border-[45px] border-white/10
    "
    style={{
      animationDelay: "-5s",
      animationDirection: "reverse",
    }}
  />

  {/* SOFT BACKGROUND GLOW */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute left-[10%] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-white/[0.06] blur-[100px]"
  />

  {/* DOTTED TEXTURE */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 opacity-[0.12]"
    style={{
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
      backgroundSize: "16px 16px",
    }}
  />

  {/* BACKGROUND SHINE */}

  <div
    aria-hidden="true"
    className="
      em-leadership-cta-shine
      pointer-events-none absolute
      inset-y-0 -left-full
      w-1/3 -skew-x-12
      bg-gradient-to-r
      from-transparent via-white/10 to-transparent
    "
  />

  {/* ========================================================== */}
  {/* MAIN CONTENT                                               */}
  {/* ========================================================== */}

  <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

    <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">

      {/* ====================================================== */}
      {/* LEFT — CTA CONTENT                                     */}
      {/* ====================================================== */}

      <div className="max-w-4xl">

        {/* TOP LABEL */}

        <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/80">
          Leadership Into Action
        </p>

        {/* MAIN HEADING */}

        <h2
          className="
            mt-5 max-w-4xl
            text-4xl font-extrabold
            leading-[1.03]
            tracking-[-0.045em]
            text-white

            sm:text-5xl
            lg:text-[62px]
          "
        >

          Great Leadership.

          <span className="em-leadership-cta-heading mt-1 block pb-2">
            Meaningful Progress.
          </span>

        </h2>

        {/* DESCRIPTION */}

        <p className="mt-7 max-w-2xl text-sm leading-7 text-white/90 sm:text-base sm:leading-8">

          Discover our journey and the people who help bring
          our vision to life.

        </p>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/90 sm:text-base sm:leading-8">

          Explore the people, perspectives, and shared purpose
          behind the continued journey of EasyMaster IT Solutions.

        </p>

        {/* ANIMATED ACCENT */}

        <div className="mt-8 flex items-center gap-3">

          <div className="em-leadership-cta-accent h-[3px] w-14 rounded-full bg-white" />

          <div className="h-px w-24 bg-white/35" />

        </div>

      </div>

      {/* ====================================================== */}
      {/* RIGHT — CTA BUTTONS                                    */}
      {/* ====================================================== */}

      <div className="flex flex-col gap-3 sm:flex-row lg:min-w-[240px] lg:flex-col">

        {/* ==================================================== */}
        {/* BUTTON 01 — MEET OUR TEAM                           */}
        {/* ==================================================== */}

        <Link
          href="/company/team"
          className="
            group relative isolate
            inline-flex items-center justify-center
            gap-3 overflow-hidden
            rounded-full
            border border-white
            bg-white px-7 py-4
            text-sm font-bold
            text-[#9C3B17]
            shadow-[0_12px_30px_-15px_rgba(0,0,0,0.35)]
            transition-all duration-300

            hover:-translate-y-1
            hover:bg-orange-50
            hover:shadow-[0_18px_35px_-14px_rgba(0,0,0,0.35)]

            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-white

            motion-reduce:transform-none
          "
        >

          {/* BUTTON SHINE */}

          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-y-0 -left-full
              w-1/2 -skew-x-12
              bg-gradient-to-r
              from-transparent via-orange-200/60 to-transparent
              transition-all duration-700

              group-hover:left-[150%]
            "
          />

          <span className="relative">
            Meet Our Team
          </span>

          <Users
            aria-hidden="true"
            size={18}
            strokeWidth={1.9}
            className="
              relative transition-transform duration-300
              group-hover:scale-110
            "
          />

        </Link>

        {/* ==================================================== */}
        {/* BUTTON 02 — EXPLORE OUR STORY                       */}
        {/* ==================================================== */}

        <Link
          href="/company/story"
          className="
            group relative isolate
            inline-flex items-center justify-center
            gap-3 overflow-hidden
            rounded-full
            border border-white/45
            bg-white/[0.08]
            px-7 py-4
            text-sm font-bold text-white
            backdrop-blur-sm
            transition-all duration-300

            hover:-translate-y-1
            hover:border-white
            hover:bg-white/15

            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-white

            motion-reduce:transform-none
          "
        >

          {/* BUTTON SHINE */}

          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-y-0 -left-full
              w-1/2 -skew-x-12
              bg-gradient-to-r
              from-transparent via-white/30 to-transparent
              transition-all duration-700

              group-hover:left-[150%]
            "
          />

          <span className="relative">
            Explore Our Story
          </span>

          <ArrowRight
            aria-hidden="true"
            size={18}
            strokeWidth={2}
            className="
              relative transition-transform duration-300
              group-hover:translate-x-1
            "
          />

        </Link>

      </div>

    </div>

    {/* ======================================================== */}
    {/* BOTTOM BRAND STATEMENT                                   */}
    {/* ======================================================== */}

    <div className="mt-14 flex items-center gap-4">

      <div className="h-px flex-1 bg-white/25" />

      <p className="text-center text-[10px] font-bold uppercase tracking-[0.22em] text-white/85">

        Leadership • Unity • Progress

      </p>

      <div className="h-px flex-1 bg-white/25" />

    </div>

  </div>

  {/* ========================================================== */}
  {/* SECTION ANIMATIONS                                         */}
  {/* ========================================================== */}

  <style>{`

    /* ======================================================== */
    /* FIVE COLOUR GRADIENT ANIMATION                           */
    /* ======================================================== */

    @keyframes emLeadershipCtaGradient {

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


    /* ======================================================== */
    /* FLOATING BACKGROUND RINGS                                */
    /* ======================================================== */

    .em-leadership-cta-ring {

      animation:
        emLeadershipCtaRingFloat 12s ease-in-out infinite;

    }

    @keyframes emLeadershipCtaRingFloat {

      0%, 100% {
        transform: translate(0,0) scale(1);
      }

      50% {
        transform: translate(20px,-15px) scale(1.08);
      }

    }


    /* ======================================================== */
    /* BACKGROUND SHINE                                         */
    /* ======================================================== */

    .em-leadership-cta-shine {

      animation:
        emLeadershipCtaShine 10s ease-in-out infinite;

    }

    @keyframes emLeadershipCtaShine {

      0%, 35% {
        left: -100%;
      }

      80%, 100% {
        left: 150%;
      }

    }


    /* ======================================================== */
    /* HEADING SHINE                                            */
    /* ======================================================== */

    .em-leadership-cta-heading {

      background-image: linear-gradient(
        110deg,
        #ffffff 0%,
        #ffffff 35%,
        #ffedd5 43%,
        #ffffff 50%,
        #ffedd5 57%,
        #ffffff 65%,
        #ffffff 100%
      );

      background-size: 300% 100%;
      background-clip: text;
      -webkit-background-clip: text;

      color: transparent;
      -webkit-text-fill-color: transparent;

      animation:
        emLeadershipCtaHeadingShine 6s ease-in-out infinite;

    }

    @keyframes emLeadershipCtaHeadingShine {

      0%, 15% {
        background-position: 100% center;
      }

      65%, 100% {
        background-position: 0% center;
      }

    }


    /* ======================================================== */
    /* ACCENT LINE ANIMATION                                    */
    /* ======================================================== */

    .em-leadership-cta-accent {

      animation:
        emLeadershipCtaAccent 5s ease-in-out infinite;

    }

    @keyframes emLeadershipCtaAccent {

      0%, 100% {
        width: 56px;
      }

      50% {
        width: 90px;
      }

    }


    /* ======================================================== */
    /* REDUCED MOTION SUPPORT                                   */
    /* ======================================================== */

    @media (prefers-reduced-motion: reduce) {

      #leadership-final-cta,
      #leadership-final-cta * {

        animation: none !important;
        transition: none !important;

      }

      .em-leadership-cta-heading {

        background-image: none;
        color: white;
        -webkit-text-fill-color: white;

      }

      #leadership-final-cta a:hover,
      #leadership-final-cta a:hover * {

        transform: none !important;

      }

    }

  `}</style>

</section>

      <style>{`
        #em-leadership .em-lead-dots { background-image: radial-gradient(circle, white 1px, transparent 1px); background-size: 12px 12px; }
        #em-leadership .em-lead-hero-gradient { background: linear-gradient(125deg, #321005, #9a3412, #c2410c, #ea580c, #f97316); background-size: 200% 200%; animation: em-lead-gradient 4.5s ease-in-out both; }
        #em-leadership .em-lead-cta { background: linear-gradient(120deg, #9a3412, #c2410c, #ea580c, #f97316, #fb923c, #f59e0b, #9a3412); background-size: 400% 400%; animation: em-lead-cta-gradient 16s ease-in-out infinite; }
        #em-leadership .em-lead-enter { animation: em-lead-enter 800ms cubic-bezier(.22,1,.36,1) both; }
        #em-leadership .em-lead-hero-people { animation-delay: 150ms; }
        #em-leadership .em-lead-photo { transition: transform 700ms cubic-bezier(.22,1,.36,1); }
        #em-leadership .em-lead-portrait:hover .em-lead-photo, #em-leadership .em-lead-hero-tile:hover .em-lead-photo, #em-leadership .em-lead-profile:hover .em-lead-photo, #em-leadership .em-lead-executive:hover .em-lead-photo { transform: scale(1.055); }
        #em-leadership .em-lead-hero-tile, #em-leadership .em-lead-profile, #em-leadership .em-lead-executive { transition: transform 400ms ease, border-color 400ms ease, box-shadow 400ms ease; }
        @media (hover: hover) and (pointer: fine) {
          #em-leadership .em-lead-hero-tile:hover { transform: translateY(-3px); }
          #em-leadership .em-lead-profile:hover, #em-leadership .em-lead-executive:hover { transform: translateY(-5px); }
        }
        @keyframes em-lead-cta-gradient { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes em-lead-gradient { from { background-position: 0% 50%; } to { background-position: 100% 50%; } }
        @keyframes em-lead-enter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) {
          #em-leadership *, #em-leadership *::before, #em-leadership *::after { animation: none !important; transition: none !important; }
          #em-leadership .em-lead-photo, #em-leadership .em-lead-hero-tile, #em-leadership .em-lead-profile, #em-leadership .em-lead-executive { transform: none !important; }
        }
      `}</style>
    </main>
  );
}
