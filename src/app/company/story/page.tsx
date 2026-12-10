// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { Plus_Jakarta_Sans } from "next/font/google";
// import {
//   ArrowDown,
//   ArrowRight,
//   ArrowUpRight,
//   Building2,
//   Code2,
//   Compass,
//   Flag,
//   Lightbulb,
//   Palette,
//   PenTool,
//   Rocket,
//   Sparkles,
//   Layers3,
//   Quote,
//   RefreshCw,
//   UserRound,
// Pause,
// Play,
// CalendarDays,
//   Smartphone,
//   RotateCcw,
//   Users,
// } from "lucide-react";
// import { useEffect, useRef, useState } from "react";
// import type { CSSProperties } from "react";
// /* ============================================================ */
// /* FONT                                                         */
// /* ============================================================ */

// const plusJakarta = Plus_Jakarta_Sans({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700", "800"],
// });

// /* ============================================================ */
// /* JOURNEY DATA                                                 */
// /* ============================================================ */

// const milestones = [
//   {
//     year: "2022",
//     label: "The Beginning",
//     title: "One Poster. One Beginning.",
//     description:
//       "A poster design request from a university friend became the starting point of EasyMaster Graphics. There was no business plan at the time, just an opportunity to create something.",
//     icon: PenTool,
//     side: "right",
//     color: "from-[#c2410c] to-[#ea580c]",
//   },
//   {
//     year: "2023",
//     label: "Finding Our Way",
//     title: "Growing Through Challenges.",
//     description:
//       "Despite challenges and interruptions, we continued our creative journey, taking on graphic design projects through social media.",
//     icon: Palette,
//     side: "left",
//     color: "from-[#ea580c] to-[#f97316]",
//   },
//   {
//     year: "2024",
//     label: "Creative Progress",
//     title: "Keeping the Journey Alive.",
//     description:
//       "EasyMaster Graphics continued its journey through social media, completing design work and moving forward one opportunity at a time.",
//     icon: Smartphone,
//     side: "right",
//     color: "from-[#f97316] to-[#fb923c]",
//   },
//   {
//     year: "2025",
//     label: "A New Direction",
//     title: "Beyond Graphic Design.",
//     description:
//       "We expanded into web development, opening a new chapter that brought creativity and technology together.",
//     icon: Code2,
//     side: "left",
//     color: "from-[#fb923c] to-[#f59e0b]",
//   },
//   {
//     year: "2026",
//     label: "A New Chapter",
//     title: "From an Idea to a Company.",
//     description:
//       "Our journey reached an important milestone as EasyMaster IT Solutions became a Private Limited company.",
//     icon: Building2,
//     side: "right",
//     color: "from-[#ea580c] to-[#f59e0b]",
//   },
// ];

// /* ============================================================ */
// /* CHALLENGES DATA                                              */
// /* ============================================================ */

// const challenges = [
//   {
//     number: "01",
//     label: "Resilience",
//     title: "An Uncertain Beginning.",
//     description:
//       "Without a formal business plan, our early journey was shaped by uncertainty, small opportunities, and the willingness to keep trying.",
//     icon: Lightbulb,
//     color: "from-[#c2410c] to-[#ea580c]",
//   },
//   {
//     number: "02",
//     label: "Determination",
//     title: "Starting Again.",
//     description:
//       "There were moments when our journey slowed down or came to a stop. Each time, we found a way to return and continue what we had started.",
//     icon: RefreshCw,
//     color: "from-[#ea580c] to-[#f97316]",
//   },
//   {
//     number: "03",
//     label: "Adaptability",
//     title: "Moving Beyond Design.",
//     description:
//       "Expanding from graphic design into web development meant embracing new skills, new challenges, and a different direction.",
//     icon: Layers3,
//     color: "from-[#f97316] to-[#f59e0b]",
//   },
// ];

// /* ============================================================ */
// /* EVOLUTION DATA                                               */
// /* ============================================================ */

// const evolution = [
//   {
//     number: "01",
//     period: "2022 — 2024",
//     label: "Creative Beginnings",
//     title: "EasyMaster Graphics",
//     description:
//       "A creative journey built around graphic design, social media opportunities, and the determination to keep creating.",
//     icon: Palette,
//     color: "from-[#c2410c] to-[#ea580c]",
//     tags: ["Graphic Design", "Creativity", "Social Media"],
//   },
//   {
//     number: "02",
//     period: "2025",
//     label: "Digital Expansion",
//     title: "Beyond Graphics",
//     description:
//       "A new direction that expanded our creative experience into web development and technology.",
//     icon: Code2,
//     color: "from-[#ea580c] to-[#f97316]",
//     tags: ["Web Development", "Technology", "Digital Experiences"],
//   },
//   {
//     number: "03",
//     period: "2026 — Present",
//     label: "A New Identity",
//     title: "EasyMaster IT Solutions",
//     description:
//       "A Private Limited company with creative roots and an ambition to build a recognized technology brand.",
//     icon: Building2,
//     color: "from-[#f97316] to-[#f59e0b]",
//     tags: ["IT Solutions", "Creativity", "Innovation"],
//   },
// ];

// /* ============================================================ */
// /* STORY NUMBERS                                                */
// /* ============================================================ */

// const storyNumbers = [
//   {
//     value: "2022",
//     title: "The Beginning",
//     label: "Since",
//     description: "The year our journey began.",
//     color: "bg-[#c2410c]",
//   },
//   {
//     value: "01",
//     title: "Poster Design",
//     label: "First Step",
//     description: "The order that started it all.",
//     color: "bg-[#ea580c]",
//   },
//   {
//     value: "2025",
//     title: "Digital Expansion",
//     label: "Turning Point",
//     description: "Our entry into web development.",
//     color: "bg-[#f97316]",
//   },
//   {
//     value: "2026",
//     title: "A New Identity",
//     label: "Milestone",
//     description: "Becoming a Private Limited company.",
//     color: "bg-[#f59e0b]",
//   },
// ];

// /* ============================================================ */
// /* REUSABLE STYLES                                              */
// /* ============================================================ */

// const gradientText =
//   "bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent";

// const sectionContainer =
//   "relative mx-auto w-full max-w-7xl";

// const sectionSpacing =
//   "px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28";

// const bodyText =
//   "text-base leading-8 text-slate-600";

// const sectionHeading =
//   "text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[60px]";

// /* ============================================================ */
// /* SECTION LABEL                                                */
// /* ============================================================ */

// function SectionLabel({
//   children,
//   light = false,
//   center = false,
// }: {
//   children: React.ReactNode;
//   light?: boolean;
//   center?: boolean;
// }) {
//   return (
//     <div
//       className={`mb-6 flex items-center gap-3 ${
//         center ? "justify-center" : ""
//       }`}
//     >
//       <span
//         className={`h-px w-9 ${
//           light ? "bg-orange-300" : "bg-orange-500"
//         }`}
//       />

//       <p
//         className={`text-xs font-bold uppercase tracking-[0.22em] ${
//           light ? "text-orange-300" : "text-orange-600"
//         }`}
//       >
//         {children}
//       </p>

//       {center && (
//         <span
//           className={`h-px w-9 ${
//             light ? "bg-orange-300" : "bg-orange-500"
//           }`}
//         />
//       )}
//     </div>
//   );
// }

// /* ============================================================ */
// /* ROAD CARD                                                    */
// /* ============================================================ */

// function RoadCard({
//   milestone,
// }: {
//   milestone: (typeof milestones)[number];
// }) {
//   const Icon = milestone.icon;

//   const clipPath =
//     milestone.side === "right"
//       ? "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)"
//       : "polygon(28px 0, 100% 0, 100% 100%, 0 100%, 0 28px)";

//   return (
//     <article
//       className={`group relative overflow-hidden rounded-[1.4rem] bg-gradient-to-br ${milestone.color} p-px transition-transform duration-500 hover:-translate-y-1`}
//       style={{ clipPath }}
//     >
//       <div className="grid min-h-[175px] grid-cols-[100px_1fr] overflow-hidden rounded-[1.35rem] bg-white xl:grid-cols-[115px_1fr]">
//         <div
//           className={`flex flex-col items-center justify-center gap-4 bg-gradient-to-br ${milestone.color} px-3 py-6 text-white`}
//         >
//           <Icon size={30} strokeWidth={1.6} />

//           <span className="text-2xl font-extrabold tracking-[-0.05em]">
//             {milestone.year}
//           </span>
//         </div>

//         <div className="p-5">
//           <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-orange-600">
//             {milestone.label}
//           </p>

//           <h3 className="mt-2 text-lg font-extrabold leading-tight tracking-tight text-slate-950">
//             {milestone.title}
//           </h3>

//           <p className="mt-3 text-xs leading-6 text-slate-600">
//             {milestone.description}
//           </p>

//           <div className="mt-4 h-[3px] w-8 rounded-full bg-gradient-to-r from-orange-600 to-amber-400 transition-all duration-500 group-hover:w-16" />
//         </div>
//       </div>
//     </article>
//   );
// }


// /* ====================================================== */
// /* OUR JOURNEY — ROADMAP CONFIGURATION                    */
// /* ====================================================== */

// const JOURNEY_ROAD_WIDTH = 1400;
// const JOURNEY_ROAD_HEIGHT = 500;

// const JOURNEY_DURATION = 12000;

// const JOURNEY_SPOTLIGHT_DURATION = 1100;
// const JOURNEY_DETAILS_DURATION = 4200;
// const JOURNEY_LOOP_BREAK = 1400;


// /* ====================================================== */
// /* ROAD PATH                                              */
// /* ====================================================== */

// const journeyRoadPath = `
//   M60 340

//   C125 340
//    120 205
//    215 205

//   C335 205
//    335 300
//    455 300

//   C575 300
//    580 195
//    700 195

//   C820 195
//    825 290
//    945 290

//   C1065 290
//    1065 185
//    1185 185

//   C1250 185
//    1290 145
//    1340 145
// `;


// /* ====================================================== */
// /* MILESTONE POSITIONS                                    */
// /* ====================================================== */

// const journeyRoadPoints = [

//   {
//     x: 215,
//     y: 205,
//     side: "bottom",
//   },

//   {
//     x: 455,
//     y: 300,
//     side: "top",
//   },

//   {
//     x: 700,
//     y: 195,
//     side: "bottom",
//   },

//   {
//     x: 945,
//     y: 290,
//     side: "top",
//   },

//   {
//     x: 1185,
//     y: 185,
//     side: "bottom",
//   },

// ] as const;

// /* ============================================================ */
// /* MAIN PAGE                                                    */
// /* ============================================================ */

// export default function OurStoryPage() {

//     const [showFirstPoster, setShowFirstPoster] = useState(false);
// const [hasShuffled, setHasShuffled] = useState(false);

// /* ====================================================== */
// /* OUR JOURNEY — REFERENCES                               */
// /* ====================================================== */

// const journeyMapRef = useRef<HTMLDivElement>(null);
// const journeyPathRef = useRef<SVGPathElement>(null);
// const journeyMaskRef =  useRef<SVGRectElement>(null);
// const journeyLightRef = useRef<SVGGElement>(null);
// const journeyElapsedRef = useRef(0);

// /* ====================================================== */
// /* OUR JOURNEY — STATES                                   */
// /* ====================================================== */

// const [journeyReached, setJourneyReached] = useState(0);
// const [journeyCompleted, setJourneyCompleted] = useState(false);
// const [journeyActiveCard, setJourneyActiveCard] =
//   useState<number | null>(null);
// const [journeyAutoStep, setJourneyAutoStep] = useState(-1);
// const [journeyPaused, setJourneyPaused] = useState(false);
// const [journeyInView, setJourneyInView] = useState(false);
// const [journeyDesktop, setJourneyDesktop] = useState(false);
// const [journeyReducedMotion, setJourneyReducedMotion] = useState(false);
// const [journeyReplayKey, setJourneyReplayKey] = useState(0);

// /* ====================================================== */
// /* OUR JOURNEY — DERIVED ANIMATION STATES                 */
// /* ====================================================== */

// const journeyCardCount: number = journeyRoadPoints.length;

// const journeyCanAnimate =
//   journeyDesktop &&
//   journeyInView &&
//   !journeyReducedMotion &&
//   !journeyPaused &&
//   journeyActiveCard === null;

// const journeyAutoRunning =
//   journeyCompleted && journeyCanAnimate;

// const journeyAutoCard =
//   journeyAutoRunning &&
//   journeyAutoStep >= 0 &&
//   journeyAutoStep < journeyCardCount * 2
//     ? journeyAutoStep % journeyCardCount
//     : null;

// const journeyAutoSpotlight =
//   journeyAutoRunning &&
//   journeyAutoStep >= 0 &&
//   journeyAutoStep < journeyCardCount;

// const journeyAutoDetailCard =
//   journeyAutoCard !== null && journeyAutoStep >= journeyCardCount
//     ? journeyAutoCard
//     : null;

// const journeyHighlightedCard =
//   journeyActiveCard ?? journeyAutoCard;

// /* ====================================================== */
// /* OUR JOURNEY — VIEWPORT DETECTION                       */
// /* ====================================================== */

// useEffect(() => {
//   const map = journeyMapRef.current;
//   if (!map) return;

//   const desktopMedia = window.matchMedia("(min-width: 1280px)");
//   const reducedMotionMedia = window.matchMedia(
//     "(prefers-reduced-motion: reduce)"
//   );

//   let isMapVisible = false;
//   let observer: IntersectionObserver | null = null;

//   const syncEnvironment = () => {
//     setJourneyDesktop(desktopMedia.matches);
//     setJourneyReducedMotion(reducedMotionMedia.matches);
//     setJourneyInView(
//       isMapVisible && document.visibilityState === "visible"
//     );
//   };

//   if ("IntersectionObserver" in window) {
//     observer = new IntersectionObserver(
//       ([entry]) => {
//         isMapVisible =
//           entry.isIntersecting && entry.intersectionRatio >= 0.35;
//         syncEnvironment();
//       },
//       { threshold: [0, 0.35, 1] }
//     );
//     observer.observe(map);
//   } else {
//     isMapVisible = true;
//   }

//   syncEnvironment();

//   desktopMedia.addEventListener("change", syncEnvironment);
//   reducedMotionMedia.addEventListener("change", syncEnvironment);
//   document.addEventListener("visibilitychange", syncEnvironment);

//   return () => {
//     observer?.disconnect();
//     desktopMedia.removeEventListener("change", syncEnvironment);
//     reducedMotionMedia.removeEventListener("change", syncEnvironment);
//     document.removeEventListener("visibilitychange", syncEnvironment);
//   };
// }, []);

// /* ====================================================== */
// /* ROUND 01 — INITIAL ROAD DRAWING                        */
// /* ====================================================== */

// useEffect(() => {
//   if (!journeyDesktop) return;

//   const path = journeyPathRef.current;
//   const mask = journeyMaskRef.current;
//   const light = journeyLightRef.current;

//   if (!path || !mask || !light) return;

//   const totalLength = path.getTotalLength();

  
// const paintRoad = (progress: number) => {

//   const safeProgress = Math.max(
//     0,
//     Math.min(1, progress)
//   );

//   const point = path.getPointAtLength(
//   totalLength * safeProgress
// );

// const revealWidth =
//   safeProgress >= 1
//     ? JOURNEY_ROAD_WIDTH
//     : safeProgress <= 0
//       ? 0
//       : point.x;



//   /* MOVE TRAVELLING LIGHT */

//   light.setAttribute(
//     "transform",
//     `translate(${point.x} ${point.y})`
//   );

//   return point;

// };


//   if (journeyReducedMotion || totalLength <= 0) {
//     journeyElapsedRef.current = JOURNEY_DURATION;
//     paintRoad(1);
//     setJourneyReached(journeyRoadPoints.length);
//     setJourneyCompleted(true);
//     return;
//   }

//   if (journeyCompleted) {
//     paintRoad(1);
//     return;
//   }

//   const initialProgress = Math.min(
//     journeyElapsedRef.current / JOURNEY_DURATION,
//     1
//   );
//   const initialPoint = paintRoad(initialProgress);

//   let lastReached = journeyRoadPoints.filter(
//     (point) => point.x <= initialPoint.x + 0.5
//   ).length;

//   setJourneyReached(lastReached);

//   if (!journeyCanAnimate) return;

//   let frameId = 0;
//   let previousTime: number | null = null;

//   const animateRoad = (currentTime: number) => {
//     if (previousTime !== null) {
//       journeyElapsedRef.current += currentTime - previousTime;
//     }
//     previousTime = currentTime;

//     const progress = Math.min(
//       journeyElapsedRef.current / JOURNEY_DURATION,
//       1
//     );
//     const currentPoint = paintRoad(progress);

//     const reached = journeyRoadPoints.filter(
//       (point) => point.x <= currentPoint.x + 0.5
//     ).length;

//     if (reached !== lastReached) {
//       lastReached = reached;
//       setJourneyReached(reached);
//     }

//     if (progress >= 1) {
//       setJourneyReached(journeyRoadPoints.length);
//       setJourneyCompleted(true);
//       return;
//     }

//     frameId = window.requestAnimationFrame(animateRoad);
//   };

//   frameId = window.requestAnimationFrame(animateRoad);

//   return () => {
//     window.cancelAnimationFrame(frameId);
//   };
// }, [
//   journeyDesktop,
//   journeyReducedMotion,
//   journeyCanAnimate,
//   journeyCompleted,
//   journeyReplayKey,
// ]);

// /* ====================================================== */
// /* ROUND 02 & 03 — CONTINUOUS AUTOMATIC LOOP               */
// /* ====================================================== */

// useEffect(() => {
//   if (!journeyAutoRunning || journeyCardCount === 0) return;

//   let delay: number;

//   if (journeyAutoStep < 0) {
//     // Wait after the first road drawing.
//     delay = 1000;
//   } else if (journeyAutoStep < journeyCardCount) {
//     // Round 02: zoom each milestone card in order.
//     delay = JOURNEY_SPOTLIGHT_DURATION;
//   } else if (journeyAutoStep < journeyCardCount * 2) {
//     // Round 03: show each milestone's details in order.
//     delay = JOURNEY_DETAILS_DURATION;
//   } else {
//     // Short break before returning to Round 02.
//     delay = JOURNEY_LOOP_BREAK;
//   }

//   const timer = window.setTimeout(() => {
//     setJourneyAutoStep((previous) =>
//       previous >= journeyCardCount * 2 ? 0 : previous + 1
//     );
//   }, delay);

//   return () => {
//     window.clearTimeout(timer);
//   };
// }, [journeyAutoRunning, journeyAutoStep, journeyCardCount]);

// /* ====================================================== */
// /* OUR JOURNEY — MOBILE MILESTONE SCROLL REVEAL            */
// /* ====================================================== */

// useEffect(() => {
//   if (
//     journeyDesktop ||
//     journeyReducedMotion ||
//     !("IntersectionObserver" in window)
//   ) {
//     return;
//   }

//   const map = journeyMapRef.current;
//   if (!map) return;

//   const elements = map.querySelectorAll<HTMLElement>("[data-em-mobile]");

//   const observer = new IntersectionObserver(
//     (entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.setAttribute("data-mobile-visible", "true");
//           observer.unobserve(entry.target);
//         }
//       });
//     },
//     { threshold: 0.15 }
//   );

//   elements.forEach((element) => {
//     element.setAttribute("data-mobile-visible", "false");
//     observer.observe(element);
//   });

//   return () => {
//     observer.disconnect();
//     elements.forEach((element) => {
//       element.removeAttribute("data-mobile-visible");
//     });
//   };
// }, [journeyDesktop, journeyReducedMotion]);

// /* ====================================================== */
// /* OUR JOURNEY — REPLAY                                   */
// /* ====================================================== */

// const replayJourney = () => {
//   journeyElapsedRef.current = 0;
//   setJourneyReached(0);
//   setJourneyCompleted(false);
//   setJourneyActiveCard(null);
//   setJourneyAutoStep(-1);
//   setJourneyPaused(false);
//   setJourneyReplayKey((previous) => previous + 1);
// };


// const journeyColorWidth = journeyCompleted
//   ? JOURNEY_ROAD_WIDTH
//   : journeyReached > 0
//     ? journeyRoadPoints[
//         Math.min(journeyReached, journeyRoadPoints.length) - 1
//       ].x + 25
//     : 0;

//   return (
//     <main
//       className={`${plusJakarta.className} overflow-hidden bg-white text-slate-950`}
//     >
//       {/* ====================================================== */}
//       {/* 01 — HERO                                              */}
//       {/* ====================================================== */}

//       <section className="relative isolate overflow-hidden bg-[#100400] text-white">
//         {/* Background */}
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//           <div className="absolute inset-0 bg-[linear-gradient(135deg,#1a0700_0%,#321000_32%,#5a1d00_68%,#241000_100%)]" />

//           <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-orange-500/35 blur-[145px]" />

//           <div className="absolute right-[-170px] top-[-100px] h-[650px] w-[650px] rounded-full bg-amber-500/20 blur-[170px]" />

//           <div className="absolute bottom-[-180px] left-[28%] h-[480px] w-[480px] rounded-full bg-orange-600/15 blur-[150px]" />

//           <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
//         </div>

//         <div className="relative mx-auto grid w-full max-w-[1500px] items-center gap-14 px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 xl:px-16">
//           {/* LEFT — HERO CONTENT */}

//           <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:pl-8 lg:text-left xl:pl-12">
//             <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
//               <span className="h-px w-9 bg-orange-400" />

//               <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
//                 Our Story — Since 2022
//               </p>
//             </div>

//             <h1 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[56px] xl:text-[64px]">
//               From a Single Design
//               <span className="block bg-gradient-to-r from-orange-300 via-amber-300 to-orange-500 bg-clip-text text-transparent">
//                 To a Bigger Vision.
//               </span>
//             </h1>

//             <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-orange-50/80 sm:text-base lg:mx-0 lg:text-[17px]">
//               What began with a simple poster design request in 2022
//               gradually evolved into a journey of creativity, resilience,
//               technology, and ambition.
//             </p>

//             <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-orange-50/65 sm:text-base lg:mx-0">
//               From EasyMaster Graphics to EasyMaster IT Solutions,
//               every challenge, opportunity, and turning point has
//               become part of the story we continue to write today.
//             </p>

//             <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
//               <a
//                 href="#where-it-began"
//                 className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 px-6 py-4 text-sm font-bold text-white shadow-[0_15px_40px_rgba(249,115,22,0.25)] transition-all duration-300 hover:-translate-y-1 sm:w-auto"
//               >
//                 Explore Our Journey
//                 <ArrowDown
//                   size={17}
//                   className="transition-transform group-hover:translate-y-1"
//                 />
//               </a>

//               <Link
//                 href="/company/about"
//                 className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-orange-300/25 bg-white/[0.05] px-6 py-4 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 sm:w-auto"
//               >
//                 Discover Our Foundation
//                 <ArrowRight
//                   size={17}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </Link>
//             </div>
//           </div>

//           {/* RIGHT — JOURNEY VISUAL */}

//           <div className="relative mx-auto w-full max-w-[510px]">
//             <div className="absolute -inset-8 rounded-full bg-orange-500/20 blur-[100px]" />

//             <div className="absolute inset-5 rotate-6 rounded-[2.5rem] border border-orange-300/15 bg-orange-500/10" />

//             <div className="relative overflow-hidden rounded-[2.5rem] border border-orange-300/20 bg-white/[0.07] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-9">
//               <div className="flex items-center justify-between">
//                 <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-200">
//                   The EasyMaster Journey
//                 </p>

//                 <Sparkles size={21} className="text-orange-300" />
//               </div>

//               {/* Beginning */}
//               <div className="mt-8 flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
//                 <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c2410c] to-[#f97316]">
//                   <Palette size={27} strokeWidth={1.6} />
//                 </div>

//                 <div>
//                   <p className="text-xs font-bold text-orange-300">
//                     2022
//                   </p>

//                   <h2 className="mt-1 text-lg font-extrabold text-white">
//                     EasyMaster Graphics
//                   </h2>

//                   <p className="mt-1 text-xs text-orange-100/70">
//                     Where creativity began.
//                   </p>
//                 </div>
//               </div>

//               <div className="flex h-12 items-center justify-center">
//                 <div className="flex h-full flex-col items-center">
//                   <span className="h-7 w-px bg-gradient-to-b from-orange-500 to-amber-300" />
//                   <ArrowDown size={18} className="text-amber-300" />
//                 </div>
//               </div>

//               {/* Expansion */}
//               <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
//                 <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ea580c] to-[#fb923c]">
//                   <Code2 size={27} strokeWidth={1.6} />
//                 </div>

//                 <div>
//                   <p className="text-xs font-bold text-orange-300">
//                     2025
//                   </p>

//                   <h2 className="mt-1 text-lg font-extrabold text-white">
//                     Beyond Graphics
//                   </h2>

//                   <p className="mt-1 text-xs text-orange-100/70">
//                     Expanding into web development.
//                   </p>
//                 </div>
//               </div>

//               <div className="flex h-12 flex-col items-center">
//                 <span className="h-7 w-px bg-gradient-to-b from-orange-500 to-amber-300" />
//                 <ArrowDown size={18} className="text-amber-300" />
//               </div>

//               {/* Present */}
//               <div className="flex items-center gap-5 rounded-2xl border border-orange-300/30 bg-gradient-to-r from-orange-600/30 to-amber-500/10 p-5">
//                 <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-amber-400 shadow-lg shadow-orange-950/30">
//                   <Building2 size={27} strokeWidth={1.6} />
//                 </div>

//                 <div>
//                   <p className="text-xs font-bold text-orange-300">
//                     2026
//                   </p>

//                   <h2 className="mt-1 text-lg font-extrabold text-white">
//                     EasyMaster IT Solutions
//                   </h2>

//                   <p className="mt-1 text-xs text-orange-100/80">
//                     A Private Limited company.
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-7 border-t border-white/10 pt-6 text-center">
//                 <p className="text-lg font-extrabold">
//                   Create. Evolve.
//                   <span className="text-orange-300"> Grow.</span>
//                 </p>

//                 <p className="mt-2 text-xs text-orange-100/65">
//                   The story is still being written.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>




// {/* ====================================================== */}
// {/* 02 — WHERE IT ALL BEGAN                                */}
// {/* ====================================================== */}

// <section
//   id="where-it-began"
//   className="relative isolate scroll-mt-24 overflow-hidden bg-white px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
// >
//   {/* ================================================== */}
//   {/* BACKGROUND DECORATIVE CIRCLES                      */}
//   {/* ================================================== */}

//   <div
//     aria-hidden="true"
//     className="pointer-events-none absolute inset-0 overflow-hidden"
//   >
//     {/* Bottom Left Circles */}

//     <div className="absolute -bottom-[230px] -left-[190px] h-[480px] w-[480px] rounded-full border-[45px] border-orange-100/50" />

//     <div className="absolute -bottom-[180px] -left-[140px] h-[380px] w-[380px] rounded-full border border-orange-200/50" />

//     {/* Top Right Circles */}

//     <div className="absolute -right-28 -top-36 h-[340px] w-[340px] rounded-full border border-orange-200/50" />

//     <div className="absolute -right-16 -top-24 h-[250px] w-[250px] rounded-full border border-orange-100/80" />

//     <div className="absolute -right-8 -top-16 h-[180px] w-[180px] rounded-full border-[20px] border-orange-50/80" />

//   </div>

//   <div className="relative mx-auto max-w-7xl">

//     <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 xl:gap-24">

//       {/* ================================================== */}
//       {/* LEFT — INTRODUCTION                                */}
//       {/* ================================================== */}

//       <div className="relative min-w-0">

//         {/* MAIN HEADING */}

//         <h2 className="text-[48px] font-extrabold leading-[1.12] tracking-[-0.06em] text-slate-950 sm:text-[60px] lg:text-[70px] xl:text-[78px]">

//           <span className="block">
//             Where It
//           </span>

//           <span className="block">
//             All
//           </span>

//           <span className="block bg-gradient-to-r from-[#c2410c] via-[#f97316] to-[#f59e0b] bg-clip-text pb-3 text-transparent">
//             Began.
//           </span>

//         </h2>

//         {/* DECORATIVE LINE */}

//         <div className="mt-2 flex items-center gap-2">

//           <span className="h-[3px] w-16 rounded-full bg-gradient-to-r from-orange-600 to-orange-400" />

//           <span className="h-[3px] w-4 rounded-full bg-orange-300" />

//           <span className="h-[3px] w-2 rounded-full bg-amber-300" />

//         </div>

//         {/* INTRODUCTION */}

//         <p className="mt-5 max-w-md text-base leading-8 text-slate-600">

//           Every story has a beginning. Ours started with
//           something as simple as a{" "}

//           <span className="font-extrabold text-orange-600">
//             poster.
//           </span>

//         </p>

//         {/* YEAR TYPOGRAPHY */}

//         <div className="relative mt-6 overflow-hidden border-y border-orange-100 py-3">

//           <div className="relative flex flex-wrap items-center gap-x-5 gap-y-2">

//             <p className="bg-gradient-to-br from-[#9a3412] via-[#ea580c] to-[#f59e0b] bg-clip-text pb-2 text-[72px] font-extrabold leading-[1.08] tracking-[-0.08em] text-transparent sm:text-[86px] lg:text-[92px]">
//               2022
//             </p>

//             <div>

//               <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-orange-600">
//                 The Year
//               </p>

//               <p className="mt-1 text-sm font-bold leading-5 text-slate-700">
//                 It All
//                 <br />
//                 Started.
//               </p>

//             </div>

//           </div>

//         </div>

//         {/* ================================================== */}
//         {/* HORIZONTAL INFINITE SLIDER                         */}
//         {/* ================================================== */}

//         <div
//           className="em-origin-slider relative mt-4 overflow-hidden py-3"
//           style={{
//             maskImage:
//               "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
//             WebkitMaskImage:
//               "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
//           }}
//         >

//           <div className="em-origin-track flex w-max">

//             {[0, 1].map((group) => (

//               <div
//                 key={group}
//                 aria-hidden={group === 1 ? true : undefined}
//                 className="flex shrink-0 gap-3 pr-3"
//               >

//                 {[
//                   {
//                     number: "01",
//                     title: "Creativity",
//                     description: "The idea behind our beginning.",
//                     icon: Palette,
//                     color: "from-[#c2410c] to-[#ea580c]",
//                   },
//                   {
//                     number: "02",
//                     title: "Opportunity",
//                     description: "The chance that started it all.",
//                     icon: Lightbulb,
//                     color: "from-[#ea580c] to-[#f97316]",
//                   },
//                   {
//                     number: "03",
//                     title: "Curiosity",
//                     description: "The willingness to explore more.",
//                     icon: Sparkles,
//                     color: "from-[#f97316] to-[#f59e0b]",
//                   },
//                 ].map((item) => {

//                   const Icon = item.icon;

//                   return (

//                     <div
//                       key={item.number}
//                       className="relative flex w-[265px] shrink-0 items-center gap-3 overflow-hidden rounded-2xl border border-orange-100 bg-gradient-to-r from-orange-50/80 to-white p-3 sm:w-[280px]"
//                     >

//                       <div
//                         className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-md shadow-orange-500/15`}
//                       >
//                         <Icon size={20} strokeWidth={1.7} />
//                       </div>

//                       <div className="min-w-0 flex-1">

//                         <h3 className="text-sm font-extrabold text-slate-950">
//                           {item.title}
//                         </h3>

//                         <p className="mt-1 text-[11px] leading-5 text-slate-500">
//                           {item.description}
//                         </p>

//                       </div>

//                       <span className="text-xl font-extrabold tracking-[-0.06em] text-orange-200">
//                         {item.number}
//                       </span>

//                     </div>

//                   );

//                 })}

//               </div>

//             ))}

//           </div>

//         </div>

//       </div>

//       {/* ================================================== */}
//       {/* RIGHT — INTERACTIVE SHUFFLE CARD STACK             */}
//       {/* ================================================== */}

//       <div className="relative min-w-0 px-2 py-3 sm:px-5 lg:px-0">

//         <div
//           className={`em-origin-stack relative isolate ${
//             showFirstPoster
//               ? "em-poster-active"
//               : "em-story-active"
//           } ${!hasShuffled ? "em-initial-stack" : ""}`}
//         >

//           {/* ============================================== */}
//           {/* DECORATIVE BACK LAYERS                         */}
//           {/* ============================================== */}

//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-3 -rotate-[4deg] rounded-[1.8rem] border border-orange-200 bg-[#fff1e7]"
//           />

//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-2 rotate-[4deg] rounded-[1.8rem] border border-orange-200 bg-gradient-to-br from-orange-100 to-amber-50"
//           />

//           {/* ============================================== */}
//           {/* CARD 01 — FIRST PROJECT SHOWCASE               */}
//           {/* ============================================== */}

//           <article
//             id="em-first-poster"
//             aria-hidden={!showFirstPoster}
//             className="em-poster-card relative flex min-w-0 flex-col overflow-hidden rounded-[1.8rem] border border-orange-200 bg-white shadow-[0_20px_55px_-25px_rgba(194,65,12,0.3)]"
//           >

//             {/* ============================================ */}
//             {/* POSTER CARD HEADER                           */}
//             {/* ============================================ */}

//             <div className="em-origin-gradient relative shrink-0 overflow-hidden px-6 py-5 text-white sm:px-7">

//               {/* Decorative Circles */}

//               <div className="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full border-[28px] border-white/10" />

//               <div className="pointer-events-none absolute -right-2 -top-12 h-32 w-32 rounded-full border border-white/20" />

//               <div className="relative flex items-center justify-between gap-4">

//                 <div>

//                   <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange-100">
//                     The Original Design
//                   </p>

//                   <h3 className="mt-1.5 text-xl font-extrabold tracking-tight sm:text-2xl">
//                     Our First Poster.
//                   </h3>

//                 </div>

//                 <span className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-extrabold backdrop-blur-sm">
//                   2022
//                 </span>

//               </div>

//             </div>

//             {/* ============================================ */}
//             {/* PROJECT SHOWCASE — TWO COLUMN LAYOUT         */}
//             {/* ============================================ */}

//             <div className="flex flex-1 flex-col bg-gradient-to-br from-white to-orange-50/50 p-4 sm:p-5 lg:p-6">

//               <div className="grid flex-1 gap-5 sm:grid-cols-[1fr_1fr] sm:gap-5">

//                 {/* ======================================== */}
//                 {/* LEFT — ORIGINAL POSTER                   */}
//                 {/* ======================================== */}

//                 <div className="relative flex min-h-[260px] min-w-0 flex-col overflow-hidden rounded-2xl border border-orange-200/80 bg-white p-2 sm:min-h-[290px]">

//                   <div className="relative min-h-[240px] flex-1 overflow-hidden rounded-xl">

//                     <Image
//                       src="/images/companypage/companyculture/1st%20poster%20design.jpg"
//                       alt="The first poster designed by EasyMaster Graphics on 19th May 2022"
//                       fill
//                       sizes="(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 300px"
//                       className="object-contain"
//                     />

//                   </div>

//                   {/* Small Original Artwork Label */}

//                   <div className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-orange-50 px-2 py-2.5">

//                     <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />

//                     <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-orange-700">
//                       Original Artwork
//                     </p>

//                   </div>

//                 </div>

//                 {/* ======================================== */}
//                 {/* RIGHT — CLIENT PROJECT DETAILS           */}
//                 {/* ======================================== */}

//                 <div className="flex min-w-0 flex-col">

//                   {/* CLIENT NAME */}

//                   <div className="relative overflow-hidden rounded-xl border border-orange-100 bg-white p-3.5">

//                     <div className="flex items-center gap-3">

//                       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#c2410c] to-[#f97316] text-white shadow-sm shadow-orange-500/20">

//                         <UserRound size={19} strokeWidth={1.7} />

//                       </div>

//                       <div className="min-w-0">

//                         <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-orange-600">
//                           Client Name
//                         </p>

//                         <h4 className="mt-1 text-sm font-extrabold leading-5 text-slate-950">
//                           Ms. Amali Fernando
//                         </h4>

//                       </div>

//                     </div>

//                   </div>

//                   {/* ORDER DATE */}

//                   <div className="relative mt-3 overflow-hidden rounded-xl border border-orange-100 bg-white p-3.5">

//                     <div className="flex items-center gap-3">

//                       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#ea580c] to-[#f59e0b] text-white shadow-sm shadow-orange-500/20">

//                         <CalendarDays size={19} strokeWidth={1.7} />

//                       </div>

//                       <div className="min-w-0">

//                         <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-orange-600">
//                           Order Date
//                         </p>

//                         <h4 className="mt-1 text-sm font-extrabold leading-5 text-slate-950">
//                           19th May 2022
//                         </h4>

//                       </div>

//                     </div>

//                   </div>

//                   {/* ====================================== */}
//                   {/* FIRST CLIENT REVIEW                    */}
//                   {/* ====================================== */}

//                   <div className="relative mt-3 flex flex-1 flex-col overflow-hidden rounded-2xl border border-orange-200/70 bg-gradient-to-br from-[#fff0e4] via-orange-50 to-amber-50 p-4">

//                     {/* Decorative Quote Watermark */}

//                     <Quote
//                       size={100}
//                       strokeWidth={1}
//                       className="pointer-events-none absolute -right-4 -top-4 rotate-12 text-orange-500/[0.08]"
//                     />

//                     <div className="relative">

//                       <div className="flex items-center gap-2.5">

//                         <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-600 to-orange-400 text-white">

//                           <Quote size={16} strokeWidth={1.8} />

//                         </div>

//                         <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-orange-700">
//                           Client Review
//                         </p>

//                       </div>

//                       {/* ORIGINAL CLIENT REVIEW */}

//                       <blockquote className="mt-4 border-l-2 border-orange-400 pl-3 text-sm font-semibold italic leading-7 text-slate-700">

//                         &ldquo;Thanks, oyala mata ona vidiyatama
//                         poster eka design karala dunna...&rdquo;

//                       </blockquote>

//                       <div className="mt-4 h-[2px] w-10 rounded-full bg-gradient-to-r from-orange-600 to-amber-400" />

//                       <p className="mt-3 text-[11px] font-extrabold text-orange-800">
//                         Ms. Amali Fernando
//                       </p>

//                     </div>

//                   </div>

//                 </div>

//               </div>

//             </div>

//             {/* ============================================ */}
//             {/* BACK TO STORY BUTTON                         */}
//             {/* ============================================ */}

//             <div className="shrink-0 border-t border-orange-100 bg-white px-5 py-3 sm:px-7">

//               <button
//                 type="button"
//                 tabIndex={showFirstPoster ? 0 : -1}
//                 onClick={() => {
//                   setHasShuffled(true);
//                   setShowFirstPoster(false);
//                 }}
//                 className="group flex w-full items-center justify-between gap-4 rounded-xl py-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
//               >

//                 <div className="flex items-center gap-3">

//                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors duration-300 group-hover:bg-orange-600 group-hover:text-white">

//                     <ArrowRight
//                       size={19}
//                       className="rotate-180"
//                     />

//                   </div>

//                   <span className="text-sm font-extrabold text-orange-700">
//                     Back to Our Story
//                   </span>

//                 </div>

//                 <span className="text-xs font-bold text-orange-300">
//                   02 / 02
//                 </span>

//               </button>

//             </div>

//           </article>

//           {/* ============================================== */}
//           {/* CARD 02 — MAIN STORY                           */}
//           {/* ============================================== */}

//           <article
//             aria-hidden={showFirstPoster}
//             className="em-story-card relative flex min-w-0 flex-col overflow-hidden rounded-[1.8rem] border border-orange-200/80 bg-white shadow-[0_20px_55px_-25px_rgba(194,65,12,0.3)]"
//             style={{
//               clipPath:
//                 "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)",
//             }}
//           >

//             {/* ============================================ */}
//             {/* ANIMATED ORANGE GRADIENT HEADER              */}
//             {/* ============================================ */}

//             <div className="em-origin-gradient relative isolate overflow-hidden px-6 py-7 text-white sm:px-8 sm:py-8">

//               {/* DECORATIVE CIRCLES */}

//               <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />

//               <div className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full border border-white/20" />

//               <div className="pointer-events-none absolute -bottom-20 right-10 h-44 w-44 rounded-full bg-amber-300/20 blur-3xl" />

//               <div className="relative">

//                 {/* TOP LABEL — WITHOUT ICON */}

//                 <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-100 sm:text-xs">
//                   The First Creative Project
//                 </p>

//                 {/* ======================================== */}
//                 {/* LARGE ICON + TWO LINE HEADING            */}
//                 {/* ======================================== */}

//                 <div className="mt-5 flex items-stretch gap-3 sm:gap-5">

//                   {/* FULL HEIGHT ICON */}

//                   <div className="group relative flex w-[64px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/30 bg-white/15 shadow-[0_10px_30px_rgba(124,45,18,0.15)] backdrop-blur-sm sm:w-[90px] sm:rounded-[1.4rem] lg:w-[105px]">

//                     <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 to-transparent" />

//                     <div className="pointer-events-none absolute -bottom-6 -right-6 h-20 w-20 rounded-full border-[12px] border-white/10" />

//                     <PenTool
//                       strokeWidth={1.35}
//                       className="relative h-9 w-9 transition-transform duration-500 group-hover:-rotate-12 sm:h-12 sm:w-12 lg:h-14 lg:w-14"
//                     />

//                   </div>

//                   {/* HEADING */}

//                   <h3 className="min-w-0 py-1 text-[clamp(1.4rem,5.6vw,2.1rem)] font-extrabold leading-[1.14] tracking-[-0.045em] sm:text-[40px] lg:text-[43px] xl:text-[49px]">

//                     <span className="block">
//                       One Poster.
//                     </span>

//                     <span className="block text-orange-100">
//                       One Beginning.
//                     </span>

//                   </h3>

//                 </div>

//                 {/* DECORATIVE LINE */}

//                 <div className="mt-6 flex items-center gap-2">

//                   <span className="h-[3px] w-14 rounded-full bg-white/80" />

//                   <span className="h-[3px] w-4 rounded-full bg-white/40" />

//                   <span className="h-[3px] w-2 rounded-full bg-white/20" />

//                 </div>

//               </div>

//             </div>

//             {/* ============================================ */}
//             {/* STORY CONTENT                                */}
//             {/* ============================================ */}

//             <div className="relative flex flex-1 flex-col bg-white p-6 sm:p-8">

//               {/* STORY PARAGRAPH 01 */}

// <p className="text-base leading-8 text-slate-600 lg:text-[17px]">
//   Our journey began in{" "}
//   <span className="font-extrabold text-orange-600">
//     May 2022
//   </span>
//   {" "}with a simple poster design request from a
//   university friend, bringing our Founder and
//   Co-Founder together on their first creative project.
// </p>

// {/* STORY PARAGRAPH 02 */}

// <p className="mt-4 text-base leading-8 text-slate-600 lg:text-[17px]">
//   There was no business plan, only a passion for
//   creativity and a willingness to explore.
//   That was the birth of{" "}
//   <span className="font-extrabold text-orange-600">
//     EasyMaster Graphics.
//   </span>
// </p>

// {/* STORY STATEMENT */}

// <div className="relative mt-5 overflow-hidden rounded-xl border border-orange-100 bg-gradient-to-r from-[#fff1e7] to-amber-50/60 p-4 sm:p-5">

//   <Quote
//     size={90}
//     strokeWidth={1}
//     className="pointer-events-none absolute -right-3 -top-4 text-orange-500/[0.08]"
//   />

//   <div className="relative border-l-[3px] border-orange-500 pl-4">

//     <p className="text-lg font-extrabold leading-[1.5] tracking-[-0.025em] text-slate-900 sm:text-xl">

//       A simple creative opportunity.

//       <span className="block text-orange-700">
//         The start of a bigger journey.
//       </span>

//     </p>

//   </div>

// </div>

//               {/* ========================================== */}
//               {/* SEE THE FIRST POSTER BUTTON                */}
//               {/* ========================================== */}

//               <div className="mt-auto pt-5">

//                 <button
//                   type="button"
//                   tabIndex={showFirstPoster ? -1 : 0}
//                   aria-expanded={showFirstPoster}
//                   aria-controls="em-first-poster"
//                   onClick={() => {
//                     setHasShuffled(true);
//                     setShowFirstPoster(true);
//                   }}
//                   className="group flex w-full items-center justify-between gap-4 border-t border-orange-100 pt-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
//                 >

//                   <div className="flex items-center gap-3">

//                     <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-orange-600 transition-all duration-300 group-hover:border-orange-600 group-hover:bg-orange-600 group-hover:text-white">

//                       <PenTool size={20} strokeWidth={1.7} />

//                     </div>

//                     <div>

//                       <p className="text-sm font-extrabold text-orange-700 transition-colors duration-300 group-hover:text-orange-500">
//                         See the First Poster
//                       </p>

//                       <p className="mt-1 text-[11px] leading-4 text-slate-400">
//                         The design that started it all.
//                       </p>

//                     </div>

//                   </div>

//                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white transition-all duration-300 group-hover:rotate-[-12deg] group-hover:bg-orange-600">

//                     <ArrowRight size={19} />

//                   </div>

//                 </button>

//               </div>

//             </div>

//           </article>

//         </div>

//         {/* ================================================ */}
//         {/* CARD POSITION INDICATORS                         */}
//         {/* ================================================ */}

//         <div className="mt-5 flex items-center justify-center gap-2">

//           <button
//             type="button"
//             aria-label="Show our story"
//             aria-pressed={!showFirstPoster}
//             onClick={() => {
//               if (showFirstPoster) {
//                 setHasShuffled(true);
//                 setShowFirstPoster(false);
//               }
//             }}
//             className="flex h-7 items-center justify-center px-1"
//           >

//             <span
//               className={`h-1.5 rounded-full transition-all duration-500 ${
//                 !showFirstPoster
//                   ? "w-8 bg-gradient-to-r from-orange-600 to-orange-400"
//                   : "w-2 bg-orange-200"
//               }`}
//             />

//           </button>

//           <button
//             type="button"
//             aria-label="Show first poster"
//             aria-pressed={showFirstPoster}
//             onClick={() => {
//               if (!showFirstPoster) {
//                 setHasShuffled(true);
//                 setShowFirstPoster(true);
//               }
//             }}
//             className="flex h-7 items-center justify-center px-1"
//           >

//             <span
//               className={`h-1.5 rounded-full transition-all duration-500 ${
//                 showFirstPoster
//                   ? "w-8 bg-gradient-to-r from-orange-600 to-orange-400"
//                   : "w-2 bg-orange-200"
//               }`}
//             />

//           </button>

//         </div>

//       </div>

//     </div>

//   </div>

//   {/* ====================================================== */}
//   {/* SECTION ANIMATIONS                                     */}
//   {/* ====================================================== */}

//   <style>{`

//     /* ==================================================== */
//     /* ANIMATED ORANGE GRADIENT                             */
//     /* ==================================================== */

//     .em-origin-gradient {
//       background: linear-gradient(
//         120deg,
//         #9a3412,
//         #c2410c,
//         #ea580c,
//         #f97316,
//         #fb923c,
//         #f59e0b,
//         #c2410c
//       );

//       background-size: 500% 500%;
//       animation: emOriginGradient 14s ease infinite;
//     }

//     @keyframes emOriginGradient {

//       0% {
//         background-position: 0% 50%;
//       }

//       50% {
//         background-position: 100% 50%;
//       }

//       100% {
//         background-position: 0% 50%;
//       }

//     }


//     /* ==================================================== */
//     /* HORIZONTAL SLIDER                                    */
//     /* ==================================================== */

//     @keyframes emOriginSlide {

//       from {
//         transform: translateX(0);
//       }

//       to {
//         transform: translateX(-50%);
//       }

//     }

//     .em-origin-track {
//       animation: emOriginSlide 18s linear infinite;
//       will-change: transform;
//     }

//     .em-origin-slider:hover .em-origin-track {
//       animation-play-state: paused;
//     }


//     /* ==================================================== */
//     /* CARD STACK                                           */
//     /* ==================================================== */

//     .em-origin-stack {
//       display: grid;
//       grid-template-columns: minmax(0, 1fr);
//       perspective: 1400px;
//       --em-shuffle-distance: 20%;
//       --em-back-x: 8px;
//       --em-back-y: 9px;
//       --em-back-rotation: 3deg;
//     }

//     .em-story-card,
//     .em-poster-card {
//       grid-area: 1 / 1;
//       transform-origin: center center;
//       backface-visibility: hidden;
//     }

//     .em-story-card {
//       z-index: 3;
//       transform: none;
//     }

//     .em-poster-card {
//       z-index: 1;
//       transform:
//         translate(var(--em-back-x), var(--em-back-y))
//         rotate(var(--em-back-rotation));
//       pointer-events: none;
//     }


//     /* ==================================================== */
//     /* FRONT CARD MOVES BEHIND                              */
//     /* ==================================================== */

//     @keyframes emOriginShuffleBack {

//       0% {
//         z-index: 3;
//         transform: translate(0, 0) rotate(0deg) scale(1);
//         opacity: 1;
//       }

//       40% {
//         z-index: 3;
//         transform:
//           translate(calc(-1 * var(--em-shuffle-distance)), -5px)
//           rotate(-7deg)
//           scale(0.98);
//         opacity: 0.96;
//       }

//       49% {
//         z-index: 3;
//       }

//       50% {
//         z-index: 1;
//       }

//       75% {
//         z-index: 1;
//         transform: translate(-5%, 5px) rotate(1deg) scale(0.98);
//       }

//       100% {
//         z-index: 1;
//         transform:
//           translate(var(--em-back-x), var(--em-back-y))
//           rotate(var(--em-back-rotation))
//           scale(1);
//         opacity: 1;
//       }

//     }


//     /* ==================================================== */
//     /* BACK CARD MOVES TO FRONT                             */
//     /* ==================================================== */

//     @keyframes emOriginShuffleFront {

//       0% {
//         z-index: 1;
//         transform:
//           translate(var(--em-back-x), var(--em-back-y))
//           rotate(var(--em-back-rotation))
//           scale(1);
//         opacity: 1;
//       }

//       40% {
//         z-index: 1;
//         transform:
//           translate(var(--em-shuffle-distance), -8px)
//           rotate(7deg)
//           scale(0.98);
//         opacity: 0.96;
//       }

//       49% {
//         z-index: 1;
//       }

//       50% {
//         z-index: 3;
//       }

//       75% {
//         z-index: 3;
//         transform: translate(4%, -3px) rotate(2deg) scale(1.015);
//       }

//       100% {
//         z-index: 3;
//         transform: translate(0, 0) rotate(0deg) scale(1);
//         opacity: 1;
//       }

//     }


//     /* ==================================================== */
//     /* POSTER ACTIVE                                        */
//     /* ==================================================== */

//     .em-poster-active .em-story-card {
//       animation:
//         emOriginShuffleBack
//         850ms
//         cubic-bezier(0.4, 0, 0.2, 1)
//         both;

//       pointer-events: none;
//     }

//     .em-poster-active .em-poster-card {
//       animation:
//         emOriginShuffleFront
//         850ms
//         cubic-bezier(0.4, 0, 0.2, 1)
//         both;

//       pointer-events: auto;
//     }


//     /* ==================================================== */
//     /* STORY ACTIVE                                         */
//     /* ==================================================== */

//     .em-story-active .em-story-card {
//       animation:
//         emOriginShuffleFront
//         850ms
//         cubic-bezier(0.4, 0, 0.2, 1)
//         both;

//       pointer-events: auto;
//     }

//     .em-story-active .em-poster-card {
//       animation:
//         emOriginShuffleBack
//         850ms
//         cubic-bezier(0.4, 0, 0.2, 1)
//         both;

//       pointer-events: none;
//     }


//     /* ==================================================== */
//     /* PREVENT SHUFFLE ON INITIAL PAGE LOAD                 */
//     /* ==================================================== */

//     .em-initial-stack .em-story-card,
//     .em-initial-stack .em-poster-card {
//       animation: none !important;
//     }


//     /* ==================================================== */
//     /* MOBILE SHUFFLE                                       */
//     /* ==================================================== */

//     @media (max-width: 640px) {

//       .em-origin-stack {
//         --em-shuffle-distance: 9%;
//         --em-back-x: 5px;
//         --em-back-y: 6px;
//         --em-back-rotation: 2deg;
//       }

//     }


//     /* ==================================================== */
//     /* REDUCED MOTION                                       */
//     /* ==================================================== */

//     @media (prefers-reduced-motion: reduce) {

//       .em-origin-gradient {
//         animation: none;
//         background-position: 50% 50%;
//       }

//       .em-origin-track {
//         animation: none;
//         will-change: auto;
//       }

//       .em-origin-slider {
//         overflow-x: auto;
//         mask-image: none !important;
//         -webkit-mask-image: none !important;
//       }

//       .em-origin-track > div:nth-child(2) {
//         display: none;
//       }

//       .em-origin-stack .em-story-card,
//       .em-origin-stack .em-poster-card {
//         animation: none !important;
//       }

//       .em-story-active .em-story-card,
//       .em-poster-active .em-poster-card {
//         z-index: 3;
//         transform: none;
//       }

//       .em-story-active .em-poster-card,
//       .em-poster-active .em-story-card {
//         z-index: 1;
//         transform:
//           translate(var(--em-back-x), var(--em-back-y))
//           rotate(var(--em-back-rotation));
//       }

//     }

//   `}</style>

// </section>



// {/* ====================================================== */}
// {/* 03 — THE UNPLANNED BEGINNING                           */}
// {/* ====================================================== */}

// <section
//   id="the-unplanned-beginning"
//   className="relative isolate scroll-mt-24 overflow-hidden bg-[#fffaf5]"
// >

//   {/* ====================================================== */}
//   {/* DESKTOP — FULL WIDTH CURVED ORANGE BACKGROUND          */}
//   {/* ====================================================== */}

//   <div
//     aria-hidden="true"
//     className="em-unplanned-desktop-shape pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
//   >

//     <div className="em-unplanned-gradient absolute inset-0">

//       {/* ================================================ */}
//       {/* TOP RIGHT — BACKGROUND CIRCLES                   */}
//       {/* ================================================ */}

//       <div className="absolute -top-48 left-[23%] h-[520px] w-[520px] rounded-full border-[55px] border-white/[0.08]" />

//       <div className="absolute -top-36 left-[26%] h-[420px] w-[420px] rounded-full border border-white/20" />

//       <div className="absolute -top-24 left-[29%] h-[320px] w-[320px] rounded-full border-[25px] border-white/[0.06]" />

//       {/* ================================================ */}
//       {/* BOTTOM LEFT — BACKGROUND CIRCLES                 */}
//       {/* ================================================ */}

//       <div className="absolute -bottom-52 -left-40 h-[500px] w-[500px] rounded-full border-[50px] border-white/[0.08]" />

//       <div className="absolute -bottom-36 -left-24 h-[350px] w-[350px] rounded-full border border-white/20" />

//       <div className="absolute -bottom-20 -left-12 h-[240px] w-[240px] rounded-full border-[20px] border-white/[0.06]" />

//       {/* ================================================ */}
//       {/* SOFT BACKGROUND LIGHTS                           */}
//       {/* ================================================ */}

//       <div className="absolute left-[20%] top-0 h-72 w-72 rounded-full bg-amber-300/20 blur-[100px]" />

//       <div className="absolute -bottom-16 -left-16 h-80 w-80 rounded-full bg-orange-300/20 blur-[100px]" />

//     </div>

//   </div>

//   {/* ====================================================== */}
//   {/* SVG — REVERSED S-SHAPED CLIPPING PATH                  */}
//   {/* ====================================================== */}

//   {/* ====================================================== */}
// {/* SVG — REVERSED S-SHAPED CLIPPING PATH                  */}
// {/* ====================================================== */}

// <svg
//   aria-hidden="true"
//   width="0"
//   height="0"
//   className="pointer-events-none absolute"
// >
//   <defs>
//     <clipPath
//       id="em-unplanned-curve"
//       clipPathUnits="objectBoundingBox"
//     >
//       <path
//         d="
//           M 0,0
//           L 0.37,0
//           C 0.33,0.18 0.35,0.35 0.41,0.50
//           C 0.47,0.64 0.51,0.77 0.49,1
//           L 0,1
//           Z
//         "
//       />
//     </clipPath>
//   </defs>
// </svg>

//   {/* ====================================================== */}
//   {/* MAIN SECTION LAYOUT                                    */}
//   {/* ====================================================== */}

//   <div className="relative mx-auto w-full max-w-[1600px]">

//     <div className="grid lg:min-h-[650px] lg:grid-cols-[0.44fr_0.56fr]">

//       {/* ================================================== */}
//       {/* LEFT — ORIGINAL BRAND IDENTITY                     */}
//       {/* ================================================== */}

//       <div className="relative isolate flex min-h-[420px] min-w-0 flex-col overflow-hidden px-7 pb-20 pt-10 text-white sm:min-h-[500px] sm:px-12 sm:pt-12 lg:min-h-full lg:overflow-visible lg:py-16 lg:pl-16 lg:pr-[20%] xl:pl-24">

//         {/* ================================================ */}
//         {/* MOBILE — ANIMATED ORANGE BACKGROUND              */}
//         {/* ================================================ */}

//         <div
//           aria-hidden="true"
//           className="em-unplanned-gradient pointer-events-none absolute inset-0 -z-10 overflow-hidden lg:hidden"
//         >

//           {/* TOP RIGHT CIRCLES */}

//           <div className="absolute -right-32 -top-40 h-[380px] w-[380px] rounded-full border-[40px] border-white/10" />

//           <div className="absolute -right-20 -top-28 h-[280px] w-[280px] rounded-full border border-white/20" />

//           <div className="absolute -right-10 -top-16 h-[190px] w-[190px] rounded-full border-[20px] border-white/[0.06]" />

//           {/* BOTTOM LEFT CIRCLES */}

//           <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full border-[45px] border-white/10" />

//           <div className="absolute -bottom-28 -left-10 h-[300px] w-[300px] rounded-full border border-white/20" />

//           <div className="absolute -bottom-16 -left-4 h-[200px] w-[200px] rounded-full border-[20px] border-white/[0.06]" />

//         </div>

//         {/* ================================================ */}
//         {/* TOP LABEL                                        */}
//         {/* ================================================ */}

//         <div className="relative z-10 flex items-center gap-3">

//           <span className="h-[2px] w-9 shrink-0 rounded-full bg-white/80" />

//           <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-orange-50 sm:text-xs">

//             The Original Identity

//           </p>

//         </div>

//         {/* ================================================ */}
//         {/* ORIGINAL LOGO — MAIN VISUAL                      */}
//         {/* ================================================ */}

//         <div className="relative flex min-h-[280px] flex-1 items-center justify-center sm:min-h-[340px] lg:min-h-[380px]">

//           <div className="relative h-[280px] w-full sm:h-[340px] lg:h-[390px] xl:h-[420px]">

//             <Image
//               src="/images/companypage/companyculture/old_EM_logo.png"
//               alt="The original EasyMaster Graphics logo from 2022"
//               fill
//               sizes="(max-width: 1024px) 90vw, 650px"
//               className="scale-[1.2] object-contain drop-shadow-[0_8px_15px_rgba(124,45,18,0.15)] sm:scale-[1.3] lg:scale-[1.4]"
//             />

//           </div>

//         </div>

//         {/* ================================================ */}
//         {/* BOTTOM — CREATIVE BEGINNINGS AND YEAR            */}
//         {/* ================================================ */}

//         <div className="relative z-10 w-full lg:w-[calc(100%+4rem)] xl:w-[calc(100%+6rem)] 2xl:w-[calc(100%+7rem)]">

//           {/* ============================================== */}
//           {/* EXTENDED HORIZONTAL LINE                       */}
//           {/* ============================================== */}

//           <div className="h-px w-full bg-gradient-to-r from-white/25 via-white/60 to-white/35" />

//           {/* ============================================== */}
//           {/* RIGHT-ALIGNED FOOTER CONTENT                   */}
//           {/* ============================================== */}

//           <div className="flex items-center justify-between gap-4 pt-5 lg:justify-end lg:gap-16 xl:gap-64">

//             {/* CREATIVE BEGINNINGS */}

//             <div className="flex items-center gap-2.5">

//               <span className="h-2 w-2 shrink-0 rounded-full bg-amber-200 shadow-[0_0_10px_rgba(253,230,138,0.6)]" />

//               <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-orange-50 sm:text-xs">

//                 Creative Beginnings

//               </span>

//             </div>

//             {/* YEAR */}

//             <span className="shrink-0 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">

//               2022

//             </span>

//           </div>

//         </div>

//         {/* ================================================ */}
//         {/* MOBILE — FULL AREA SHINING EFFECT                */}
//         {/* ================================================ */}

//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 z-20 overflow-hidden lg:hidden"
//         >

//           <div className="em-unplanned-mobile-shine absolute" />

//         </div>

//         {/* ================================================ */}
//         {/* MOBILE — CURVED BOTTOM SEPARATION                */}
//         {/* ================================================ */}

//         <svg
//           aria-hidden="true"
//           viewBox="0 0 1440 100"
//           preserveAspectRatio="none"
//           className="pointer-events-none absolute -bottom-px left-0 z-30 h-[45px] w-full sm:h-[60px] lg:hidden"
//         >

//           <path
//             d="
//               M 0,60
//               C 280,130 520,5 800,30
//               C 1100,55 1250,85 1440,15
//               L 1440,100
//               L 0,100
//               Z
//             "
//             fill="#fffaf5"
//           />

//         </svg>

//       </div>

//       {/* ================================================== */}
//       {/* RIGHT — STORY CONTENT                              */}
//       {/* ================================================== */}

//       <div className="relative flex min-w-0 flex-col justify-center px-6 pb-16 pt-10 sm:px-10 sm:pb-20 lg:py-20 lg:pl-[13%] lg:pr-12 xl:pr-20">

//         <div className="w-full max-w-[720px]">

//           <SectionLabel>
//             The Unplanned Beginning
//           </SectionLabel>

//           {/* ============================================== */}
//           {/* MAIN HEADING                                   */}
//           {/* ============================================== */}

//           <h2 className="text-4xl font-extrabold leading-[1.15] tracking-[-0.05em] text-slate-950 sm:text-5xl xl:text-[60px]">

//             <span className="block">

//               No Grand Plan.

//             </span>

//             <span
//               className={`block pb-3 ${gradientText}`}
//               style={{ lineHeight: 1.18 }}
//             >

//               Just a Beginning.

//             </span>

//           </h2>

//           {/* ============================================== */}
//           {/* STORY PARAGRAPH 01                             */}
//           {/* ============================================== */}

//           <p className={`mt-5 ${bodyText}`}>

//             EasyMaster was not originally created with the
//             intention of becoming an IT company. It began
//             with graphic design, a small opportunity, and
//             the experience of creating something for someone.

//           </p>

//           {/* ============================================== */}
//           {/* STORY PARAGRAPH 02                             */}
//           {/* ============================================== */}

//           <p className={`mt-5 ${bodyText}`}>

//             As more opportunities appeared, we continued
//             working under the name{" "}

//             <span className="font-extrabold text-orange-600">

//               EasyMaster Graphics.

//             </span>

//             {" "}What began without a formal business plan
//             gradually developed into a journey with a
//             greater sense of direction.

//           </p>

//           {/* ============================================== */}
//           {/* INTERACTIVE LIGHTBULB STATEMENT                */}
//           {/* ============================================== */}

//           <div className="em-bulb-hover-area mt-8 flex items-center gap-5 border-t border-orange-200 pt-7 sm:gap-6">

//             {/* ============================================ */}
//             {/* COLOUR CHANGING LIGHTBULB                    */}
//             {/* ============================================ */}

//             <div
//               aria-hidden="true"
//               className="em-colour-bulb relative isolate flex h-[76px] w-[76px] shrink-0 items-center justify-center sm:h-[90px] sm:w-[90px]"
//             >

//               {/* SOFT AMBIENT LIGHT */}

//               <div className="em-colour-bulb-glow pointer-events-none absolute -inset-4 rounded-full" />

//               {/* ========================================== */}
//               {/* LIGHTBULB SVG                              */}
//               {/* ========================================== */}

//               <svg
//                 viewBox="0 0 80 80"
//                 fill="none"
//                 className="em-colour-bulb-svg relative h-[65px] w-[65px] overflow-visible sm:h-[76px] sm:w-[76px]"
//               >

//                 {/* LIGHT RAYS */}

//                 <g
//                   className="em-colour-bulb-rays"
//                   stroke="currentColor"
//                   strokeWidth="2.5"
//                   strokeLinecap="round"
//                 >

//                   <path d="M40 2V9" />

//                   <path d="M13 12L19 18" />

//                   <path d="M67 12L61 18" />

//                   <path d="M3 37H11" />

//                   <path d="M77 37H69" />

//                   <path d="M12 60L18 54" />

//                   <path d="M68 60L62 54" />

//                 </g>

//                 {/* BULB GLASS */}

//                 <path
//                   d="
//                     M29 55
//                     C29 48 19 44 19 31
//                     C19 19 28 11 40 11
//                     C52 11 61 19 61 31
//                     C61 44 51 48 51 55
//                     Z
//                   "
//                   fill="currentColor"
//                   stroke="currentColor"
//                   strokeWidth="2.4"
//                   strokeLinejoin="round"
//                 />

//                 {/* GLASS REFLECTION */}

//                 <path
//                   d="M26 29C26 23 31 19 36 18"
//                   stroke="white"
//                   strokeWidth="3"
//                   strokeLinecap="round"
//                   opacity="0.85"
//                 />

//                 {/* FILAMENT */}

//                 <path
//                   d="M33 54V35L40 41L47 35V54"
//                   stroke="#fff7ed"
//                   strokeWidth="2.2"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />

//                 {/* BULB BASE */}

//                 <g fill="currentColor">

//                   <rect
//                     x="29"
//                     y="56"
//                     width="22"
//                     height="5"
//                     rx="2"
//                   />

//                   <rect
//                     x="31"
//                     y="63"
//                     width="18"
//                     height="4"
//                     rx="2"
//                   />

//                   <rect
//                     x="34"
//                     y="69"
//                     width="12"
//                     height="4"
//                     rx="2"
//                   />

//                 </g>

//               </svg>

//             </div>

//             {/* ============================================ */}
//             {/* STATEMENT TEXT                               */}
//             {/* ============================================ */}

//             <div className="relative">

//               <p className="text-base font-extrabold leading-[1.65] tracking-[-0.02em] text-slate-900 sm:text-lg lg:text-[20px]">

//                 A small opportunity became the foundation

//                 <span className="block text-orange-600">

//                   for something bigger.

//                 </span>

//               </p>

//             </div>

//           </div>

//         </div>

//       </div>

//     </div>

//   </div>

//   {/* ====================================================== */}
//   {/* DESKTOP — FULL ORANGE AREA SHINING EFFECT              */}
//   {/* ====================================================== */}

//   <div
//     aria-hidden="true"
//     className="em-unplanned-desktop-shape pointer-events-none absolute inset-0 z-20 hidden overflow-hidden lg:block"
//   >

//     <div className="em-unplanned-desktop-shine absolute" />

//   </div>

//   {/* ====================================================== */}
//   {/* SECTION 03 — CUSTOM STYLES                             */}
//   {/* ====================================================== */}

//   <style>{`

//     /* ==================================================== */
//     /* DESKTOP — REVERSED CURVED ORANGE AREA                */
//     /* ==================================================== */

//     .em-unplanned-desktop-shape {

//       clip-path: url(#em-unplanned-curve);

//     }


//     /* ==================================================== */
//     /* ANIMATED ORANGE BACKGROUND                           */
//     /* ==================================================== */

//     .em-unplanned-gradient {

//       background: linear-gradient(
//         120deg,
//         #9a3412,
//         #c2410c,
//         #ea580c,
//         #f97316,
//         #fb923c,
//         #f59e0b,
//         #c2410c
//       );

//       background-size: 500% 500%;

//       animation:
//         emUnplannedGradient
//         14s
//         ease-in-out
//         infinite;

//     }

//     @keyframes emUnplannedGradient {

//       0%, 100% {

//         background-position: 0% 50%;

//       }

//       50% {

//         background-position: 100% 50%;

//       }

//     }


//     /* ==================================================== */
//     /* FULL ORANGE AREA — SHINING EFFECT                    */
//     /* ==================================================== */

//     .em-unplanned-desktop-shine,
//     .em-unplanned-mobile-shine {

//       top: -50%;

//       height: 200%;

//       background: linear-gradient(
//         90deg,
//         transparent 0%,
//         rgba(255,255,255,0.04) 15%,
//         rgba(255,255,255,0.18) 35%,
//         rgba(255,255,255,0.38) 50%,
//         rgba(255,255,255,0.18) 65%,
//         rgba(255,255,255,0.04) 85%,
//         transparent 100%
//       );

//       transform: skewX(-25deg);

//     }


//     /* ==================================================== */
//     /* DESKTOP — SHINING EFFECT                            */
//     /* ==================================================== */

//     .em-unplanned-desktop-shine {

//       left: -45%;

//       width: 22%;

//       animation:
//         emUnplannedDesktopShine
//         6s
//         ease-in-out
//         infinite;

//     }

//     @keyframes emUnplannedDesktopShine {

//       0%, 15% {

//         left: -45%;

//         opacity: 0;

//       }

//       23% {

//         opacity: 1;

//       }

//       55% {

//         left: 75%;

//         opacity: 1;

//       }

//       65%, 100% {

//         left: 75%;

//         opacity: 0;

//       }

//     }


//     /* ==================================================== */
//     /* MOBILE — SHINING EFFECT                             */
//     /* ==================================================== */

//     .em-unplanned-mobile-shine {

//       left: -85%;

//       width: 40%;

//       animation:
//         emUnplannedMobileShine
//         6s
//         ease-in-out
//         infinite;

//     }

//     @keyframes emUnplannedMobileShine {

//       0%, 15% {

//         left: -85%;

//         opacity: 0;

//       }

//       23% {

//         opacity: 1;

//       }

//       55% {

//         left: 155%;

//         opacity: 1;

//       }

//       65%, 100% {

//         left: 155%;

//         opacity: 0;

//       }

//     }


//     /* ==================================================== */
//     /* COLOUR CHANGING LIGHTBULB                            */
//     /* ==================================================== */

//     .em-colour-bulb {

//       color: #f97316;

//       animation:
//         emBulbColourChange
//         14s
//         ease-in-out
//         infinite;

//     }

//     @keyframes emBulbColourChange {

//       0%, 100% {

//         color: #9a3412;

//       }

//       16% {

//         color: #c2410c;

//       }

//       33% {

//         color: #ea580c;

//       }

//       50% {

//         color: #f97316;

//       }

//       66% {

//         color: #fb923c;

//       }

//       83% {

//         color: #f59e0b;

//       }

//     }


//     /* ==================================================== */
//     /* LIGHTBULB — DEFAULT STATE                            */
//     /* ==================================================== */

//     .em-colour-bulb-glow {

//       background: radial-gradient(
//         circle at 50% 40%,
//         currentColor 0%,
//         transparent 65%
//       );

//       opacity: 0;

//       filter: blur(10px);

//       transform: scale(0.85);

//       transition:
//         opacity 500ms ease,
//         transform 500ms ease;

//     }

//     .em-colour-bulb-svg {

//       filter: none;

//       transition: filter 500ms ease;

//     }

//     .em-colour-bulb-rays {

//       opacity: 0.35;

//       transition: opacity 500ms ease;

//     }


//     /* ==================================================== */
//     /* LIGHTBULB — HOVER AND TOUCH                          */
//     /* ==================================================== */

//     .em-bulb-hover-area:hover .em-colour-bulb-glow,
//     .em-bulb-hover-area:active .em-colour-bulb-glow {

//       opacity: 0.18;

//       transform: scale(1.05);

//     }

//     .em-bulb-hover-area:hover .em-colour-bulb-svg,
//     .em-bulb-hover-area:active .em-colour-bulb-svg {

//       filter: drop-shadow(0 0 4px currentColor);

//     }

//     .em-bulb-hover-area:hover .em-colour-bulb-rays,
//     .em-bulb-hover-area:active .em-colour-bulb-rays {

//       opacity: 1;

//     }


//     /* ==================================================== */
//     /* REDUCED MOTION                                       */
//     /* ==================================================== */

//     @media (prefers-reduced-motion: reduce) {

//       .em-unplanned-gradient,
//       .em-unplanned-desktop-shine,
//       .em-unplanned-mobile-shine,
//       .em-colour-bulb {

//         animation: none !important;

//       }

//       .em-unplanned-desktop-shine,
//       .em-unplanned-mobile-shine {

//         display: none;

//       }

//       .em-unplanned-gradient {

//         background-position: 50% 50%;

//       }

//       .em-colour-bulb {

//         color: #f97316;

//       }

//       .em-colour-bulb-glow,
//       .em-colour-bulb-svg,
//       .em-colour-bulb-rays {

//         transition: none !important;

//       }

//     }

//   `}</style>

// </section>


// {/* ====================================================== */}
// {/* 04 — OUR JOURNEY                                       */}
// {/* ====================================================== */}
// {/* ====================================================== */}
// {/* 04 — OUR JOURNEY                                       */}
// {/* ====================================================== */}

// <section
//   id="our-journey"
//   className="relative isolate scroll-mt-24 overflow-hidden bg-white px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
// >

//   {/* ==================================================== */}
//   {/* DECORATIVE BACKGROUND                                */}
//   {/* ==================================================== */}

//   <div
//     aria-hidden="true"
//     className="pointer-events-none absolute inset-0 overflow-hidden"
//   >

//     {/* TOP LEFT CIRCLES */}

//     <div className="absolute -left-64 -top-64 h-[620px] w-[620px] rounded-full border-[55px] border-orange-50" />

//     <div className="absolute -left-44 -top-44 h-[460px] w-[460px] rounded-full border border-orange-100" />

//     <div className="absolute -left-28 -top-28 h-[320px] w-[320px] rounded-full border-[25px] border-orange-50/70" />


//     {/* BOTTOM RIGHT CIRCLES */}

//     <div className="absolute -bottom-64 -right-64 h-[650px] w-[650px] rounded-full border-[60px] border-orange-50" />

//     <div className="absolute -bottom-44 -right-44 h-[480px] w-[480px] rounded-full border border-orange-100" />

//     <div className="absolute -bottom-28 -right-28 h-[320px] w-[320px] rounded-full border-[25px] border-orange-50/70" />


//     {/* AMBIENT GLOW */}

//     <div className="absolute left-1/2 top-[60%] h-[350px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-100/25 blur-[120px]" />

//   </div>


//   <div className="relative mx-auto w-full max-w-[1500px]">

//     {/* ================================================== */}
//     {/* SECTION HEADER                                     */}
//     {/* ================================================== */}

//     <div className="mx-auto max-w-7xl text-center">

//       {/* SECTION LABEL */}

//       <div className="mb-6 flex items-center justify-center gap-3">

//         <span className="h-[2px] w-10 rounded-full bg-orange-500" />

//         <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-orange-600">

//           Our Journey

//         </p>

//         <span className="h-[2px] w-10 rounded-full bg-orange-500" />

//       </div>


//       {/* MAIN HEADING */}

//       <h2 className="text-4xl font-extrabold leading-[1.15] tracking-[-0.055em] text-slate-950 sm:text-5xl lg:text-[58px] xl:text-[64px]">

//         <span className="block xl:inline">

//           One Journey.

//         </span>

//         {" "}

//         <span
//           className={`block pb-3 xl:inline ${gradientText}`}
//           style={{
//             lineHeight: 1.2,
//           }}
//         >

//           Many Turning Points.

//         </span>

//       </h2>


//       {/* DECORATIVE LINE */}

//       <div className="mt-6 flex items-center justify-center gap-2">

//         <span className="h-[3px] w-14 rounded-full bg-orange-600" />

//         <span className="h-[3px] w-4 rounded-full bg-orange-400" />

//         <span className="h-[3px] w-2 rounded-full bg-amber-300" />

//       </div>


//       {/* DESCRIPTION */}

//       <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 lg:text-[17px]">

//         From a single poster design to a Private Limited company,
//         every chapter represents a meaningful step in our story.

//       </p>

//     </div>


//     {/* ================================================== */}
//     {/* ROADMAP CONTAINER                                  */}
//     {/* ================================================== */}

//     <div
//       ref={journeyMapRef}
//       data-playing={journeyCanAnimate}
//       className="em-journey-map relative mx-auto mt-14 max-w-3xl xl:mt-16 xl:max-w-none"
//     >

//       {/* ================================================ */}
//       {/* DESKTOP ROAD SVG                                 */}
//       {/* ================================================ */}

//       <svg
//         aria-hidden="true"
//         viewBox={`0 0 ${JOURNEY_ROAD_WIDTH} ${JOURNEY_ROAD_HEIGHT}`}
//         preserveAspectRatio="xMidYMid meet"
//         fill="none"
//         className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible xl:block"
//       >

//         <defs>

//           {/* ROAD GRADIENT */}

//           <linearGradient
//             id="em-journey-road-gradient"
//             gradientUnits="userSpaceOnUse"
//             x1="60"
//             y1="0"
//             x2="1340"
//             y2="0"
//           >

//             <stop
//               offset="0%"
//               stopColor="#9a3412"
//             />

//             <stop
//               offset="15%"
//               stopColor="#c2410c"
//             />

//             <stop
//               offset="35%"
//               stopColor="#ea580c"
//             />

//             <stop
//               offset="55%"
//               stopColor="#f97316"
//             />

//             <stop
//               offset="75%"
//               stopColor="#fb923c"
//             />

//             <stop
//               offset="90%"
//               stopColor="#f59e0b"
//             />

//             <stop
//               offset="100%"
//               stopColor="#fbbf24"
//             />

//           </linearGradient>


//           {/* ROAD SHADOW */}

//           <filter
//             id="em-journey-road-shadow"
//             x="-20%"
//             y="-50%"
//             width="140%"
//             height="200%"
//           >

//             <feDropShadow
//               dx="0"
//               dy="5"
//               stdDeviation="6"
//               floodColor="#c2410c"
//               floodOpacity="0.13"
//             />

//           </filter>


//           {/* TRAVELLING LIGHT GLOW */}

//           <filter
//             id="em-journey-light-glow"
//             x="-200%"
//             y="-200%"
//             width="500%"
//             height="500%"
//           >

//             <feGaussianBlur stdDeviation="5" />

//           </filter>


//           {/* ROAD MARKING MASK */}

//           <mask
//             id="em-journey-road-mask"
//             maskUnits="userSpaceOnUse"
//             maskContentUnits="userSpaceOnUse"
//             x="0"
//             y="0"
//             width={JOURNEY_ROAD_WIDTH}
//             height={JOURNEY_ROAD_HEIGHT}
//           >

//             <path
//               data-em-road-draw
//               d={journeyRoadPath}
//               fill="none"
//               pathLength={1}
//               stroke="white"
//               strokeWidth="44"
//               strokeLinecap="round"
//               strokeDasharray="1 1"
//               strokeDashoffset="1"
//             />

//           </mask>

//         </defs>


//         {/* ============================================== */}
//         {/* FAINT ROAD — BEFORE ANIMATION                  */}
//         {/* ============================================== */}

//         <path
//           ref={journeyPathRef}
//           d={journeyRoadPath}
//           stroke="#fff1e5"
//           strokeWidth="62"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />

//         <path
//           d={journeyRoadPath}
//           stroke="#fed7aa"
//           strokeWidth="52"
//           strokeLinecap="round"
//           opacity="0.6"
//         />

//         <path
//           d={journeyRoadPath}
//           stroke="#fff7ed"
//           strokeWidth="42"
//           strokeLinecap="round"
//         />

//         <path
//           d={journeyRoadPath}
//           stroke="#fdba74"
//           strokeWidth="2"
//           strokeDasharray="12 12"
//           opacity="0.35"
//         />


//         {/* ============================================== */}
//         {/* ANIMATED ORANGE ROAD                           */}
//         {/* ============================================== */}

//         <g filter="url(#em-journey-road-shadow)">

//           {/* OUTER ROAD BORDER */}

//           <path
//             data-em-road-draw
//             d={journeyRoadPath}
//             pathLength={1}
//             stroke="#ffedd5"
//             strokeWidth="62"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeDasharray="1 1"
//             strokeDashoffset="1"
//           />

//           {/* INNER ROAD BORDER */}

//           <path
//             data-em-road-draw
//             d={journeyRoadPath}
//             pathLength={1}
//             stroke="#fdba74"
//             strokeWidth="52"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeDasharray="1 1"
//             strokeDashoffset="1"
//           />

//           {/* MAIN GRADIENT ROAD */}

//           <path
//             data-em-road-draw
//             d={journeyRoadPath}
//             pathLength={1}
//             stroke="url(#em-journey-road-gradient)"
//             strokeWidth="42"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeDasharray="1 1"
//             strokeDashoffset="1"
//           />

//           {/* ANIMATED WHITE ROAD MARKINGS */}

//           <path
//             d={journeyRoadPath}
//             stroke="white"
//             strokeWidth="2.5"
//             strokeLinecap="round"
//             strokeDasharray="14 14"
//             mask="url(#em-journey-road-mask)"
//             className="em-journey-road-markings"
//           />

//         </g>


//         {/* ============================================== */}
//         {/* CONNECTORS AND MILESTONE MARKERS               */}
//         {/* ============================================== */}

//         {journeyRoadPoints.map((point, index) => {

//           const isReached =
//             journeyReached > index;

//           const isActive =
//             journeyHighlightedCard === index;

//           const connectorEnd =
//             point.side === "bottom"
//               ? 365
//               : 130;


//           return (

//             <g key={index}>

//               {/* CONNECTOR LINE */}

//               <path
//                 d={`M${point.x} ${point.y} V${connectorEnd}`}
//                 pathLength={1}
//                 stroke={
//                   isActive
//                     ? "#c2410c"
//                     : "#f97316"
//                 }
//                 strokeWidth={
//                   isActive ? 3 : 2
//                 }
//                 strokeLinecap="round"
//                 strokeDasharray="1 1"
//                 strokeDashoffset={
//                   isReached ? 0 : 1
//                 }
//                 className="em-journey-connector"
//               />


//               {/* CONNECTOR END DOT */}

//               <circle
//                 cx={point.x}
//                 cy={connectorEnd}
//                 r="3.5"
//                 fill="#f97316"
//                 opacity={
//                   isReached ? 1 : 0
//                 }
//                 className="em-journey-marker"
//               />


//               {/* MILESTONE POINT */}

//               <g
//                 opacity={
//                   isReached ? 1 : 0
//                 }
//                 className="em-journey-marker"
//               >

//                 {/* ACTIVE GLOW */}

//                 <circle
//                   cx={point.x}
//                   cy={point.y}
//                   r="30"
//                   fill="#fdba74"
//                   opacity={
//                     isActive ? 0.5 : 0
//                   }
//                   className="em-journey-active-glow"
//                 />


//                 {/* OUTER CIRCLE */}

//                 <circle
//                   cx={point.x}
//                   cy={point.y}
//                   r="20"
//                   fill="#fff7ed"
//                   stroke="#fdba74"
//                   strokeWidth="2"
//                 />


//                 {/* INNER CIRCLE */}

//                 <circle
//                   cx={point.x}
//                   cy={point.y}
//                   r="13"
//                   fill="white"
//                   stroke="#ea580c"
//                   strokeWidth="3"
//                 />


//                 {/* CENTER POINT */}

//                 <circle
//                   cx={point.x}
//                   cy={point.y}
//                   r="6"
//                   fill="#ea580c"
//                 />

//               </g>

//             </g>

//           );

//         })}


//         {/* ============================================== */}
//         {/* TRAVELLING LIGHT                               */}
//         {/* ============================================== */}

//         <g
//           ref={journeyLightRef}
//           transform="translate(60 340)"
//           opacity={
//             journeyCompleted ? 0 : 1
//           }
//           className="em-journey-travel-light"
//         >

//           <circle
//             r="16"
//             fill="#fff7ed"
//             filter="url(#em-journey-light-glow)"
//           />

//           <circle
//             r="9"
//             fill="#fef3c7"
//             opacity="0.6"
//           />

//           <circle
//             r="5"
//             fill="white"
//           />

//         </g>

//       </svg>


//       {/* ================================================ */}
//       {/* DESKTOP START                                    */}
//       {/* ================================================ */}

//       <div
//         className="absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 xl:block"
//         style={{
//           left: `${(60 / JOURNEY_ROAD_WIDTH) * 100}%`,
//           top: `${(340 / JOURNEY_ROAD_HEIGHT) * 100}%`,
//         }}
//       >

//         <div className="relative flex flex-col items-center">

//           {/* START LABEL */}

//           <div className="absolute bottom-[calc(100%+14px)] w-[110px] text-center">

//             <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-600">

//               2022

//             </p>

//             <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 2xl:text-[30px]">

//               Start

//             </h3>

//           </div>


//           {/* START ICON */}

//           <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#9a3412] to-[#ea580c] text-white shadow-[0_0_0_5px_#ffedd5,0_8px_20px_rgba(194,65,12,0.2)] 2xl:h-[64px] 2xl:w-[64px]">

//             <Flag
//               size={25}
//               strokeWidth={1.8}
//             />

//           </div>

//         </div>

//       </div>


//       {/* ================================================ */}
//       {/* MOBILE VERTICAL ROAD                             */}
//       {/* ================================================ */}

//       <div
//         aria-hidden="true"
//         className="absolute bottom-8 left-[24px] top-6 w-[10px] -translate-x-1/2 overflow-hidden rounded-full border-2 border-orange-200 bg-gradient-to-b from-[#9a3412] via-[#f97316] to-[#f59e0b] xl:hidden"
//       >

//         <div className="em-journey-mobile-markings absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2" />

//       </div>


//       {/* ================================================ */}
//       {/* MOBILE START                                     */}
//       {/* ================================================ */}

//       <div className="relative mb-7 grid grid-cols-[48px_minmax(0,1fr)] items-center gap-4 xl:hidden">

//         <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#9a3412] to-[#ea580c] text-white shadow-[0_0_0_3px_#ffedd5]">

//           <Flag size={21} />

//         </div>

//         <div>

//           <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-orange-600">

//             Where It All Began

//           </p>

//           <h3 className="mt-1 text-2xl font-extrabold tracking-tight">

//             Start — 2022

//           </h3>

//         </div>

//       </div>


//       {/* ================================================ */}
//       {/* INTERACTIVE MILESTONE CARDS                      */}
//       {/* ================================================ */}

//       <div className="space-y-5 xl:space-y-0">

//         {milestones.map((milestone, index) => {

//           const point =
//             journeyRoadPoints[index];

//           if (!point) return null;

//           const Icon = milestone.icon;


//           /* CARD REVEAL */

//           const isRevealed =
//             journeyReached > index;


//           /* ACTIVE CARD */

//           const isActive =
//             journeyHighlightedCard === index;


//           /* AUTOMATIC SPOTLIGHT */

//           const isSpotlight =
//             journeyAutoSpotlight &&
//             journeyAutoCard === index;


//           /* DETAILS PANEL */

//           const isDetailOpen =
//             journeyActiveCard === index ||
//             journeyAutoDetailCard === index;


//           /* AUTOMATIC DETAILS */

//           const isAutomaticDetail =
//             journeyActiveCard !== index &&
//             journeyAutoDetailCard === index;


//           const detailId =
//             `journey-details-${index}`;


//           return (

//             <article
//               key={milestone.year}
//               data-em-mobile
//               data-visible={isRevealed}
//               data-side={point.side}
//               data-active={isActive}
//               data-spotlight={isSpotlight}
//               data-auto-detail={isAutomaticDetail}
//               className="em-journey-card relative grid grid-cols-[48px_minmax(0,1fr)] items-start gap-4"
//               style={{
//                 "--journey-x":
//                   `${(point.x / JOURNEY_ROAD_WIDTH) * 100}%`,
//               } as CSSProperties}


//               /* MANUAL HOVER */

//               onPointerEnter={(event) => {

//                 if (
//                   event.pointerType === "mouse"
//                 ) {

//                   setJourneyActiveCard(index);

//                 }

//               }}


//               onPointerLeave={(event) => {

//                 if (
//                   event.pointerType === "mouse" &&
//                   !event.currentTarget.querySelector(
//                     ":focus-visible"
//                   )
//                 ) {

//                   setJourneyActiveCard(
//                     (current) =>
//                       current === index
//                         ? null
//                         : current
//                   );

//                 }

//               }}

//             >

//               {/* ====================================== */}
//               {/* MOBILE MILESTONE ICON                  */}
//               {/* ====================================== */}

//               <div
//                 className={`relative z-10 mt-3 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br ${milestone.color} text-white shadow-[0_0_0_3px_#ffedd5] xl:hidden`}
//               >

//                 <Icon
//                   size={21}
//                   strokeWidth={1.7}
//                 />

//               </div>


//               {/* ====================================== */}
//               {/* CARD WRAPPER                           */}
//               {/* ====================================== */}

//               <div className="em-journey-card-inner relative min-w-0">

//                 {/* ==================================== */}
//                 {/* COMPACT MILESTONE CARD               */}
//                 {/* ==================================== */}

//                 <button
//                   type="button"
//                   aria-expanded={isDetailOpen}
//                   aria-controls={detailId}

//                   onClick={() => {

//                     setJourneyActiveCard(
//                       (current) =>
//                         current === index
//                           ? null
//                           : index
//                     );

//                   }}

//                   onFocus={(event) => {

//                     if (
//                       event.currentTarget.matches(
//                         ":focus-visible"
//                       )
//                     ) {

//                       setJourneyActiveCard(index);

//                     }

//                   }}

//                   onBlur={() => {

//                     setJourneyActiveCard(
//                       (current) =>
//                         current === index
//                           ? null
//                           : current
//                     );

//                   }}

//                   onKeyDown={(event) => {

//                     if (event.key === "Escape") {

//                       setJourneyActiveCard(null);

//                       setJourneyPaused(true);

//                     }

//                   }}

//                   className={`em-journey-compact-card group relative isolate block w-full overflow-hidden bg-gradient-to-br ${milestone.color} px-3 py-4 text-left text-white 2xl:px-4`}
//                   style={{
//                     clipPath:
//                       "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)",
//                   }}
//                 >

//                   {/* DECORATIVE CIRCLES */}

//                   <div className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full border-[20px] border-white/10" />

//                   <div className="pointer-events-none absolute -bottom-20 -left-10 h-36 w-36 rounded-full border-[18px] border-white/10" />


//                   {/* CHAPTER NUMBER */}

//                   <span
//                     aria-hidden="true"
//                     className="pointer-events-none absolute -bottom-3 right-1 select-none text-[65px] font-extrabold leading-none tracking-tighter text-white/10"
//                   >

//                     0{index + 1}

//                   </span>


//                   <div className="relative flex items-center gap-2.5">

//                     {/* MILESTONE ICON */}

//                     <div className="em-journey-card-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/15 transition-transform duration-300 2xl:h-12 2xl:w-12">

//                       <Icon
//                         size={21}
//                         strokeWidth={1.7}
//                       />

//                     </div>


//                     {/* YEAR AND LABEL */}

//                     <div className="min-w-0 flex-1">

//                       <p className="text-[29px] font-extrabold leading-none tracking-[-0.055em] 2xl:text-[36px]">

//                         {milestone.year}

//                       </p>

//                       <p className="mt-1.5 text-[9px] font-bold uppercase leading-[1.4] tracking-[0.06em] text-white 2xl:text-[10px]">

//                         {milestone.label}

//                       </p>

//                     </div>


//                     {/* DETAILS INDICATOR */}

//                     <ArrowUpRight
//                       size={15}
//                       strokeWidth={2}
//                       className="shrink-0 self-start text-white/80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                     />

//                   </div>


//                   {/* CARD SHINE */}

//                   <div className="em-journey-card-shine pointer-events-none absolute" />

//                 </button>


//                 {/* ==================================== */}
//                 {/* FLOATING STORY DETAILS               */}
//                 {/* ==================================== */}

//                 <div
//                   id={detailId}
//                   hidden={!isDetailOpen}
//                   className="em-journey-detail-panel"
//                 >

//                   <div className="relative overflow-hidden rounded-xl border border-orange-200 bg-white p-5 shadow-[0_15px_45px_rgba(124,45,18,0.16)]">

//                     {/* DECORATIVE WATERMARK */}

//                     <span
//                       aria-hidden="true"
//                       className="pointer-events-none absolute -bottom-5 -right-1 select-none text-[100px] font-extrabold leading-none tracking-tighter text-orange-50"
//                     >

//                       0{index + 1}

//                     </span>


//                     <div className="relative">

//                       {/* CHAPTER LABEL */}

//                       <div className="mb-3 flex items-center gap-2">

//                         <span className="h-[2px] w-6 rounded-full bg-orange-500" />

//                         <p className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-orange-600">

//                           Chapter 0{index + 1}

//                         </p>

//                       </div>


//                       {/* MILESTONE TITLE */}

//                       <h3 className="text-lg font-extrabold leading-[1.35] tracking-[-0.035em] text-slate-950">

//                         {milestone.title}

//                       </h3>


//                       {/* MILESTONE DESCRIPTION */}

//                       <p className="mt-3 text-[13px] leading-[1.85] text-slate-600">

//                         {milestone.description}

//                       </p>


//                       {/* DECORATIVE LINE */}

//                       <div className="mt-4 flex items-center gap-1.5">

//                         <span className="h-[2px] w-10 rounded-full bg-orange-500" />

//                         <span className="h-[2px] w-2 rounded-full bg-amber-300" />

//                       </div>

//                     </div>

//                   </div>

//                 </div>

//               </div>

//             </article>

//           );

//         })}

//       </div>


//       {/* ================================================ */}
//       {/* DESKTOP FUTURE                                   */}
//       {/* ================================================ */}

//       <div
//         className="absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 xl:block"
//         style={{
//           left: `${(1340 / JOURNEY_ROAD_WIDTH) * 100}%`,
//           top: `${(145 / JOURNEY_ROAD_HEIGHT) * 100}%`,
//         }}
//       >

//         <div
//           className="em-journey-future-reveal relative flex flex-col items-center"
//           data-visible={journeyCompleted}
//         >

//           {/* FUTURE LABEL */}

//           <div className="absolute bottom-[calc(100%+16px)] w-[150px] text-center">

//             <p className="text-[9px] font-extrabold uppercase tracking-[0.13em] text-orange-600">

//               The Next Chapter

//             </p>

//             <h3 className="mt-1 text-[29px] font-extrabold leading-none tracking-tight text-slate-950 2xl:text-[34px]">

//               Future

//             </h3>

//           </div>


//           {/* FUTURE GLOW */}

//           <div className="em-journey-future-glow pointer-events-none absolute -inset-4 rounded-full bg-amber-300/40 blur-xl" />


//           {/* FUTURE ROCKET */}

//           <div className="relative flex h-[62px] w-[62px] items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#c2410c] via-[#f97316] to-[#f59e0b] text-white shadow-[0_0_0_6px_#ffedd5,0_10px_25px_rgba(249,115,22,0.25)] 2xl:h-[70px] 2xl:w-[70px]">

//             <Rocket
//               size={29}
//               strokeWidth={1.7}
//               className="em-journey-rocket"
//             />

//             <Sparkles
//               size={13}
//               className="absolute right-1.5 top-1.5 text-amber-100"
//             />

//           </div>

//         </div>

//       </div>


//       {/* ================================================ */}
//       {/* MOBILE FUTURE                                    */}
//       {/* ================================================ */}

//       <div
//         data-em-mobile
//         className="em-journey-mobile-future-reveal relative mt-7 grid grid-cols-[48px_minmax(0,1fr)] items-center gap-4 xl:hidden"
//       >

//         <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_0_0_4px_#ffedd5]">

//           <Rocket size={23} />

//         </div>


//         <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#c2410c] via-[#f97316] to-[#f59e0b] p-5 text-white">

//           <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border-[25px] border-white/10" />


//           <div className="relative">

//             <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-orange-100">

//               The Next Chapter

//             </p>

//             <h3 className="mt-1 text-3xl font-extrabold tracking-tight">

//               Future

//             </h3>

//             <p className="mt-2 text-sm font-semibold">

//               Building a Brand That Lasts.

//             </p>

//           </div>

//         </div>

//       </div>

//     </div>


//     {/* ================================================== */}
//     {/* ROADMAP CONTROLS                                   */}
//     {/* ================================================== */}

//     <div className="mt-8 hidden flex-wrap items-center justify-center gap-5 xl:flex">

//       {/* HOVER INSTRUCTION */}

//       <div className="flex items-center gap-2.5">

//         <span className="relative flex h-2.5 w-2.5">

//           {journeyAutoRunning && (

//             <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-60 motion-reduce:animate-none" />

//           )}

//           <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500" />

//         </span>


//         <p className="text-xs font-medium text-slate-500">

//           Hover over a milestone to explore its story.

//         </p>

//       </div>


//       <span className="h-6 w-px bg-orange-200 motion-reduce:hidden" />


//       {/* PAUSE / RESUME ANIMATION */}

//       <button
//         type="button"
//         onClick={() => {

//           setJourneyPaused(
//             (previous) => !previous
//           );

//         }}
//         className="group inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2.5 text-xs font-bold text-orange-600 transition-all duration-300 hover:border-orange-500 hover:bg-orange-50 motion-reduce:hidden"
//       >

//         {journeyPaused ? (

//           <Play size={15} />

//         ) : (

//           <Pause size={15} />

//         )}

//         {journeyPaused
//           ? "Resume Animation"
//           : "Pause Animation"}

//       </button>


//       {/* REPLAY JOURNEY */}

//       <button
//         type="button"
//         onClick={replayJourney}
//         className="group inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2.5 text-xs font-bold text-orange-600 transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white motion-reduce:hidden"
//       >

//         <RotateCcw
//           size={15}
//           className="transition-transform duration-500 group-hover:-rotate-90"
//         />

//         Replay Journey

//       </button>

//     </div>


//     {/* MOBILE INSTRUCTION */}

//     <p className="mt-7 text-center text-xs font-medium text-slate-500 xl:hidden">

//       Tap a milestone to explore its story.

//     </p>

//   </div>


//   {/* ==================================================== */}
//   {/* CUSTOM CSS & ANIMATIONS                              */}
//   {/* ==================================================== */}

//   <style>{`

//     /* ================================================== */
//     /* DESKTOP ROADMAP                                    */
//     /* ================================================== */

//     @media (min-width: 1280px) {

//       #our-journey .em-journey-map {

//         width: 100%;

//         max-width: min(
//           1400px,
//           max(
//             1000px,
//             calc((100svh - 160px) * 2.8)
//           )
//         );

//         height: auto;

//         aspect-ratio: 1400 / 500;

//       }


//       /* ================================================ */
//       /* MILESTONE CARD POSITIONING                       */
//       /* ================================================ */

//       #our-journey .em-journey-card {

//         position: absolute;

//         display: block;

//         left: var(--journey-x);

//         width: 17.5%;

//         max-width: 240px;

//         z-index: 10;

//         transform: translateX(-50%);

//       }


//       /* BOTTOM CARDS */

//       #our-journey
//       .em-journey-card[data-side="bottom"] {

//         top: 73%;

//       }


//       /* TOP CARDS */

//       #our-journey
//       .em-journey-card[data-side="top"] {

//         bottom: 74%;

//       }


//       /* ACTIVE CARD LAYER */

//       #our-journey
//       .em-journey-card[data-active="true"] {

//         z-index: 40;

//       }


//       /* ================================================ */
//       /* INITIAL CARD REVEAL                              */
//       /* ================================================ */

//       #our-journey .em-journey-card-inner {

//         opacity: 0;

//         visibility: hidden;

//         filter: drop-shadow(
//           0 8px 12px rgba(194,65,12,0.1)
//         );

//         transition:
//           opacity 500ms ease 250ms,
//           transform 650ms
//           cubic-bezier(0.22,1,0.36,1) 250ms,
//           visibility 0s linear 250ms;

//       }


//       #our-journey
//       .em-journey-card[data-side="bottom"]
//       .em-journey-card-inner {

//         transform:
//           translateY(-18px)
//           scale(0.96);

//       }


//       #our-journey
//       .em-journey-card[data-side="top"]
//       .em-journey-card-inner {

//         transform:
//           translateY(18px)
//           scale(0.96);

//       }


//       #our-journey
//       .em-journey-card[data-visible="true"]
//       .em-journey-card-inner {

//         opacity: 1;

//         visibility: visible;

//         transform:
//           translateY(0)
//           scale(1);

//       }


//       /* ================================================ */
//       /* COMPACT CARD SIZE                                */
//       /* ================================================ */

//       #our-journey .em-journey-compact-card {

//         min-height: 76px;

//         padding-top: 12px;

//         padding-bottom: 12px;

//       }


//       /* ================================================ */
//       /* FLOATING DETAILS PANEL                           */
//       /* ================================================ */

//       #our-journey .em-journey-detail-panel {

//         position: absolute;

//         left: 50%;

//         width: 290px;

//         max-width: 32vw;

//         z-index: 50;

//         transform: translateX(-50%);

//       }


//       /* BOTTOM CARD DETAILS — OPEN UPWARD */

//       #our-journey
//       .em-journey-card[data-side="bottom"]
//       .em-journey-detail-panel {

//         bottom: 100%;

//         padding-bottom: 10px;

//       }


//       /* TOP CARD DETAILS — OPEN DOWNWARD */

//       #our-journey
//       .em-journey-card[data-side="top"]
//       .em-journey-detail-panel {

//         top: 100%;

//         padding-top: 10px;

//       }


//       /* ================================================ */
//       /* ROUND 02 — AUTOMATIC CARD SPOTLIGHT              */
//       /* ================================================ */

//       #our-journey
//       .em-journey-card[data-spotlight="true"] {

//         z-index: 45;

//       }


//       #our-journey
//       .em-journey-card[data-spotlight="true"]
//       .em-journey-compact-card {

//         animation:
//           emJourneyMilestoneSpotlight
//           ${JOURNEY_SPOTLIGHT_DURATION}ms
//           cubic-bezier(0.22,1,0.36,1)
//           both;

//       }


//       #our-journey
//       .em-journey-card[data-spotlight="true"]
//       .em-journey-card-inner {

//         animation:
//           emJourneySpotlightShadow
//           ${JOURNEY_SPOTLIGHT_DURATION}ms
//           ease-in-out
//           both;

//       }


//       /* ================================================ */
//       /* ROUND 03 — AUTOMATIC DETAILS POPUP               */
//       /* ================================================ */

//       #our-journey
//       .em-journey-card[data-auto-detail="true"] {

//         z-index: 50;

//       }


//       #our-journey
//       .em-journey-card[data-auto-detail="true"]
//       .em-journey-detail-panel {

//         pointer-events: none;

//       }


//       #our-journey
//       .em-journey-card[data-auto-detail="true"]
//       .em-journey-detail-panel:not([hidden]) > div {

//         animation:
//           emJourneyAutomaticPopup
//           ${JOURNEY_DETAILS_DURATION}ms
//           ease-in-out
//           both;

//       }

//     }


//     /* ================================================== */
//     /* GENERAL CARD INTERACTION                           */
//     /* ================================================== */

//     #our-journey .em-journey-compact-card {

//       cursor: pointer;

//       transform-origin: center;

//       transition:
//         filter 300ms ease,
//         transform 350ms ease;

//     }


//     #our-journey
//     .em-journey-card[data-active="true"]
//     .em-journey-compact-card {

//       filter: brightness(1.06);

//       transform: scale(1.025);

//     }


//     #our-journey
//     .em-journey-card[data-active="true"]
//     .em-journey-card-icon {

//       transform:
//         rotate(-7deg)
//         scale(1.04);

//     }


//     #our-journey
//     .em-journey-card-inner:focus-within {

//       outline: 2px solid #c2410c;

//       outline-offset: 5px;

//     }


//     /* ================================================== */
//     /* MANUAL DETAILS POPUP                               */
//     /* ================================================== */

//     #our-journey .em-journey-detail-panel[hidden] {

//       display: none;

//     }


//     #our-journey
//     .em-journey-detail-panel:not([hidden]) > div {

//       animation:
//         emJourneyDetailsIn
//         300ms
//         cubic-bezier(0.22,1,0.36,1)
//         both;

//     }


//     @keyframes emJourneyDetailsIn {

//       from {

//         opacity: 0;

//         transform:
//           translateY(8px)
//           scale(0.96);

//       }

//       to {

//         opacity: 1;

//         transform:
//           translateY(0)
//           scale(1);

//       }

//     }


//     /* ================================================== */
//     /* ROUND 02 — CARD ZOOM KEYFRAMES                     */
//     /* ================================================== */

//     @keyframes emJourneyMilestoneSpotlight {

//       0% {

//         transform: scale(1);

//         filter: brightness(1);

//       }

//       35% {

//         transform: scale(1.09);

//         filter: brightness(1.1);

//       }

//       65% {

//         transform: scale(1.07);

//         filter: brightness(1.07);

//       }

//       100% {

//         transform: scale(1);

//         filter: brightness(1);

//       }

//     }


//     /* SPOTLIGHT SHADOW */

//     @keyframes emJourneySpotlightShadow {

//       0%, 100% {

//         filter: drop-shadow(
//           0 8px 12px rgba(194,65,12,0.1)
//         );

//       }

//       45% {

//         filter: drop-shadow(
//           0 12px 22px rgba(249,115,22,0.28)
//         );

//       }

//     }


//     /* ================================================== */
//     /* ROUND 03 — AUTOMATIC POPUP KEYFRAMES               */
//     /* ================================================== */

//     @keyframes emJourneyAutomaticPopup {

//       0% {

//         opacity: 0;

//         transform:
//           translateY(10px)
//           scale(0.94);

//       }

//       10% {

//         opacity: 1;

//         transform:
//           translateY(0)
//           scale(1);

//       }

//       90% {

//         opacity: 1;

//         transform:
//           translateY(0)
//           scale(1);

//       }

//       100% {

//         opacity: 0;

//         transform:
//           translateY(6px)
//           scale(0.97);

//       }

//     }


//     /* ================================================== */
//     /* ROAD MARKINGS                                      */
//     /* ================================================== */

//     #our-journey .em-journey-road-markings {

//       animation:
//         emJourneyRoadMovement
//         1.6s
//         linear
//         infinite;

//     }


//     @keyframes emJourneyRoadMovement {

//       from {

//         stroke-dashoffset: 0;

//       }

//       to {

//         stroke-dashoffset: -28;

//       }

//     }


//     /* ================================================== */
//     /* CONNECTOR AND MARKER ANIMATIONS                    */
//     /* ================================================== */

//     #our-journey .em-journey-connector {

//       transition:
//         stroke-dashoffset 500ms ease,
//         stroke 300ms ease,
//         stroke-width 300ms ease;

//     }


//     #our-journey .em-journey-marker,

//     #our-journey .em-journey-active-glow,

//     #our-journey .em-journey-travel-light {

//       transition:
//         opacity 350ms ease;

//     }


//     /* ================================================== */
//     /* CARD SHINE                                         */
//     /* ================================================== */

//     #our-journey .em-journey-card-shine {

//       top: -60%;

//       left: -100%;

//       width: 45%;

//       height: 220%;

//       background: linear-gradient(
//         90deg,
//         transparent,
//         rgba(255,255,255,0.35),
//         transparent
//       );

//       transform: skewX(-25deg);

//     }


//     #our-journey
//     .em-journey-card[data-active="true"]
//     .em-journey-card-shine {

//       animation:
//         emJourneyCompactShine
//         1s
//         ease-in-out;

//     }


//     @keyframes emJourneyCompactShine {

//       from {

//         left: -100%;

//       }

//       to {

//         left: 160%;

//       }

//     }


//     /* ================================================== */
//     /* FUTURE REVEAL                                      */
//     /* ================================================== */

//     #our-journey .em-journey-future-reveal {

//       opacity: 0;

//       visibility: hidden;

//       transform: scale(0.5);

//       transition:
//         opacity 700ms ease,
//         transform 800ms
//         cubic-bezier(0.22,1,0.36,1);

//     }


//     #our-journey
//     .em-journey-future-reveal[data-visible="true"] {

//       opacity: 1;

//       visibility: visible;

//       transform: scale(1);

//     }


//     /* FUTURE GLOW */

//     #our-journey .em-journey-future-glow {

//       animation:
//         emJourneyFutureGlow
//         3.5s
//         ease-in-out
//         infinite;

//     }


//     @keyframes emJourneyFutureGlow {

//       0%, 100% {

//         opacity: 0.3;

//         transform: scale(0.9);

//       }

//       50% {

//         opacity: 0.8;

//         transform: scale(1.15);

//       }

//     }


//     /* ROCKET FLOAT */

//     #our-journey .em-journey-rocket {

//       animation:
//         emJourneyRocketFloat
//         3s
//         ease-in-out
//         infinite;

//     }


//     @keyframes emJourneyRocketFloat {

//       0%, 100% {

//         transform: translateY(0);

//       }

//       50% {

//         transform: translateY(-4px);

//       }

//     }


//     /* ================================================== */
//     /* PAUSE CONTINUOUS DECORATIVE ANIMATIONS              */
//     /* ================================================== */

//     #our-journey
//     .em-journey-map[data-playing="false"]
//     .em-journey-road-markings,

//     #our-journey
//     .em-journey-map[data-playing="false"]
//     .em-journey-future-glow,

//     #our-journey
//     .em-journey-map[data-playing="false"]
//     .em-journey-rocket {

//       animation-play-state: paused;

//     }


//     /* ================================================== */
//     /* MOBILE & TABLET LAYOUT                             */
//     /* ================================================== */

//     @media (max-width: 1279px) {

//       #our-journey .em-journey-detail-panel {

//         position: relative;

//         width: 100%;

//         margin-top: 10px;

//       }


//       #our-journey .em-journey-card,

//       #our-journey .em-journey-mobile-future-reveal {

//         transition:
//           opacity 600ms ease,
//           transform 700ms ease;

//       }


//       #our-journey
//       .em-journey-card[data-mobile-visible="false"],

//       #our-journey
//       .em-journey-mobile-future-reveal[data-mobile-visible="false"] {

//         opacity: 0;

//         transform: translateY(20px);

//       }


//       #our-journey
//       .em-journey-card[data-mobile-visible="true"],

//       #our-journey
//       .em-journey-mobile-future-reveal[data-mobile-visible="true"] {

//         opacity: 1;

//         transform: translateY(0);

//       }

//     }


//     /* MOBILE ROAD MARKINGS */

//     #our-journey .em-journey-mobile-markings {

//       background: repeating-linear-gradient(
//         to bottom,
//         white 0px,
//         white 10px,
//         transparent 10px,
//         transparent 20px
//       );

//       background-size: 100% 20px;

//       animation:
//         emJourneyMobileRoad
//         1.5s
//         linear
//         infinite;

//     }

//     @keyframes emJourneyMobileRoad {

//       from {
//         background-position: 0 0;
//       }

//       to {
//         background-position: 0 20px;
//       }

//     }


//     /* ================================================== */
//     /* REDUCED MOTION                                     */
//     /* ================================================== */

//     @media (prefers-reduced-motion: reduce) {

//       #our-journey *,

//       #our-journey *::before,

//       #our-journey *::after {

//         animation: none !important;

//         transition: none !important;

//       }


//       #our-journey .em-journey-card-inner,

//       #our-journey .em-journey-future-reveal,

//       #our-journey .em-journey-mobile-future-reveal {

//         opacity: 1 !important;

//         visibility: visible !important;

//         transform: none !important;

//       }


//       #our-journey .em-journey-card {

//         opacity: 1 !important;

//       }


//       #our-journey [data-em-road-draw],
//       #our-journey .em-journey-connector {

//         stroke-dashoffset: 0 !important;

//       }


//       #our-journey .em-journey-marker {

//         opacity: 1 !important;

//       }


//       #our-journey .em-journey-travel-light,

//       #our-journey .em-journey-card-shine {

//         display: none;

//       }

//     }


//     @media (prefers-reduced-motion: reduce)
//     and (max-width: 1279px) {

//       #our-journey .em-journey-card {

//         transform: none !important;

//       }

//     }

//   `}</style>

// </section>

//       {/* ====================================================== */}
//       {/* 05 — THE CHALLENGES THAT SHAPED US                     */}
//       {/* ====================================================== */}

//       <section
//         id="challenges"
//         className={`relative scroll-mt-24 overflow-hidden bg-white ${sectionSpacing}`}
//       >
//         <div className={sectionContainer}>
//           <div className="grid items-end gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
//             <div>
//               <SectionLabel>Lessons Along the Way</SectionLabel>

//               <h2 className={sectionHeading}>
//                 The Challenges
//                 <span className={`block ${gradientText}`}>
//                   That Shaped Us.
//                 </span>
//               </h2>
//             </div>

//             <div className="border-l-[3px] border-orange-500 bg-orange-50/70 p-6 sm:p-8">
//               <p className={bodyText}>
//                 Our journey was never a straight road. There
//                 were challenges, interruptions, and moments
//                 when progress came to a standstill. Yet each
//                 time, we found a way to continue.
//               </p>
//             </div>
//           </div>

//           {/* CHALLENGE CARDS */}

//           <div className="mt-14 grid gap-5 md:grid-cols-3">
//             {challenges.map((item) => {
//               const Icon = item.icon;

//               return (
//                 <article
//                   key={item.number}
//                   className={`group relative isolate overflow-hidden rounded-[1.8rem] bg-gradient-to-br ${item.color} p-7 text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-500/20 sm:p-8`}
//                 >
//                   <span className="pointer-events-none absolute -right-3 -top-7 text-[140px] font-extrabold leading-none tracking-[-0.08em] text-white/10">
//                     {item.number}
//                   </span>

//                   <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border-[32px] border-white/10" />

//                   <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-sm transition-transform duration-500 group-hover:rotate-[-6deg]">
//                     <Icon size={26} strokeWidth={1.7} />
//                   </div>

//                   <p className="relative mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">
//                     {item.label}
//                   </p>

//                   <h3 className="relative mt-3 text-2xl font-extrabold leading-tight tracking-tight">
//                     {item.title}
//                   </h3>

//                   <p className="relative mt-4 text-sm leading-7 text-white">
//                     {item.description}
//                   </p>

//                   <div className="relative mt-8 h-[3px] w-10 rounded-full bg-white/80 transition-all duration-500 group-hover:w-20" />
//                 </article>
//               );
//             })}
//           </div>

//           <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-orange-100 bg-gradient-to-r from-orange-50 to-amber-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
//             <p className="max-w-3xl text-base font-bold leading-7 text-slate-800">
//               The journey was not defined by how many times
//               we stopped, but by our willingness to start again.
//             </p>

//             <span className="shrink-0 text-xs font-extrabold uppercase tracking-[0.18em] text-orange-700">
//               Keep Moving Forward
//             </span>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 06 — OUR EVOLUTION                                     */}
//       {/* ====================================================== */}

//       <section
//         id="our-evolution"
//         className={`relative scroll-mt-24 overflow-hidden bg-[#fffaf5] ${sectionSpacing}`}
//       >
//         <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-orange-200/30 blur-[140px]" />

//         <div className={sectionContainer}>
//           <div className="mx-auto max-w-3xl text-center">
//             <SectionLabel center>Our Evolution</SectionLabel>

//             <h2 className={sectionHeading}>
//               From Creative Roots
//               <span className={`block ${gradientText}`}>
//                 To Digital Possibilities.
//               </span>
//             </h2>

//             <p className={`mx-auto mt-6 max-w-2xl ${bodyText}`}>
//               EasyMaster did not begin as an IT company.
//               Our identity evolved through creativity,
//               new opportunities, and an expanding interest,t
//               in technology.
//             </p>
//           </div>

//           {/* EVOLUTION CARDS */}

//           <div className="mt-16 grid gap-6 lg:grid-cols-3">
//             {evolution.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <article
//                   key={item.number}
//                   className="group relative"
//                 >
//                   <div className="flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-orange-100 bg-white shadow-[0_20px_60px_-40px_rgba(194,65,12,0.3)] transition-all duration-500 hover:-translate-y-2">
//                     <div
//                       className={`relative isolate overflow-hidden bg-gradient-to-br ${item.color} p-7 text-white`}
//                     >
//                       <span className="absolute -right-2 -top-6 text-[125px] font-extrabold leading-none tracking-[-0.08em] text-white/10">
//                         {item.number}
//                       </span>

//                       <div className="relative flex items-center justify-between gap-3">
//                         <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/15">
//                           <Icon size={27} strokeWidth={1.6} />
//                         </div>

//                         <span className="rounded-full border border-white/30 bg-white/10 px-3 py-2 text-xs font-bold">
//                           {item.period}
//                         </span>
//                       </div>

//                       <p className="relative mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">
//                         {item.label}
//                       </p>

//                       <h3 className="relative mt-3 min-h-[64px] text-2xl font-extrabold leading-tight tracking-tight">
//                         {item.title}
//                       </h3>
//                     </div>

//                     <div className="flex flex-1 flex-col p-7">
//                       <p className="text-sm leading-7 text-slate-600">
//                         {item.description}
//                       </p>

//                       <div className="mt-auto pt-7">
//                         <div className="flex flex-wrap gap-2">
//                           {item.tags.map((tag) => (
//                             <span
//                               key={tag}
//                               className="rounded-full border border-orange-100 bg-orange-50 px-3 py-2 text-[10px] font-bold text-orange-700"
//                             >
//                               {tag}
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {index < evolution.length - 1 && (
//                     <div className="absolute -right-[25px] top-[42%] z-20 hidden h-7 w-7 items-center justify-center rounded-full border border-orange-200 bg-white text-orange-600 lg:flex">
//                       <ArrowRight size={15} />
//                     </div>
//                   )}
//                 </article>
//               );
//             })}
//           </div>

//           <div className="mt-12 flex items-center justify-center gap-4 text-center">
//             <span className="h-px w-10 bg-orange-300" />

//             <p className="text-sm font-bold text-slate-600">
//               Different chapters. One continuing journey.
//             </p>

//             <span className="h-px w-10 bg-orange-300" />
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 07 — STORY STATEMENT                                   */}
//       {/* ====================================================== */}

//       <section
//         className={`relative isolate overflow-hidden bg-[#100400] text-white ${sectionSpacing}`}
//       >
//         <div className="pointer-events-none absolute inset-0">
//           <div className="absolute inset-0 bg-gradient-to-br from-[#1a0700] via-[#431407] to-[#321000]" />

//           <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-500/25 blur-[130px]" />

//           <div className="absolute -bottom-40 left-[20%] h-96 w-96 rounded-full bg-amber-500/15 blur-[130px]" />

//           <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
//         </div>

//         <div className={sectionContainer}>
//           <div className="grid items-center gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
//             <div>
//               <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] border border-orange-300/25 bg-orange-500/10 text-orange-300">
//                 <Quote size={40} strokeWidth={1.4} />
//               </div>

//               <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
//                 What Our Journey Taught Us
//               </p>
//             </div>

//             <div>
//               <p className="text-3xl font-extrabold leading-[1.2] tracking-[-0.04em] sm:text-4xl lg:text-[52px]">
//                 We didn&apos;t start with a company.
//                 <span className="mt-2 block bg-gradient-to-r from-orange-300 via-amber-300 to-orange-400 bg-clip-text text-transparent">
//                   We started with an opportunity.
//                 </span>
//               </p>

//               <p className="mt-7 max-w-2xl text-base leading-8 text-orange-50/75">
//                 What followed was a journey of creativity,
//                 challenges, determination, and the willingness
//                 to keep moving forward.
//               </p>

//               <div className="mt-8 h-[3px] w-24 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 08 — EASYMASTER TODAY                                  */}
//       {/* ====================================================== */}

//       <section
//         id="easymaster-today"
//         className={`relative scroll-mt-24 overflow-hidden bg-white ${sectionSpacing}`}
//       >
//         <div className={sectionContainer}>
//           <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
//             {/* LEFT */}

//             <div>
//               <SectionLabel>The Present — 2026</SectionLabel>

//               <h2 className={sectionHeading}>
//                 EasyMaster
//                 <span className={`block ${gradientText}`}>
//                   Today.
//                 </span>
//               </h2>

//               <p className={`mt-7 ${bodyText}`}>
//                 Today, EasyMaster IT Solutions represents the
//                 evolution of a creative journey that began
//                 with graphic design in 2022.
//               </p>

//               <p className={`mt-5 ${bodyText}`}>
//                 Becoming a Private Limited company in 2026
//                 marked a new chapter in our story, bringing
//                 together our creative background, experience
//                 in web development, and ambition to grow
//                 within the technology industry.
//               </p>

//               <p className={`mt-5 ${bodyText}`}>
//                 Although our identity has evolved, the
//                 determination that shaped our early journey
//                 remains an important part of who we are today.
//               </p>

//               <Link
//                 href="/company/about"
//                 className="group mt-9 inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20"
//               >
//                 Discover Our Foundation
//                 <ArrowRight
//                   size={17}
//                   className="transition-transform group-hover:translate-x-1"
//                 />
//               </Link>
//             </div>

//             {/* RIGHT */}

//             <div className="relative">
//               <div className="absolute -inset-5 rounded-[2.5rem] bg-orange-200/40 blur-2xl" />

//               <div className="relative overflow-hidden rounded-[2rem] border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-amber-100/70 p-8 shadow-[0_25px_65px_-40px_rgba(234,88,12,0.3)] sm:p-10">
//                 <span className="pointer-events-none absolute -bottom-7 right-0 text-[130px] font-extrabold leading-none tracking-[-0.08em] text-orange-500/[0.06]">
//                   2026
//                 </span>

//                 <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-amber-400 text-white shadow-lg shadow-orange-500/20">
//                   <Building2 size={31} strokeWidth={1.7} />
//                 </div>

//                 <p className="relative mt-8 text-[10px] font-bold uppercase tracking-[0.22em] text-orange-600">
//                   Our Current Identity
//                 </p>

//                 <h3 className="relative mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-4xl">
//                   EasyMaster
//                   <span className={`block ${gradientText}`}>
//                     IT Solutions.
//                   </span>
//                 </h3>

//                 <span className="relative mt-5 inline-flex rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold text-orange-700">
//                   Private Limited Company
//                 </span>

//                 <div className="relative mt-8 space-y-4 border-t border-orange-200 pt-7">
//                   {[
//                     { icon: Palette, text: "Creative Roots" },
//                     { icon: Code2, text: "Technology & Development" },
//                     { icon: Rocket, text: "A Growing Vision" },
//                   ].map((item) => {
//                     const Icon = item.icon;

//                     return (
//                       <div
//                         key={item.text}
//                         className="flex items-center gap-3"
//                       >
//                         <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
//                           <Icon size={19} />
//                         </div>

//                         <p className="text-sm font-bold text-slate-700">
//                           {item.text}
//                         </p>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 09 — OUR STORY IN NUMBERS                              */}
//       {/* ====================================================== */}

//       <section
//         id="story-in-numbers"
//         className={`relative scroll-mt-24 overflow-hidden bg-[#faf7f3] ${sectionSpacing}`}
//       >
//         <div className={sectionContainer}>
//           <div className="mx-auto max-w-3xl text-center">
//             <SectionLabel center>Our Story in Numbers</SectionLabel>

//             <h2 className={sectionHeading}>
//               Small Beginnings.
//               <span className={`block ${gradientText}`}>
//                 Meaningful Milestones.
//               </span>
//             </h2>

//             <p className={`mx-auto mt-6 max-w-2xl ${bodyText}`}>
//               Behind every milestone is a moment that helped
//               shape the direction of EasyMaster.
//             </p>
//           </div>

//           <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             {storyNumbers.map((item) => (
//               <article
//                 key={item.title}
//                 className={`group relative isolate min-h-[260px] overflow-hidden rounded-[1.8rem] ${item.color} p-7 text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-500/20`}
//               >
//                 <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border-[30px] border-white/10 transition-transform duration-700 group-hover:scale-125" />

//                 <div className="relative flex items-center justify-between gap-2">
//                   <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
//                     {item.label}
//                   </span>

//                   <ArrowUpRight
//                     size={20}
//                     className="text-white/80 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
//                   />
//                 </div>

//                 <p className="relative mt-9 text-5xl font-extrabold tracking-[-0.07em] xl:text-[60px]">
//                   {item.value}
//                 </p>

//                 <h3 className="relative mt-4 text-lg font-extrabold tracking-tight">
//                   {item.title}
//                 </h3>

//                 <p className="relative mt-3 text-sm leading-7 text-white">
//                   {item.description}
//                 </p>

//                 <div className="relative mt-6 h-[3px] w-9 rounded-full bg-white/80 transition-all duration-500 group-hover:w-16" />
//               </article>
//             ))}
//           </div>

//           <p className="mt-10 text-center text-sm font-bold leading-7 text-slate-600">
//             The milestones mark our journey. The story is still
//             being written.
//           </p>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 10 — LOOKING AHEAD                                     */}
//       {/* ====================================================== */}

//       <section
//         id="looking-ahead"
//         className={`relative scroll-mt-24 overflow-hidden bg-white ${sectionSpacing}`}
//       >
//         <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-orange-100/60 blur-[130px]" />

//         <div className={sectionContainer}>
//           <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
//             {/* LEFT — FUTURE VISUAL */}

//             <div className="relative mx-auto w-full max-w-md">
//               <div className="relative flex min-h-[350px] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#7c2d12] via-[#c2410c] to-[#f97316] p-8 text-white">
//                 <div className="pointer-events-none absolute h-64 w-64 rounded-full border border-white/15" />

//                 <div className="pointer-events-none absolute h-80 w-80 rounded-full border border-white/10" />

//                 <div className="pointer-events-none absolute h-[400px] w-[400px] rounded-full border border-white/10" />

//                 <div className="relative flex h-28 w-28 items-center justify-center rounded-[2rem] border border-white/30 bg-white/15 shadow-xl backdrop-blur-sm">
//                   <Rocket size={60} strokeWidth={1.2} />
//                 </div>

//                 <p className="relative mt-9 text-xs font-bold uppercase tracking-[0.22em] text-orange-100">
//                   The Next Chapter
//                 </p>

//                 <h3 className="relative mt-3 text-center text-3xl font-extrabold tracking-tight">
//                   A Bigger Vision.
//                 </h3>

//                 <p className="relative mt-3 text-center text-sm text-orange-100">
//                   Create. Evolve. Move Forward.
//                 </p>
//               </div>
//             </div>

//             {/* RIGHT — CONTENT */}

//             <div>
//               <SectionLabel>Looking Ahead</SectionLabel>

//               <h2 className={sectionHeading}>
//                 The Road Does Not
//                 <span className={`block ${gradientText}`}>
//                   End Here.
//                 </span>
//               </h2>

//               <p className={`mt-7 ${bodyText}`}>
//                 Our ambition is to build EasyMaster IT Solutions
//                 into a recognized and trusted technology brand.
//               </p>

//               <p className={`mt-5 ${bodyText}`}>
//                 While our journey began with graphic design,
//                 our future extends beyond it. We look forward
//                 to expanding our capabilities, exploring new
//                 technologies, and creating meaningful digital
//                 solutions.
//               </p>

//               <p className={`mt-5 ${bodyText}`}>
//                 The experiences that brought us here will
//                 continue to guide us as we work toward the
//                 next chapter of EasyMaster.
//               </p>

//               <div className="mt-9 flex items-center gap-4 border-t border-orange-200 pt-7">
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
//                   <ArrowUpRight size={23} />
//                 </div>

//                 <p className="text-lg font-extrabold tracking-tight">
//                   From one small beginning to a bigger future.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 11 — FINAL CTA                                         */}
//       {/* ====================================================== */}

//       <section
//         className="em-story-cta relative isolate w-full overflow-hidden py-20 text-white lg:py-24"
//         style={{
//           backgroundImage:
//             "linear-gradient(120deg, #c2410c, #ea580c, #f97316, #fb923c, #f59e0b, #c2410c)",
//           backgroundSize: "500% 500%",
//         }}
//       >
//         {/* Animated Circles */}

//         <div className="em-story-circle-one pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[48px] border-white/10" />

//         <div className="em-story-circle-two pointer-events-none absolute -bottom-40 left-[18%] h-96 w-96 rounded-full border-[55px] border-white/10" />

//         <div className="pointer-events-none absolute inset-0 bg-[#431407]/30" />

//         <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
//           <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
//             {/* CTA CONTENT */}

//             <div className="max-w-4xl">
//               <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-50">
//                 The Journey Continues
//               </p>

//               <h2 className="mt-5 text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">
//                 Every Story Leads
//                 <span className="block text-orange-100">
//                   To What Comes Next.
//                 </span>
//               </h2>

//               <p className="mt-7 max-w-2xl text-base leading-8 text-white">
//                 Discover the foundation behind our journey,
//                 explore the people behind our work, and learn
//                 more about the vision that continues to move
//                 EasyMaster forward.
//               </p>
//             </div>

//             {/* CTA BUTTONS */}

//             <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
//               <Link
//                 href="/company/team"
//                 className="group inline-flex min-w-[220px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-orange-700 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50 hover:shadow-xl"
//               >
//                 Meet Our Team

//                 <Users
//                   size={18}
//                   className="transition-transform group-hover:scale-110"
//                 />
//               </Link>

//               <Link
//                 href="/company/about"
//                 className="group inline-flex min-w-[220px] items-center justify-center gap-3 rounded-full border border-white/50 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
//               >
//                 Explore Our Foundation

//                 <Compass size={18} />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* PAGE ANIMATIONS                                        */}
//       {/* ====================================================== */}

//       <style>{`
//         @keyframes emStoryGradient {
//           0% {
//             background-position: 0% 50%;
//           }

//           50% {
//             background-position: 100% 50%;
//           }

//           100% {
//             background-position: 0% 50%;
//           }
//         }

//         @keyframes emStoryCircleOne {
//           0%, 100% {
//             transform: translate(0, 0) scale(1);
//           }

//           50% {
//             transform: translate(-30px, 28px) scale(1.08);
//           }
//         }

//         @keyframes emStoryCircleTwo {
//           0%, 100% {
//             transform: translate(0, 0) scale(1);
//           }

//           50% {
//             transform: translate(38px, -25px) scale(0.94);
//           }
//         }

//         .em-story-cta {
//           animation: emStoryGradient 18s ease-in-out infinite;
//         }

//         .em-story-circle-one {
//           animation: emStoryCircleOne 18s ease-in-out infinite;
//         }

//         .em-story-circle-two {
//           animation: emStoryCircleTwo 20s ease-in-out infinite;
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .em-story-cta,
//           .em-story-circle-one,
//           .em-story-circle-two {
//             animation: none;
//           }
//         }
//       `}</style>
//     </main>
//   );
// }











"use client";

import Link from "next/link";
import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Code2,
  Compass,
  Handshake,
  HeartHandshake,
  Flag,
  Lightbulb,
  Palette,
  PenTool,
  Rocket,
  Sparkles,
  Layers3,
  Quote,
  RefreshCw,
  UserRound,
Pause,
Play,
CalendarDays,
  Smartphone,
  RotateCcw,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
/* ============================================================ */
/* FONT                                                         */
/* ============================================================ */

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/* ============================================================ */
/* JOURNEY DATA                                                 */
/* ============================================================ */

const milestones = [
  {
    year: "2022",
    label: "The Beginning",
    title: "One Poster. One Beginning.",
    description:
      "A poster design request from a university friend became the starting point of EasyMaster Graphics. There was no business plan at the time, just an opportunity to create something.",
    icon: PenTool,
    side: "right",
    color: "from-[#c2410c] to-[#ea580c]",
  },
  {
    year: "2023",
    label: "Finding Our Way",
    title: "Growing Through Challenges.",
    description:
      "Despite challenges and interruptions, we continued our creative journey, taking on graphic design projects through social media.",
    icon: Palette,
    side: "left",
    color: "from-[#ea580c] to-[#f97316]",
  },
  {
    year: "2024",
    label: "Creative Progress",
    title: "Keeping the Journey Alive.",
    description:
      "EasyMaster Graphics continued its journey through social media, completing design work and moving forward one opportunity at a time.",
    icon: Smartphone,
    side: "right",
    color: "from-[#f97316] to-[#fb923c]",
  },
  {
    year: "2025",
    label: "A New Direction",
    title: "Beyond Graphic Design.",
    description:
      "We expanded into web development, opening a new chapter that brought creativity and technology together.",
    icon: Code2,
    side: "left",
    color: "from-[#fb923c] to-[#f59e0b]",
  },
  {
    year: "2026",
    label: "A New Chapter",
    title: "From an Idea to a Company.",
    description:
      "Our journey reached an important milestone as EasyMaster IT Solutions became a Private Limited company.",
    icon: Building2,
    side: "right",
    color: "from-[#ea580c] to-[#f59e0b]",
  },
];

/* ============================================================ */
/* CHALLENGES DATA                                              */
/* ============================================================ */

const challenges = [
  {
    number: "01",
    label: "Resilience",
    title: "An Uncertain Beginning.",
    description:
      "Without a formal business plan, our early journey was shaped by uncertainty, small opportunities, and the willingness to keep trying.",
    icon: Lightbulb,
    color: "from-[#c2410c] to-[#ea580c]",
  },
  {
    number: "02",
    label: "Determination",
    title: "Starting Again.",
    description:
      "There were moments when our journey slowed down or came to a stop. Each time, we found a way to return and continue what we had started.",
    icon: RefreshCw,
    color: "from-[#ea580c] to-[#f97316]",
  },
  {
    number: "03",
    label: "Adaptability",
    title: "Moving Beyond Design.",
    description:
      "Expanding from graphic design into web development meant embracing new skills, new challenges, and a different direction.",
    icon: Layers3,
    color: "from-[#f97316] to-[#f59e0b]",
  },
];

/* ============================================================ */
/* EVOLUTION DATA                                               */
/* ============================================================ */

const evolution = [
  {
    number: "01",
    period: "2022 — 2024",
    label: "Creative Beginnings",
    title: "EasyMaster Graphics",
    description:
      "A creative journey built around graphic design, social media opportunities, and the determination to keep creating.",
    icon: Palette,
    color: "from-[#c2410c] to-[#ea580c]",
    tags: ["Graphic Design", "Creativity", "Social Media"],
  },
  {
    number: "02",
    period: "2025",
    label: "Digital Expansion",
    title: "Beyond Graphics",
    description:
      "A new direction that expanded our creative experience into web development and technology.",
    icon: Code2,
    color: "from-[#ea580c] to-[#f97316]",
    tags: ["Web Development", "Technology", "Digital Experiences"],
  },
  {
    number: "03",
    period: "2026 — Present",
    label: "A New Identity",
    title: "EasyMaster IT Solutions",
    description:
      "A Private Limited company with creative roots and an ambition to build a recognized technology brand.",
    icon: Building2,
    color: "from-[#f97316] to-[#f59e0b]",
    tags: ["IT Solutions", "Creativity", "Innovation"],
  },
];

/* ============================================================ */
/* STORY NUMBERS                                                */
/* ============================================================ */

const storyNumbers = [
  {
    value: "2022",
    title: "The Beginning",
    label: "Since",
    description: "The year our journey began.",
    color: "bg-[#c2410c]",
  },
  {
    value: "01",
    title: "Poster Design",
    label: "First Step",
    description: "The order that started it all.",
    color: "bg-[#ea580c]",
  },
  {
    value: "2025",
    title: "Digital Expansion",
    label: "Turning Point",
    description: "Our entry into web development.",
    color: "bg-[#f97316]",
  },
  {
    value: "2026",
    title: "A New Identity",
    label: "Milestone",
    description: "Becoming a Private Limited company.",
    color: "bg-[#f59e0b]",
  },
];

/* ============================================================ */
/* REUSABLE STYLES                                              */
/* ============================================================ */

const gradientText =
  "bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent";

const sectionContainer =
  "relative mx-auto w-full max-w-7xl";

const sectionSpacing =
  "px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28";

const bodyText =
  "text-base leading-8 text-slate-600";

const sectionHeading =
  "text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[60px]";

/* ============================================================ */
/* SECTION LABEL                                                */
/* ============================================================ */

function SectionLabel({
  children,
  light = false,
  center = false,
}: {
  children: React.ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div
      className={`mb-6 flex items-center gap-3 ${
        center ? "justify-center" : ""
      }`}
    >
      <span
        className={`h-px w-9 ${
          light ? "bg-orange-300" : "bg-orange-500"
        }`}
      />

      <p
        className={`text-xs font-bold uppercase tracking-[0.22em] ${
          light ? "text-orange-300" : "text-orange-600"
        }`}
      >
        {children}
      </p>

      {center && (
        <span
          className={`h-px w-9 ${
            light ? "bg-orange-300" : "bg-orange-500"
          }`}
        />
      )}
    </div>
  );
}

/* ============================================================ */
/* ROAD CARD                                                    */
/* ============================================================ */

function RoadCard({
  milestone,
}: {
  milestone: (typeof milestones)[number];
}) {
  const Icon = milestone.icon;

  const clipPath =
    milestone.side === "right"
      ? "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)"
      : "polygon(28px 0, 100% 0, 100% 100%, 0 100%, 0 28px)";

  return (
    <article
      className={`group relative overflow-hidden rounded-[1.4rem] bg-gradient-to-br ${milestone.color} p-px transition-transform duration-500 hover:-translate-y-1`}
      style={{ clipPath }}
    >
      <div className="grid min-h-[175px] grid-cols-[100px_1fr] overflow-hidden rounded-[1.35rem] bg-white xl:grid-cols-[115px_1fr]">
        <div
          className={`flex flex-col items-center justify-center gap-4 bg-gradient-to-br ${milestone.color} px-3 py-6 text-white`}
        >
          <Icon size={30} strokeWidth={1.6} />

          <span className="text-2xl font-extrabold tracking-[-0.05em]">
            {milestone.year}
          </span>
        </div>

        <div className="p-5">
          <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-orange-600">
            {milestone.label}
          </p>

          <h3 className="mt-2 text-lg font-extrabold leading-tight tracking-tight text-slate-950">
            {milestone.title}
          </h3>

          <p className="mt-3 text-xs leading-6 text-slate-600">
            {milestone.description}
          </p>

          <div className="mt-4 h-[3px] w-8 rounded-full bg-gradient-to-r from-orange-600 to-amber-400 transition-all duration-500 group-hover:w-16" />
        </div>
      </div>
    </article>
  );
}


/* ====================================================== */
/* OUR JOURNEY — ROADMAP CONFIGURATION                    */
/* ====================================================== */

const JOURNEY_ROAD_WIDTH = 1400;
const JOURNEY_ROAD_HEIGHT = 500;

const JOURNEY_DURATION = 12000;

const JOURNEY_SPOTLIGHT_DURATION = 1100;
const JOURNEY_DETAILS_DURATION = 4200;
const JOURNEY_LOOP_BREAK = 1400;


/* ====================================================== */
/* ROAD PATH                                              */
/* ====================================================== */

const journeyRoadPath = `
  M60 340

  C125 340
   120 205
   215 205

  C335 205
   335 300
   455 300

  C575 300
   580 195
   700 195

  C820 195
   825 290
   945 290

  C1065 290
   1065 185
   1185 185

  C1250 185
   1290 145
   1340 145
`;


/* ====================================================== */
/* MILESTONE POSITIONS                                    */
/* ====================================================== */

const journeyRoadPoints = [

  {
    x: 215,
    y: 205,
    side: "bottom",
  },

  {
    x: 455,
    y: 300,
    side: "top",
  },

  {
    x: 700,
    y: 195,
    side: "bottom",
  },

  {
    x: 945,
    y: 290,
    side: "top",
  },

  {
    x: 1185,
    y: 185,
    side: "bottom",
  },

] as const;

/* ============================================================ */
/* MAIN PAGE                                                    */
/* ============================================================ */

export default function OurStoryPage() {

    const [showFirstPoster, setShowFirstPoster] = useState(false);
const [hasShuffled, setHasShuffled] = useState(false);

/* ====================================================== */
/* OUR JOURNEY — REFERENCES                               */
/* ====================================================== */

const journeyMapRef = useRef<HTMLDivElement>(null);
const journeyPathRef = useRef<SVGPathElement>(null);
const journeyLightRef = useRef<SVGGElement>(null);
const journeyElapsedRef = useRef(0);

/* ====================================================== */
/* OUR JOURNEY — STATES                                   */
/* ====================================================== */

const [journeyReached, setJourneyReached] = useState(0);
const [journeyCompleted, setJourneyCompleted] = useState(false);
const [journeyActiveCard, setJourneyActiveCard] =
  useState<number | null>(null);
const [journeyAutoStep, setJourneyAutoStep] = useState(-1);
const [journeyPaused, setJourneyPaused] = useState(false);
const [journeyInView, setJourneyInView] = useState(false);
const [journeyDesktop, setJourneyDesktop] = useState(false);
const [journeyReducedMotion, setJourneyReducedMotion] = useState(false);
const [journeyReplayKey, setJourneyReplayKey] = useState(0);

/* ====================================================== */
/* OUR JOURNEY — DERIVED ANIMATION STATES                 */
/* ====================================================== */

const journeyCardCount: number = journeyRoadPoints.length;

const journeyCanAnimate =
  journeyDesktop &&
  journeyInView &&
  !journeyReducedMotion &&
  !journeyPaused &&
  (!journeyCompleted || journeyActiveCard === null);

const journeyAutoRunning =
  journeyCompleted && journeyCanAnimate;

const journeyAutoCard =
  journeyAutoRunning &&
  journeyAutoStep >= 0 &&
  journeyAutoStep < journeyCardCount * 2
    ? journeyAutoStep % journeyCardCount
    : null;

const journeyAutoSpotlight =
  journeyAutoRunning &&
  journeyAutoStep >= 0 &&
  journeyAutoStep < journeyCardCount;

const journeyAutoDetailCard =
  journeyAutoCard !== null && journeyAutoStep >= journeyCardCount
    ? journeyAutoCard
    : null;

const journeyHighlightedCard =
  journeyActiveCard ?? journeyAutoCard;

/* ====================================================== */
/* OUR JOURNEY — VIEWPORT DETECTION                       */
/* ====================================================== */

useEffect(() => {
  const map = journeyMapRef.current;
  if (!map) return;

  const desktopMedia = window.matchMedia("(min-width: 1280px)");
  const reducedMotionMedia = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let isMapVisible = false;
  let observer: IntersectionObserver | null = null;

  const syncEnvironment = () => {
    setJourneyDesktop(desktopMedia.matches);
    setJourneyReducedMotion(reducedMotionMedia.matches);
    setJourneyInView(
      isMapVisible && document.visibilityState === "visible"
    );
  };

  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      ([entry]) => {
        isMapVisible =
          entry.isIntersecting && entry.intersectionRatio >= 0.35;
        syncEnvironment();
      },
      { threshold: [0, 0.35, 1] }
    );
    observer.observe(map);
  } else {
    isMapVisible = true;
  }

  syncEnvironment();

  desktopMedia.addEventListener("change", syncEnvironment);
  reducedMotionMedia.addEventListener("change", syncEnvironment);
  document.addEventListener("visibilitychange", syncEnvironment);

  return () => {
    observer?.disconnect();
    desktopMedia.removeEventListener("change", syncEnvironment);
    reducedMotionMedia.removeEventListener("change", syncEnvironment);
    document.removeEventListener("visibilitychange", syncEnvironment);
  };
}, []);

/* ====================================================== */
/* ROUND 01 — INITIAL ROAD DRAWING                        */
/* ====================================================== */

useEffect(() => {
  if (!journeyDesktop) return;

  const map = journeyMapRef.current;
  const path = journeyPathRef.current;
  const light = journeyLightRef.current;

  if (!map || !path || !light) return;

  // All animated strokes belong to this roadmap only.
  const roadDrawPaths = map.querySelectorAll<SVGPathElement>(
    "[data-em-road-draw]"
  );
  if (roadDrawPaths.length === 0) return;

  const totalLength = path.getTotalLength();

  const paintRoad = (progress: number) => {
    const safeProgress = Math.max(0, Math.min(1, progress));

    roadDrawPaths.forEach((road) => {
      road.setAttribute("stroke-dashoffset", String(1 - safeProgress));
    });

    const point = path.getPointAtLength(totalLength * safeProgress);

    light.setAttribute("transform", `translate(${point.x} ${point.y})`);

    return point;
  };

  if (journeyReducedMotion || totalLength <= 0) {
    journeyElapsedRef.current = JOURNEY_DURATION;
    paintRoad(1);
    setJourneyReached(journeyRoadPoints.length);
    setJourneyCompleted(true);
    return;
  }

  if (journeyCompleted) {
    paintRoad(1);
    return;
  }

  const initialProgress = Math.min(
    journeyElapsedRef.current / JOURNEY_DURATION,
    1
  );
  const initialPoint = paintRoad(initialProgress);

  let lastReached = journeyRoadPoints.filter(
    (point) => point.x <= initialPoint.x + 0.5
  ).length;

  setJourneyReached(lastReached);

  if (!journeyCanAnimate) return;

  let frameId = 0;
  let previousTime: number | null = null;

  const animateRoad = (currentTime: number) => {
    if (previousTime !== null) {
      journeyElapsedRef.current += currentTime - previousTime;
    }
    previousTime = currentTime;

    const progress = Math.min(
      journeyElapsedRef.current / JOURNEY_DURATION,
      1
    );
    const currentPoint = paintRoad(progress);

    const reached = journeyRoadPoints.filter(
      (point) => point.x <= currentPoint.x + 0.5
    ).length;

    if (reached !== lastReached) {
      lastReached = reached;
      setJourneyReached(reached);
    }

    if (progress >= 1) {
      setJourneyReached(journeyRoadPoints.length);
      setJourneyCompleted(true);
      return;
    }

    frameId = window.requestAnimationFrame(animateRoad);
  };

  frameId = window.requestAnimationFrame(animateRoad);

  return () => {
    window.cancelAnimationFrame(frameId);
  };
}, [
  journeyDesktop,
  journeyReducedMotion,
  journeyCanAnimate,
  journeyCompleted,
  journeyReplayKey,
]);

/* ====================================================== */
/* ROUND 02 & 03 — CONTINUOUS AUTOMATIC LOOP               */
/* ====================================================== */

useEffect(() => {
  if (!journeyAutoRunning) return;

  let delay: number;

  if (journeyAutoStep < 0) {
    // Wait after the first road drawing.
    delay = 1000;
  } else if (journeyAutoStep < journeyCardCount) {
    // Round 02: zoom each milestone card in order.
    delay = JOURNEY_SPOTLIGHT_DURATION;
  } else if (journeyAutoStep < journeyCardCount * 2) {
    // Round 03: show each milestone's details in order.
    delay = JOURNEY_DETAILS_DURATION;
  } else {
    // Short break before returning to Round 02.
    delay = JOURNEY_LOOP_BREAK;
  }

  const timer = window.setTimeout(() => {
    setJourneyAutoStep((previous) =>
      previous >= journeyCardCount * 2 ? 0 : previous + 1
    );
  }, delay);

  return () => {
    window.clearTimeout(timer);
  };
}, [journeyAutoRunning, journeyAutoStep, journeyCardCount]);

/* ====================================================== */
/* OUR JOURNEY — MOBILE MILESTONE SCROLL REVEAL            */
/* ====================================================== */

useEffect(() => {
  if (
    journeyDesktop ||
    journeyReducedMotion ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  const map = journeyMapRef.current;
  if (!map) return;

  const elements = map.querySelectorAll<HTMLElement>("[data-em-mobile]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-mobile-visible", "true");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((element) => {
    element.setAttribute("data-mobile-visible", "false");
    observer.observe(element);
  });

  return () => {
    observer.disconnect();
    elements.forEach((element) => {
      element.removeAttribute("data-mobile-visible");
    });
  };
}, [journeyDesktop, journeyReducedMotion]);

/* ====================================================== */
/* OUR JOURNEY — REPLAY                                   */
/* ====================================================== */

const replayJourney = () => {
  journeyElapsedRef.current = 0;
  setJourneyReached(0);
  setJourneyCompleted(false);
  setJourneyActiveCard(null);
  setJourneyAutoStep(-1);
  setJourneyPaused(false);
  setJourneyReplayKey((previous) => previous + 1);
};

  return (
    <main
      className={`${plusJakarta.className} overflow-hidden bg-white text-slate-950`}
    >
      {/* ====================================================== */}
      {/* 01 — HERO                                              */}
      {/* ====================================================== */}

      <section className="relative isolate overflow-hidden bg-[#100400] text-white">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#1a0700_0%,#321000_32%,#5a1d00_68%,#241000_100%)]" />

          <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-orange-500/35 blur-[145px]" />

          <div className="absolute right-[-170px] top-[-100px] h-[650px] w-[650px] rounded-full bg-amber-500/20 blur-[170px]" />

          <div className="absolute bottom-[-180px] left-[28%] h-[480px] w-[480px] rounded-full bg-orange-600/15 blur-[150px]" />

          <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
        </div>

        <div className="relative mx-auto grid w-full max-w-[1500px] items-center gap-14 px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 xl:px-16">
          {/* LEFT — HERO CONTENT */}

          <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:pl-8 lg:text-left xl:pl-12">
            <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-9 bg-orange-400" />

              <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
                Our Story — Since 2022
              </p>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[56px] xl:text-[64px]">
              From a Single Design
              <span className="block bg-gradient-to-r from-orange-300 via-amber-300 to-orange-500 bg-clip-text text-transparent">
                To a Bigger Vision.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-orange-50/80 sm:text-base lg:mx-0 lg:text-[17px]">
              What began with a simple poster design request in 2022
              gradually evolved into a journey of creativity, resilience,
              technology, and ambition.
            </p>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-orange-50/65 sm:text-base lg:mx-0">
              From EasyMaster Graphics to EasyMaster IT Solutions,
              every challenge, opportunity, and turning point has
              become part of the story we continue to write today.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href="#where-it-began"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 px-6 py-4 text-sm font-bold text-white shadow-[0_15px_40px_rgba(249,115,22,0.25)] transition-all duration-300 hover:-translate-y-1 sm:w-auto"
              >
                Explore Our Journey
                <ArrowDown
                  size={17}
                  className="transition-transform group-hover:translate-y-1"
                />
              </a>

              <Link
                href="/company/about"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-orange-300/25 bg-white/[0.05] px-6 py-4 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 sm:w-auto"
              >
                Discover Our Foundation
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* RIGHT — JOURNEY VISUAL */}

          <div className="relative mx-auto w-full max-w-[510px]">
            <div className="absolute -inset-8 rounded-full bg-orange-500/20 blur-[100px]" />

            <div className="absolute inset-5 rotate-6 rounded-[2.5rem] border border-orange-300/15 bg-orange-500/10" />

            <div className="relative overflow-hidden rounded-[2.5rem] border border-orange-300/20 bg-white/[0.07] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-9">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-200">
                  The EasyMaster Journey
                </p>

                <Sparkles size={21} className="text-orange-300" />
              </div>

              {/* Beginning */}
              <div className="mt-8 flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c2410c] to-[#f97316]">
                  <Palette size={27} strokeWidth={1.6} />
                </div>

                <div>
                  <p className="text-xs font-bold text-orange-300">
                    2022
                  </p>

                  <h2 className="mt-1 text-lg font-extrabold text-white">
                    EasyMaster Graphics
                  </h2>

                  <p className="mt-1 text-xs text-orange-100/70">
                    Where creativity began.
                  </p>
                </div>
              </div>

              <div className="flex h-12 items-center justify-center">
                <div className="flex h-full flex-col items-center">
                  <span className="h-7 w-px bg-gradient-to-b from-orange-500 to-amber-300" />
                  <ArrowDown size={18} className="text-amber-300" />
                </div>
              </div>

              {/* Expansion */}
              <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ea580c] to-[#fb923c]">
                  <Code2 size={27} strokeWidth={1.6} />
                </div>

                <div>
                  <p className="text-xs font-bold text-orange-300">
                    2025
                  </p>

                  <h2 className="mt-1 text-lg font-extrabold text-white">
                    Beyond Graphics
                  </h2>

                  <p className="mt-1 text-xs text-orange-100/70">
                    Expanding into web development.
                  </p>
                </div>
              </div>

              <div className="flex h-12 flex-col items-center">
                <span className="h-7 w-px bg-gradient-to-b from-orange-500 to-amber-300" />
                <ArrowDown size={18} className="text-amber-300" />
              </div>

              {/* Present */}
              <div className="flex items-center gap-5 rounded-2xl border border-orange-300/30 bg-gradient-to-r from-orange-600/30 to-amber-500/10 p-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-amber-400 shadow-lg shadow-orange-950/30">
                  <Building2 size={27} strokeWidth={1.6} />
                </div>

                <div>
                  <p className="text-xs font-bold text-orange-300">
                    2026
                  </p>

                  <h2 className="mt-1 text-lg font-extrabold text-white">
                    EasyMaster IT Solutions
                  </h2>

                  <p className="mt-1 text-xs text-orange-100/80">
                    A Private Limited company.
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-white/10 pt-6 text-center">
                <p className="text-lg font-extrabold">
                  Create. Evolve.
                  <span className="text-orange-300"> Grow.</span>
                </p>

                <p className="mt-2 text-xs text-orange-100/65">
                  The story is still being written.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>




{/* ====================================================== */}
{/* 02 — WHERE IT ALL BEGAN                                */}
{/* ====================================================== */}

<section
  id="where-it-began"
  className="relative isolate scroll-mt-24 overflow-hidden bg-white px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
>
  {/* ================================================== */}
  {/* BACKGROUND DECORATIVE CIRCLES                      */}
  {/* ================================================== */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden"
  >
    {/* Bottom Left Circles */}

    <div className="absolute -bottom-[230px] -left-[190px] h-[480px] w-[480px] rounded-full border-[45px] border-orange-100/50" />

    <div className="absolute -bottom-[180px] -left-[140px] h-[380px] w-[380px] rounded-full border border-orange-200/50" />

    {/* Top Right Circles */}

    <div className="absolute -right-28 -top-36 h-[340px] w-[340px] rounded-full border border-orange-200/50" />

    <div className="absolute -right-16 -top-24 h-[250px] w-[250px] rounded-full border border-orange-100/80" />

    <div className="absolute -right-8 -top-16 h-[180px] w-[180px] rounded-full border-[20px] border-orange-50/80" />

  </div>

  <div className="relative mx-auto max-w-7xl">

    <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 xl:gap-24">

      {/* ================================================== */}
      {/* LEFT — INTRODUCTION                                */}
      {/* ================================================== */}

      <div className="relative min-w-0">

        {/* MAIN HEADING */}

        <h2 className="text-[48px] font-extrabold leading-[1.12] tracking-[-0.06em] text-slate-950 sm:text-[60px] lg:text-[70px] xl:text-[78px]">

          <span className="block">
            Where It
          </span>

          <span className="block">
            All
          </span>

          <span className="block bg-gradient-to-r from-[#c2410c] via-[#f97316] to-[#f59e0b] bg-clip-text pb-3 text-transparent">
            Began.
          </span>

        </h2>

        {/* DECORATIVE LINE */}

        <div className="mt-2 flex items-center gap-2">

          <span className="h-[3px] w-16 rounded-full bg-gradient-to-r from-orange-600 to-orange-400" />

          <span className="h-[3px] w-4 rounded-full bg-orange-300" />

          <span className="h-[3px] w-2 rounded-full bg-amber-300" />

        </div>

        {/* INTRODUCTION */}

        <p className="mt-5 max-w-md text-base leading-8 text-slate-600">

          Every story has a beginning. Ours started with
          something as simple as a{" "}

          <span className="font-extrabold text-orange-600">
            poster.
          </span>

        </p>

        {/* YEAR TYPOGRAPHY */}

        <div className="relative mt-6 overflow-hidden border-y border-orange-100 py-3">

          <div className="relative flex flex-wrap items-center gap-x-5 gap-y-2">

            <p className="bg-gradient-to-br from-[#9a3412] via-[#ea580c] to-[#f59e0b] bg-clip-text pb-2 text-[72px] font-extrabold leading-[1.08] tracking-[-0.08em] text-transparent sm:text-[86px] lg:text-[92px]">
              2022
            </p>

            <div>

              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-orange-600">
                The Year
              </p>

              <p className="mt-1 text-sm font-bold leading-5 text-slate-700">
                It All
                <br />
                Started.
              </p>

            </div>

          </div>

        </div>

        {/* ================================================== */}
        {/* HORIZONTAL INFINITE SLIDER                         */}
        {/* ================================================== */}

        <div
          className="em-origin-slider relative mt-4 overflow-hidden py-3"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >

          <div className="em-origin-track flex w-max">

            {[0, 1].map((group) => (

              <div
                key={group}
                aria-hidden={group === 1 ? true : undefined}
                className="flex shrink-0 gap-3 pr-3"
              >

                {[
                  {
                    number: "01",
                    title: "Creativity",
                    description: "The idea behind our beginning.",
                    icon: Palette,
                    color: "from-[#c2410c] to-[#ea580c]",
                  },
                  {
                    number: "02",
                    title: "Opportunity",
                    description: "The chance that started it all.",
                    icon: Lightbulb,
                    color: "from-[#ea580c] to-[#f97316]",
                  },
                  {
                    number: "03",
                    title: "Curiosity",
                    description: "The willingness to explore more.",
                    icon: Sparkles,
                    color: "from-[#f97316] to-[#f59e0b]",
                  },
                ].map((item) => {

                  const Icon = item.icon;

                  return (

                    <div
                      key={item.number}
                      className="relative flex w-[265px] shrink-0 items-center gap-3 overflow-hidden rounded-2xl border border-orange-100 bg-gradient-to-r from-orange-50/80 to-white p-3 sm:w-[280px]"
                    >

                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-md shadow-orange-500/15`}
                      >
                        <Icon size={20} strokeWidth={1.7} />
                      </div>

                      <div className="min-w-0 flex-1">

                        <h3 className="text-sm font-extrabold text-slate-950">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-[11px] leading-5 text-slate-500">
                          {item.description}
                        </p>

                      </div>

                      <span className="text-xl font-extrabold tracking-[-0.06em] text-orange-200">
                        {item.number}
                      </span>

                    </div>

                  );

                })}

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* ================================================== */}
      {/* RIGHT — INTERACTIVE SHUFFLE CARD STACK             */}
      {/* ================================================== */}

      <div className="relative min-w-0 px-2 py-3 sm:px-5 lg:px-0">

        <div
          className={`em-origin-stack relative isolate ${
            showFirstPoster
              ? "em-poster-active"
              : "em-story-active"
          } ${!hasShuffled ? "em-initial-stack" : ""}`}
        >

          {/* ============================================== */}
          {/* DECORATIVE BACK LAYERS                         */}
          {/* ============================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 -rotate-[4deg] rounded-[1.8rem] border border-orange-200 bg-[#fff1e7]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rotate-[4deg] rounded-[1.8rem] border border-orange-200 bg-gradient-to-br from-orange-100 to-amber-50"
          />

          {/* ============================================== */}
          {/* CARD 01 — FIRST PROJECT SHOWCASE               */}
          {/* ============================================== */}

          <article
            id="em-first-poster"
            aria-hidden={!showFirstPoster}
            className="em-poster-card relative flex min-w-0 flex-col overflow-hidden rounded-[1.8rem] border border-orange-200 bg-white shadow-[0_20px_55px_-25px_rgba(194,65,12,0.3)]"
          >

            {/* ============================================ */}
            {/* POSTER CARD HEADER                           */}
            {/* ============================================ */}

            <div className="em-origin-gradient relative shrink-0 overflow-hidden px-6 py-5 text-white sm:px-7">

              {/* Decorative Circles */}

              <div className="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full border-[28px] border-white/10" />

              <div className="pointer-events-none absolute -right-2 -top-12 h-32 w-32 rounded-full border border-white/20" />

              <div className="relative flex items-center justify-between gap-4">

                <div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange-100">
                    The Original Design
                  </p>

                  <h3 className="mt-1.5 text-xl font-extrabold tracking-tight sm:text-2xl">
                    Our First Poster.
                  </h3>

                </div>

                <span className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-extrabold backdrop-blur-sm">
                  2022
                </span>

              </div>

            </div>

            {/* ============================================ */}
            {/* PROJECT SHOWCASE — TWO COLUMN LAYOUT         */}
            {/* ============================================ */}

            <div className="flex flex-1 flex-col bg-gradient-to-br from-white to-orange-50/50 p-4 sm:p-5 lg:p-6">

              <div className="grid flex-1 gap-5 sm:grid-cols-[1fr_1fr] sm:gap-5">

                {/* ======================================== */}
                {/* LEFT — ORIGINAL POSTER                   */}
                {/* ======================================== */}

                <div className="relative flex min-h-[260px] min-w-0 flex-col overflow-hidden rounded-2xl border border-orange-200/80 bg-white p-2 sm:min-h-[290px]">

                  <div className="relative min-h-[240px] flex-1 overflow-hidden rounded-xl">

                    <Image
                      src="/images/companypage/companyculture/1st%20poster%20design.jpg"
                      alt="The first poster designed by EasyMaster Graphics on 19th May 2022"
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 300px"
                      className="object-contain"
                    />

                  </div>

                  {/* Small Original Artwork Label */}

                  <div className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-orange-50 px-2 py-2.5">

                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />

                    <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-orange-700">
                      Original Artwork
                    </p>

                  </div>

                </div>

                {/* ======================================== */}
                {/* RIGHT — CLIENT PROJECT DETAILS           */}
                {/* ======================================== */}

                <div className="flex min-w-0 flex-col">

                  {/* CLIENT NAME */}

                  <div className="relative overflow-hidden rounded-xl border border-orange-100 bg-white p-3.5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#c2410c] to-[#f97316] text-white shadow-sm shadow-orange-500/20">

                        <UserRound size={19} strokeWidth={1.7} />

                      </div>

                      <div className="min-w-0">

                        <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-orange-600">
                          Client Name
                        </p>

                        <h4 className="mt-1 text-sm font-extrabold leading-5 text-slate-950">
                          Ms. Amali Fernando
                        </h4>

                      </div>

                    </div>

                  </div>

                  {/* ORDER DATE */}

                  <div className="relative mt-3 overflow-hidden rounded-xl border border-orange-100 bg-white p-3.5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#ea580c] to-[#f59e0b] text-white shadow-sm shadow-orange-500/20">

                        <CalendarDays size={19} strokeWidth={1.7} />

                      </div>

                      <div className="min-w-0">

                        <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-orange-600">
                          Order Date
                        </p>

                        <h4 className="mt-1 text-sm font-extrabold leading-5 text-slate-950">
                          19th May 2022
                        </h4>

                      </div>

                    </div>

                  </div>

                  {/* ====================================== */}
                  {/* FIRST CLIENT REVIEW                    */}
                  {/* ====================================== */}

                  <div className="relative mt-3 flex flex-1 flex-col overflow-hidden rounded-2xl border border-orange-200/70 bg-gradient-to-br from-[#fff0e4] via-orange-50 to-amber-50 p-4">

                    {/* Decorative Quote Watermark */}

                    <Quote
                      size={100}
                      strokeWidth={1}
                      className="pointer-events-none absolute -right-4 -top-4 rotate-12 text-orange-500/[0.08]"
                    />

                    <div className="relative">

                      <div className="flex items-center gap-2.5">

                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-600 to-orange-400 text-white">

                          <Quote size={16} strokeWidth={1.8} />

                        </div>

                        <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-orange-700">
                          Client Review
                        </p>

                      </div>

                      {/* ORIGINAL CLIENT REVIEW */}

                      <blockquote className="mt-4 border-l-2 border-orange-400 pl-3 text-sm font-semibold italic leading-7 text-slate-700">

                        &ldquo;Thanks, oyala mata ona vidiyatama
                        poster eka design karala dunna...&rdquo;

                      </blockquote>

                      <div className="mt-4 h-[2px] w-10 rounded-full bg-gradient-to-r from-orange-600 to-amber-400" />

                      <p className="mt-3 text-[11px] font-extrabold text-orange-800">
                        Ms. Amali Fernando
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* ============================================ */}
            {/* BACK TO STORY BUTTON                         */}
            {/* ============================================ */}

            <div className="shrink-0 border-t border-orange-100 bg-white px-5 py-3 sm:px-7">

              <button
                type="button"
                tabIndex={showFirstPoster ? 0 : -1}
                onClick={() => {
                  setHasShuffled(true);
                  setShowFirstPoster(false);
                }}
                className="group flex w-full items-center justify-between gap-4 rounded-xl py-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors duration-300 group-hover:bg-orange-600 group-hover:text-white">

                    <ArrowRight
                      size={19}
                      className="rotate-180"
                    />

                  </div>

                  <span className="text-sm font-extrabold text-orange-700">
                    Back to Our Story
                  </span>

                </div>

                <span className="text-xs font-bold text-orange-300">
                  02 / 02
                </span>

              </button>

            </div>

          </article>

          {/* ============================================== */}
          {/* CARD 02 — MAIN STORY                           */}
          {/* ============================================== */}

          <article
            aria-hidden={showFirstPoster}
            className="em-story-card relative flex min-w-0 flex-col overflow-hidden rounded-[1.8rem] border border-orange-200/80 bg-white shadow-[0_20px_55px_-25px_rgba(194,65,12,0.3)]"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)",
            }}
          >

            {/* ============================================ */}
            {/* ANIMATED ORANGE GRADIENT HEADER              */}
            {/* ============================================ */}

            <div className="em-origin-gradient relative isolate overflow-hidden px-6 py-7 text-white sm:px-8 sm:py-8">

              {/* DECORATIVE CIRCLES */}

              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />

              <div className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full border border-white/20" />

              <div className="pointer-events-none absolute -bottom-20 right-10 h-44 w-44 rounded-full bg-amber-300/20 blur-3xl" />

              <div className="relative">

                {/* TOP LABEL — WITHOUT ICON */}

                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-100 sm:text-xs">
                  The First Creative Project
                </p>

                {/* ======================================== */}
                {/* LARGE ICON + TWO LINE HEADING            */}
                {/* ======================================== */}

                <div className="mt-5 flex items-stretch gap-3 sm:gap-5">

                  {/* FULL HEIGHT ICON */}

                  <div className="group relative flex w-[64px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/30 bg-white/15 shadow-[0_10px_30px_rgba(124,45,18,0.15)] backdrop-blur-sm sm:w-[90px] sm:rounded-[1.4rem] lg:w-[105px]">

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 to-transparent" />

                    <div className="pointer-events-none absolute -bottom-6 -right-6 h-20 w-20 rounded-full border-[12px] border-white/10" />

                    <PenTool
                      strokeWidth={1.35}
                      className="relative h-9 w-9 transition-transform duration-500 group-hover:-rotate-12 sm:h-12 sm:w-12 lg:h-14 lg:w-14"
                    />

                  </div>

                  {/* HEADING */}

                  <h3 className="min-w-0 py-1 text-[clamp(1.4rem,5.6vw,2.1rem)] font-extrabold leading-[1.14] tracking-[-0.045em] sm:text-[40px] lg:text-[43px] xl:text-[49px]">

                    <span className="block">
                      One Poster.
                    </span>

                    <span className="block text-orange-100">
                      One Beginning.
                    </span>

                  </h3>

                </div>

                {/* DECORATIVE LINE */}

                <div className="mt-6 flex items-center gap-2">

                  <span className="h-[3px] w-14 rounded-full bg-white/80" />

                  <span className="h-[3px] w-4 rounded-full bg-white/40" />

                  <span className="h-[3px] w-2 rounded-full bg-white/20" />

                </div>

              </div>

            </div>

            {/* ============================================ */}
            {/* STORY CONTENT                                */}
            {/* ============================================ */}

            <div className="relative flex flex-1 flex-col bg-white p-6 sm:p-8">

              {/* STORY PARAGRAPH 01 */}

<p className="text-base leading-8 text-slate-600 lg:text-[17px]">
  Our journey began in{" "}
  <span className="font-extrabold text-orange-600">
    May 2022
  </span>
  {" "}with a simple poster design request from a
  university friend, bringing our Founder and
  Co-Founder together on their first creative project.
</p>

{/* STORY PARAGRAPH 02 */}

<p className="mt-4 text-base leading-8 text-slate-600 lg:text-[17px]">
  There was no business plan, only a passion for
  creativity and a willingness to explore.
  That was the birth of{" "}
  <span className="font-extrabold text-orange-600">
    EasyMaster Graphics.
  </span>
</p>

{/* STORY STATEMENT */}

<div className="relative mt-5 overflow-hidden rounded-xl border border-orange-100 bg-gradient-to-r from-[#fff1e7] to-amber-50/60 p-4 sm:p-5">

  <Quote
    size={90}
    strokeWidth={1}
    className="pointer-events-none absolute -right-3 -top-4 text-orange-500/[0.08]"
  />

  <div className="relative border-l-[3px] border-orange-500 pl-4">

    <p className="text-lg font-extrabold leading-[1.5] tracking-[-0.025em] text-slate-900 sm:text-xl">

      A simple creative opportunity.

      <span className="block text-orange-700">
        The start of a bigger journey.
      </span>

    </p>

  </div>

</div>

              {/* ========================================== */}
              {/* SEE THE FIRST POSTER BUTTON                */}
              {/* ========================================== */}

              <div className="mt-auto pt-5">

                <button
                  type="button"
                  tabIndex={showFirstPoster ? -1 : 0}
                  aria-expanded={showFirstPoster}
                  aria-controls="em-first-poster"
                  onClick={() => {
                    setHasShuffled(true);
                    setShowFirstPoster(true);
                  }}
                  className="group flex w-full items-center justify-between gap-4 border-t border-orange-100 pt-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
                >

                  <div className="flex items-center gap-3">

                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-orange-600 transition-all duration-300 group-hover:border-orange-600 group-hover:bg-orange-600 group-hover:text-white">

                      <PenTool size={20} strokeWidth={1.7} />

                    </div>

                    <div>

                      <p className="text-sm font-extrabold text-orange-700 transition-colors duration-300 group-hover:text-orange-500">
                        See the First Poster
                      </p>

                      <p className="mt-1 text-[11px] leading-4 text-slate-400">
                        The design that started it all.
                      </p>

                    </div>

                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white transition-all duration-300 group-hover:rotate-[-12deg] group-hover:bg-orange-600">

                    <ArrowRight size={19} />

                  </div>

                </button>

              </div>

            </div>

          </article>

        </div>

        {/* ================================================ */}
        {/* CARD POSITION INDICATORS                         */}
        {/* ================================================ */}

        <div className="mt-5 flex items-center justify-center gap-2">

          <button
            type="button"
            aria-label="Show our story"
            aria-pressed={!showFirstPoster}
            onClick={() => {
              if (showFirstPoster) {
                setHasShuffled(true);
                setShowFirstPoster(false);
              }
            }}
            className="flex h-7 items-center justify-center px-1"
          >

            <span
              className={`h-1.5 rounded-full transition-all duration-500 ${
                !showFirstPoster
                  ? "w-8 bg-gradient-to-r from-orange-600 to-orange-400"
                  : "w-2 bg-orange-200"
              }`}
            />

          </button>

          <button
            type="button"
            aria-label="Show first poster"
            aria-pressed={showFirstPoster}
            onClick={() => {
              if (!showFirstPoster) {
                setHasShuffled(true);
                setShowFirstPoster(true);
              }
            }}
            className="flex h-7 items-center justify-center px-1"
          >

            <span
              className={`h-1.5 rounded-full transition-all duration-500 ${
                showFirstPoster
                  ? "w-8 bg-gradient-to-r from-orange-600 to-orange-400"
                  : "w-2 bg-orange-200"
              }`}
            />

          </button>

        </div>

      </div>

    </div>

  </div>

  {/* ====================================================== */}
  {/* SECTION ANIMATIONS                                     */}
  {/* ====================================================== */}

  <style>{`

    /* ==================================================== */
    /* ANIMATED ORANGE GRADIENT                             */
    /* ==================================================== */

    .em-origin-gradient {
      background: linear-gradient(
        120deg,
        #9a3412,
        #c2410c,
        #ea580c,
        #f97316,
        #fb923c,
        #f59e0b,
        #c2410c
      );

      background-size: 500% 500%;
      animation: emOriginGradient 14s ease infinite;
    }

    @keyframes emOriginGradient {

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


    /* ==================================================== */
    /* HORIZONTAL SLIDER                                    */
    /* ==================================================== */

    @keyframes emOriginSlide {

      from {
        transform: translateX(0);
      }

      to {
        transform: translateX(-50%);
      }

    }

    .em-origin-track {
      animation: emOriginSlide 18s linear infinite;
      will-change: transform;
    }

    .em-origin-slider:hover .em-origin-track {
      animation-play-state: paused;
    }


    /* ==================================================== */
    /* CARD STACK                                           */
    /* ==================================================== */

    .em-origin-stack {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      perspective: 1400px;
      --em-shuffle-distance: 20%;
      --em-back-x: 8px;
      --em-back-y: 9px;
      --em-back-rotation: 3deg;
    }

    .em-story-card,
    .em-poster-card {
      grid-area: 1 / 1;
      transform-origin: center center;
      backface-visibility: hidden;
    }

    .em-story-card {
      z-index: 3;
      transform: none;
    }

    .em-poster-card {
      z-index: 1;
      transform:
        translate(var(--em-back-x), var(--em-back-y))
        rotate(var(--em-back-rotation));
      pointer-events: none;
    }


    /* ==================================================== */
    /* FRONT CARD MOVES BEHIND                              */
    /* ==================================================== */

    @keyframes emOriginShuffleBack {

      0% {
        z-index: 3;
        transform: translate(0, 0) rotate(0deg) scale(1);
        opacity: 1;
      }

      40% {
        z-index: 3;
        transform:
          translate(calc(-1 * var(--em-shuffle-distance)), -5px)
          rotate(-7deg)
          scale(0.98);
        opacity: 0.96;
      }

      49% {
        z-index: 3;
      }

      50% {
        z-index: 1;
      }

      75% {
        z-index: 1;
        transform: translate(-5%, 5px) rotate(1deg) scale(0.98);
      }

      100% {
        z-index: 1;
        transform:
          translate(var(--em-back-x), var(--em-back-y))
          rotate(var(--em-back-rotation))
          scale(1);
        opacity: 1;
      }

    }


    /* ==================================================== */
    /* BACK CARD MOVES TO FRONT                             */
    /* ==================================================== */

    @keyframes emOriginShuffleFront {

      0% {
        z-index: 1;
        transform:
          translate(var(--em-back-x), var(--em-back-y))
          rotate(var(--em-back-rotation))
          scale(1);
        opacity: 1;
      }

      40% {
        z-index: 1;
        transform:
          translate(var(--em-shuffle-distance), -8px)
          rotate(7deg)
          scale(0.98);
        opacity: 0.96;
      }

      49% {
        z-index: 1;
      }

      50% {
        z-index: 3;
      }

      75% {
        z-index: 3;
        transform: translate(4%, -3px) rotate(2deg) scale(1.015);
      }

      100% {
        z-index: 3;
        transform: translate(0, 0) rotate(0deg) scale(1);
        opacity: 1;
      }

    }


    /* ==================================================== */
    /* POSTER ACTIVE                                        */
    /* ==================================================== */

    .em-poster-active .em-story-card {
      animation:
        emOriginShuffleBack
        850ms
        cubic-bezier(0.4, 0, 0.2, 1)
        both;

      pointer-events: none;
    }

    .em-poster-active .em-poster-card {
      animation:
        emOriginShuffleFront
        850ms
        cubic-bezier(0.4, 0, 0.2, 1)
        both;

      pointer-events: auto;
    }


    /* ==================================================== */
    /* STORY ACTIVE                                         */
    /* ==================================================== */

    .em-story-active .em-story-card {
      animation:
        emOriginShuffleFront
        850ms
        cubic-bezier(0.4, 0, 0.2, 1)
        both;

      pointer-events: auto;
    }

    .em-story-active .em-poster-card {
      animation:
        emOriginShuffleBack
        850ms
        cubic-bezier(0.4, 0, 0.2, 1)
        both;

      pointer-events: none;
    }


    /* ==================================================== */
    /* PREVENT SHUFFLE ON INITIAL PAGE LOAD                 */
    /* ==================================================== */

    .em-initial-stack .em-story-card,
    .em-initial-stack .em-poster-card {
      animation: none !important;
    }


    /* ==================================================== */
    /* MOBILE SHUFFLE                                       */
    /* ==================================================== */

    @media (max-width: 640px) {

      .em-origin-stack {
        --em-shuffle-distance: 9%;
        --em-back-x: 5px;
        --em-back-y: 6px;
        --em-back-rotation: 2deg;
      }

    }


    /* ==================================================== */
    /* REDUCED MOTION                                       */
    /* ==================================================== */

    @media (prefers-reduced-motion: reduce) {

      .em-origin-gradient {
        animation: none;
        background-position: 50% 50%;
      }

      .em-origin-track {
        animation: none;
        will-change: auto;
      }

      .em-origin-slider {
        overflow-x: auto;
        mask-image: none !important;
        -webkit-mask-image: none !important;
      }

      .em-origin-track > div:nth-child(2) {
        display: none;
      }

      .em-origin-stack .em-story-card,
      .em-origin-stack .em-poster-card {
        animation: none !important;
      }

      .em-story-active .em-story-card,
      .em-poster-active .em-poster-card {
        z-index: 3;
        transform: none;
      }

      .em-story-active .em-poster-card,
      .em-poster-active .em-story-card {
        z-index: 1;
        transform:
          translate(var(--em-back-x), var(--em-back-y))
          rotate(var(--em-back-rotation));
      }

    }

  `}</style>

</section>



{/* ====================================================== */}
{/* 03 — THE UNPLANNED BEGINNING                           */}
{/* ====================================================== */}

<section
  id="the-unplanned-beginning"
  className="relative isolate scroll-mt-24 overflow-hidden bg-[#fffaf5]"
>

  {/* ====================================================== */}
  {/* DESKTOP — FULL WIDTH CURVED ORANGE BACKGROUND          */}
  {/* ====================================================== */}

  <div
    aria-hidden="true"
    className="em-unplanned-desktop-shape pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
  >

    <div className="em-unplanned-gradient absolute inset-0">

      {/* ================================================ */}
      {/* TOP RIGHT — BACKGROUND CIRCLES                   */}
      {/* ================================================ */}

      <div className="absolute -top-48 left-[23%] h-[520px] w-[520px] rounded-full border-[55px] border-white/[0.08]" />

      <div className="absolute -top-36 left-[26%] h-[420px] w-[420px] rounded-full border border-white/20" />

      <div className="absolute -top-24 left-[29%] h-[320px] w-[320px] rounded-full border-[25px] border-white/[0.06]" />

      {/* ================================================ */}
      {/* BOTTOM LEFT — BACKGROUND CIRCLES                 */}
      {/* ================================================ */}

      <div className="absolute -bottom-52 -left-40 h-[500px] w-[500px] rounded-full border-[50px] border-white/[0.08]" />

      <div className="absolute -bottom-36 -left-24 h-[350px] w-[350px] rounded-full border border-white/20" />

      <div className="absolute -bottom-20 -left-12 h-[240px] w-[240px] rounded-full border-[20px] border-white/[0.06]" />

      {/* ================================================ */}
      {/* SOFT BACKGROUND LIGHTS                           */}
      {/* ================================================ */}

      <div className="absolute left-[20%] top-0 h-72 w-72 rounded-full bg-amber-300/20 blur-[100px]" />

      <div className="absolute -bottom-16 -left-16 h-80 w-80 rounded-full bg-orange-300/20 blur-[100px]" />

    </div>

  </div>

  {/* ====================================================== */}
  {/* SVG — REVERSED S-SHAPED CLIPPING PATH                  */}
  {/* ====================================================== */}

  {/* ====================================================== */}
{/* SVG — REVERSED S-SHAPED CLIPPING PATH                  */}
{/* ====================================================== */}

<svg
  aria-hidden="true"
  width="0"
  height="0"
  className="pointer-events-none absolute"
>
  <defs>
    <clipPath
      id="em-unplanned-curve"
      clipPathUnits="objectBoundingBox"
    >
      <path
        d="
          M 0,0
          L 0.37,0
          C 0.33,0.18 0.35,0.35 0.41,0.50
          C 0.47,0.64 0.51,0.77 0.49,1
          L 0,1
          Z
        "
      />
    </clipPath>
  </defs>
</svg>

  {/* ====================================================== */}
  {/* MAIN SECTION LAYOUT                                    */}
  {/* ====================================================== */}

  <div className="relative mx-auto w-full max-w-[1600px]">

    <div className="grid lg:min-h-[650px] lg:grid-cols-[0.44fr_0.56fr]">

      {/* ================================================== */}
      {/* LEFT — ORIGINAL BRAND IDENTITY                     */}
      {/* ================================================== */}

      <div className="relative isolate flex min-h-[420px] min-w-0 flex-col overflow-hidden px-7 pb-20 pt-10 text-white sm:min-h-[500px] sm:px-12 sm:pt-12 lg:min-h-full lg:overflow-visible lg:py-16 lg:pl-16 lg:pr-[20%] xl:pl-24">

        {/* ================================================ */}
        {/* MOBILE — ANIMATED ORANGE BACKGROUND              */}
        {/* ================================================ */}

        <div
          aria-hidden="true"
          className="em-unplanned-gradient pointer-events-none absolute inset-0 -z-10 overflow-hidden lg:hidden"
        >

          {/* TOP RIGHT CIRCLES */}

          <div className="absolute -right-32 -top-40 h-[380px] w-[380px] rounded-full border-[40px] border-white/10" />

          <div className="absolute -right-20 -top-28 h-[280px] w-[280px] rounded-full border border-white/20" />

          <div className="absolute -right-10 -top-16 h-[190px] w-[190px] rounded-full border-[20px] border-white/[0.06]" />

          {/* BOTTOM LEFT CIRCLES */}

          <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full border-[45px] border-white/10" />

          <div className="absolute -bottom-28 -left-10 h-[300px] w-[300px] rounded-full border border-white/20" />

          <div className="absolute -bottom-16 -left-4 h-[200px] w-[200px] rounded-full border-[20px] border-white/[0.06]" />

        </div>

        {/* ================================================ */}
        {/* TOP LABEL                                        */}
        {/* ================================================ */}

        <div className="relative z-10 flex items-center gap-3">

          <span className="h-[2px] w-9 shrink-0 rounded-full bg-white/80" />

          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-orange-50 sm:text-xs">

            The Original Identity

          </p>

        </div>

        {/* ================================================ */}
        {/* ORIGINAL LOGO — MAIN VISUAL                      */}
        {/* ================================================ */}

        <div className="relative flex min-h-[280px] flex-1 items-center justify-center sm:min-h-[340px] lg:min-h-[380px]">

          <div className="relative h-[280px] w-full sm:h-[340px] lg:h-[390px] xl:h-[420px]">

            <Image
              src="/images/companypage/companyculture/old_EM_logo.png"
              alt="The original EasyMaster Graphics logo from 2022"
              fill
              sizes="(max-width: 1024px) 90vw, 650px"
              className="scale-[1.2] object-contain drop-shadow-[0_8px_15px_rgba(124,45,18,0.15)] sm:scale-[1.3] lg:scale-[1.4]"
            />

          </div>

        </div>

        {/* ================================================ */}
        {/* BOTTOM — CREATIVE BEGINNINGS AND YEAR            */}
        {/* ================================================ */}

        <div className="relative z-10 w-full lg:w-[calc(100%+4rem)] xl:w-[calc(100%+6rem)] 2xl:w-[calc(100%+7rem)]">

          {/* ============================================== */}
          {/* EXTENDED HORIZONTAL LINE                       */}
          {/* ============================================== */}

          <div className="h-px w-full bg-gradient-to-r from-white/25 via-white/60 to-white/35" />

          {/* ============================================== */}
          {/* RIGHT-ALIGNED FOOTER CONTENT                   */}
          {/* ============================================== */}

          <div className="flex items-center justify-between gap-4 pt-5 lg:justify-end lg:gap-16 xl:gap-64">

            {/* CREATIVE BEGINNINGS */}

            <div className="flex items-center gap-2.5">

              <span className="h-2 w-2 shrink-0 rounded-full bg-amber-200 shadow-[0_0_10px_rgba(253,230,138,0.6)]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-orange-50 sm:text-xs">

                Creative Beginnings

              </span>

            </div>

            {/* YEAR */}

            <span className="shrink-0 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">

              2022

            </span>

          </div>

        </div>

        {/* ================================================ */}
        {/* MOBILE — FULL AREA SHINING EFFECT                */}
        {/* ================================================ */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden lg:hidden"
        >

          <div className="em-unplanned-mobile-shine absolute" />

        </div>

        {/* ================================================ */}
        {/* MOBILE — CURVED BOTTOM SEPARATION                */}
        {/* ================================================ */}

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-px left-0 z-30 h-[45px] w-full sm:h-[60px] lg:hidden"
        >

          <path
            d="
              M 0,60
              C 280,130 520,5 800,30
              C 1100,55 1250,85 1440,15
              L 1440,100
              L 0,100
              Z
            "
            fill="#fffaf5"
          />

        </svg>

      </div>

      {/* ================================================== */}
      {/* RIGHT — STORY CONTENT                              */}
      {/* ================================================== */}

      <div className="relative flex min-w-0 flex-col justify-center px-6 pb-16 pt-10 sm:px-10 sm:pb-20 lg:py-20 lg:pl-[13%] lg:pr-12 xl:pr-20">

        <div className="w-full max-w-[720px]">

          <SectionLabel>
            The Unplanned Beginning
          </SectionLabel>

          {/* ============================================== */}
          {/* MAIN HEADING                                   */}
          {/* ============================================== */}

          <h2 className="text-4xl font-extrabold leading-[1.15] tracking-[-0.05em] text-slate-950 sm:text-5xl xl:text-[60px]">

            <span className="block">

              No Grand Plan.

            </span>

            <span
              className={`block pb-3 ${gradientText}`}
              style={{ lineHeight: 1.18 }}
            >

              Just a Beginning.

            </span>

          </h2>

          {/* ============================================== */}
          {/* STORY PARAGRAPH 01                             */}
          {/* ============================================== */}

          <p className={`mt-5 ${bodyText}`}>

            EasyMaster was not originally created with the
            intention of becoming an IT company. It began
            with graphic design, a small opportunity, and
            the experience of creating something for someone.

          </p>

          {/* ============================================== */}
          {/* STORY PARAGRAPH 02                             */}
          {/* ============================================== */}

          <p className={`mt-5 ${bodyText}`}>

            As more opportunities appeared, we continued
            working under the name{" "}

            <span className="font-extrabold text-orange-600">

              EasyMaster Graphics.

            </span>

            {" "}What began without a formal business plan
            gradually developed into a journey with a
            greater sense of direction.

          </p>

          {/* ============================================== */}
          {/* INTERACTIVE LIGHTBULB STATEMENT                */}
          {/* ============================================== */}

          <div className="em-bulb-hover-area mt-8 flex items-center gap-5 border-t border-orange-200 pt-7 sm:gap-6">

            {/* ============================================ */}
            {/* COLOUR CHANGING LIGHTBULB                    */}
            {/* ============================================ */}

            <div
              aria-hidden="true"
              className="em-colour-bulb relative isolate flex h-[76px] w-[76px] shrink-0 items-center justify-center sm:h-[90px] sm:w-[90px]"
            >

              {/* SOFT AMBIENT LIGHT */}

              <div className="em-colour-bulb-glow pointer-events-none absolute -inset-4 rounded-full" />

              {/* ========================================== */}
              {/* LIGHTBULB SVG                              */}
              {/* ========================================== */}

              <svg
                viewBox="0 0 80 80"
                fill="none"
                className="em-colour-bulb-svg relative h-[65px] w-[65px] overflow-visible sm:h-[76px] sm:w-[76px]"
              >

                {/* LIGHT RAYS */}

                <g
                  className="em-colour-bulb-rays"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >

                  <path d="M40 2V9" />

                  <path d="M13 12L19 18" />

                  <path d="M67 12L61 18" />

                  <path d="M3 37H11" />

                  <path d="M77 37H69" />

                  <path d="M12 60L18 54" />

                  <path d="M68 60L62 54" />

                </g>

                {/* BULB GLASS */}

                <path
                  d="
                    M29 55
                    C29 48 19 44 19 31
                    C19 19 28 11 40 11
                    C52 11 61 19 61 31
                    C61 44 51 48 51 55
                    Z
                  "
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />

                {/* GLASS REFLECTION */}

                <path
                  d="M26 29C26 23 31 19 36 18"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.85"
                />

                {/* FILAMENT */}

                <path
                  d="M33 54V35L40 41L47 35V54"
                  stroke="#fff7ed"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* BULB BASE */}

                <g fill="currentColor">

                  <rect
                    x="29"
                    y="56"
                    width="22"
                    height="5"
                    rx="2"
                  />

                  <rect
                    x="31"
                    y="63"
                    width="18"
                    height="4"
                    rx="2"
                  />

                  <rect
                    x="34"
                    y="69"
                    width="12"
                    height="4"
                    rx="2"
                  />

                </g>

              </svg>

            </div>

            {/* ============================================ */}
            {/* STATEMENT TEXT                               */}
            {/* ============================================ */}

            <div className="relative">

              <p className="text-base font-extrabold leading-[1.65] tracking-[-0.02em] text-slate-900 sm:text-lg lg:text-[20px]">

                A small opportunity became the foundation

                <span className="block text-orange-600">

                  for something bigger.

                </span>

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

  {/* ====================================================== */}
  {/* DESKTOP — FULL ORANGE AREA SHINING EFFECT              */}
  {/* ====================================================== */}

  <div
    aria-hidden="true"
    className="em-unplanned-desktop-shape pointer-events-none absolute inset-0 z-20 hidden overflow-hidden lg:block"
  >

    <div className="em-unplanned-desktop-shine absolute" />

  </div>

  {/* ====================================================== */}
  {/* SECTION 03 — CUSTOM STYLES                             */}
  {/* ====================================================== */}

  <style>{`

    /* ==================================================== */
    /* DESKTOP — REVERSED CURVED ORANGE AREA                */
    /* ==================================================== */

    .em-unplanned-desktop-shape {

      clip-path: url(#em-unplanned-curve);

    }


    /* ==================================================== */
    /* ANIMATED ORANGE BACKGROUND                           */
    /* ==================================================== */

    .em-unplanned-gradient {

      background: linear-gradient(
        120deg,
        #9a3412,
        #c2410c,
        #ea580c,
        #f97316,
        #fb923c,
        #f59e0b,
        #c2410c
      );

      background-size: 500% 500%;

      animation:
        emUnplannedGradient
        14s
        ease-in-out
        infinite;

    }

    @keyframes emUnplannedGradient {

      0%, 100% {

        background-position: 0% 50%;

      }

      50% {

        background-position: 100% 50%;

      }

    }


    /* ==================================================== */
    /* FULL ORANGE AREA — SHINING EFFECT                    */
    /* ==================================================== */

    .em-unplanned-desktop-shine,
    .em-unplanned-mobile-shine {

      top: -50%;

      height: 200%;

      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(255,255,255,0.04) 15%,
        rgba(255,255,255,0.18) 35%,
        rgba(255,255,255,0.38) 50%,
        rgba(255,255,255,0.18) 65%,
        rgba(255,255,255,0.04) 85%,
        transparent 100%
      );

      transform: skewX(-25deg);

    }


    /* ==================================================== */
    /* DESKTOP — SHINING EFFECT                            */
    /* ==================================================== */

    .em-unplanned-desktop-shine {

      left: -45%;

      width: 22%;

      animation:
        emUnplannedDesktopShine
        6s
        ease-in-out
        infinite;

    }

    @keyframes emUnplannedDesktopShine {

      0%, 15% {

        left: -45%;

        opacity: 0;

      }

      23% {

        opacity: 1;

      }

      55% {

        left: 75%;

        opacity: 1;

      }

      65%, 100% {

        left: 75%;

        opacity: 0;

      }

    }


    /* ==================================================== */
    /* MOBILE — SHINING EFFECT                             */
    /* ==================================================== */

    .em-unplanned-mobile-shine {

      left: -85%;

      width: 40%;

      animation:
        emUnplannedMobileShine
        6s
        ease-in-out
        infinite;

    }

    @keyframes emUnplannedMobileShine {

      0%, 15% {

        left: -85%;

        opacity: 0;

      }

      23% {

        opacity: 1;

      }

      55% {

        left: 155%;

        opacity: 1;

      }

      65%, 100% {

        left: 155%;

        opacity: 0;

      }

    }


    /* ==================================================== */
    /* COLOUR CHANGING LIGHTBULB                            */
    /* ==================================================== */

    .em-colour-bulb {

      color: #f97316;

      animation:
        emBulbColourChange
        14s
        ease-in-out
        infinite;

    }

    @keyframes emBulbColourChange {

      0%, 100% {

        color: #9a3412;

      }

      16% {

        color: #c2410c;

      }

      33% {

        color: #ea580c;

      }

      50% {

        color: #f97316;

      }

      66% {

        color: #fb923c;

      }

      83% {

        color: #f59e0b;

      }

    }


    /* ==================================================== */
    /* LIGHTBULB — DEFAULT STATE                            */
    /* ==================================================== */

    .em-colour-bulb-glow {

      background: radial-gradient(
        circle at 50% 40%,
        currentColor 0%,
        transparent 65%
      );

      opacity: 0;

      filter: blur(10px);

      transform: scale(0.85);

      transition:
        opacity 500ms ease,
        transform 500ms ease;

    }

    .em-colour-bulb-svg {

      filter: none;

      transition: filter 500ms ease;

    }

    .em-colour-bulb-rays {

      opacity: 0.35;

      transition: opacity 500ms ease;

    }


    /* ==================================================== */
    /* LIGHTBULB — HOVER AND TOUCH                          */
    /* ==================================================== */

    .em-bulb-hover-area:hover .em-colour-bulb-glow,
    .em-bulb-hover-area:active .em-colour-bulb-glow {

      opacity: 0.18;

      transform: scale(1.05);

    }

    .em-bulb-hover-area:hover .em-colour-bulb-svg,
    .em-bulb-hover-area:active .em-colour-bulb-svg {

      filter: drop-shadow(0 0 4px currentColor);

    }

    .em-bulb-hover-area:hover .em-colour-bulb-rays,
    .em-bulb-hover-area:active .em-colour-bulb-rays {

      opacity: 1;

    }


    /* ==================================================== */
    /* REDUCED MOTION                                       */
    /* ==================================================== */

    @media (prefers-reduced-motion: reduce) {

      .em-unplanned-gradient,
      .em-unplanned-desktop-shine,
      .em-unplanned-mobile-shine,
      .em-colour-bulb {

        animation: none !important;

      }

      .em-unplanned-desktop-shine,
      .em-unplanned-mobile-shine {

        display: none;

      }

      .em-unplanned-gradient {

        background-position: 50% 50%;

      }

      .em-colour-bulb {

        color: #f97316;

      }

      .em-colour-bulb-glow,
      .em-colour-bulb-svg,
      .em-colour-bulb-rays {

        transition: none !important;

      }

    }

  `}</style>

</section>


{/* ====================================================== */}
{/* 04 — OUR JOURNEY                                       */}
{/* ====================================================== */}
{/* ====================================================== */}
{/* 04 — OUR JOURNEY                                       */}
{/* ====================================================== */}

<section
  id="our-journey"
  className="relative isolate scroll-mt-24 overflow-hidden bg-white px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
>

  {/* ==================================================== */}
  {/* DECORATIVE BACKGROUND                                */}
  {/* ==================================================== */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden"
  >

    {/* TOP LEFT CIRCLES */}

    <div className="absolute -left-64 -top-64 h-[620px] w-[620px] rounded-full border-[55px] border-orange-50" />

    <div className="absolute -left-44 -top-44 h-[460px] w-[460px] rounded-full border border-orange-100" />

    <div className="absolute -left-28 -top-28 h-[320px] w-[320px] rounded-full border-[25px] border-orange-50/70" />


    {/* BOTTOM RIGHT CIRCLES */}

    <div className="absolute -bottom-64 -right-64 h-[650px] w-[650px] rounded-full border-[60px] border-orange-50" />

    <div className="absolute -bottom-44 -right-44 h-[480px] w-[480px] rounded-full border border-orange-100" />

    <div className="absolute -bottom-28 -right-28 h-[320px] w-[320px] rounded-full border-[25px] border-orange-50/70" />


    {/* AMBIENT GLOW */}

    <div className="absolute left-1/2 top-[60%] h-[350px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-100/25 blur-[120px]" />

  </div>


  <div className="relative mx-auto w-full max-w-[1500px]">

    {/* ================================================== */}
    {/* SECTION HEADER                                     */}
    {/* ================================================== */}

    <div className="mx-auto max-w-7xl text-center">

      {/* SECTION LABEL */}

      <div className="mb-6 flex items-center justify-center gap-3">

        <span className="h-[2px] w-10 rounded-full bg-orange-500" />

        <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-orange-600">

          Our Journey

        </p>

        <span className="h-[2px] w-10 rounded-full bg-orange-500" />

      </div>


      {/* MAIN HEADING */}

      <h2 className="text-4xl font-extrabold leading-[1.15] tracking-[-0.055em] text-slate-950 sm:text-5xl lg:text-[58px] xl:text-[64px]">

        <span className="block xl:inline">

          One Journey.

        </span>

        {" "}

        <span
          className={`block pb-3 xl:inline ${gradientText}`}
          style={{
            lineHeight: 1.2,
          }}
        >

          Many Turning Points.

        </span>

      </h2>


      {/* DECORATIVE LINE */}

      <div className="mt-6 flex items-center justify-center gap-2">

        <span className="h-[3px] w-14 rounded-full bg-orange-600" />

        <span className="h-[3px] w-4 rounded-full bg-orange-400" />

        <span className="h-[3px] w-2 rounded-full bg-amber-300" />

      </div>


      {/* DESCRIPTION */}

      <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 lg:text-[17px]">

        From a single poster design to a Private Limited company,
        every chapter represents a meaningful step in our story.

      </p>

    </div>


    {/* ================================================== */}
    {/* ROADMAP CONTAINER                                  */}
    {/* ================================================== */}

    <div
      ref={journeyMapRef}
      data-playing={journeyCanAnimate}
      className="em-journey-map relative mx-auto mt-14 max-w-3xl xl:mt-16 xl:max-w-none"
    >

      {/* ================================================ */}
      {/* DESKTOP ROAD SVG                                 */}
      {/* ================================================ */}

      <svg
        aria-hidden="true"
        viewBox={`0 0 ${JOURNEY_ROAD_WIDTH} ${JOURNEY_ROAD_HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible xl:block"
      >

        <defs>

          {/* ROAD GRADIENT */}

          <linearGradient
            id="em-journey-road-gradient"
            gradientUnits="userSpaceOnUse"
            x1="60"
            y1="0"
            x2="1340"
            y2="0"
          >

            <stop
              offset="0%"
              stopColor="#9a3412"
            />

            <stop
              offset="15%"
              stopColor="#c2410c"
            />

            <stop
              offset="35%"
              stopColor="#ea580c"
            />

            <stop
              offset="55%"
              stopColor="#f97316"
            />

            <stop
              offset="75%"
              stopColor="#fb923c"
            />

            <stop
              offset="90%"
              stopColor="#f59e0b"
            />

            <stop
              offset="100%"
              stopColor="#fbbf24"
            />

          </linearGradient>


          {/* ROAD SHADOW */}

          <filter
            id="em-journey-road-shadow"
            x="-20%"
            y="-50%"
            width="140%"
            height="200%"
          >

            <feDropShadow
              dx="0"
              dy="5"
              stdDeviation="6"
              floodColor="#c2410c"
              floodOpacity="0.13"
            />

          </filter>


          {/* TRAVELLING LIGHT GLOW */}

          <filter
            id="em-journey-light-glow"
            x="-200%"
            y="-200%"
            width="500%"
            height="500%"
          >

            <feGaussianBlur stdDeviation="5" />

          </filter>


          {/* ROAD MARKING MASK */}

          <mask
            id="em-journey-road-mask"
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={JOURNEY_ROAD_WIDTH}
            height={JOURNEY_ROAD_HEIGHT}
          >

            <path
              data-em-road-draw
              d={journeyRoadPath}
              fill="none"
              pathLength={1}
              stroke="white"
              strokeWidth="44"
              strokeLinecap="round"
              strokeDasharray="1 1"
              strokeDashoffset="1"
            />

          </mask>

        </defs>


        {/* ============================================== */}
        {/* FAINT ROAD — BEFORE ANIMATION                  */}
        {/* ============================================== */}

        <path
          ref={journeyPathRef}
          d={journeyRoadPath}
          stroke="#fff1e5"
          strokeWidth="62"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d={journeyRoadPath}
          stroke="#fed7aa"
          strokeWidth="52"
          strokeLinecap="round"
          opacity="0.6"
        />

        <path
          d={journeyRoadPath}
          stroke="#fff7ed"
          strokeWidth="42"
          strokeLinecap="round"
        />

        <path
          d={journeyRoadPath}
          stroke="#fdba74"
          strokeWidth="2"
          strokeDasharray="12 12"
          opacity="0.35"
        />


        {/* ============================================== */}
        {/* ANIMATED ORANGE ROAD                           */}
        {/* ============================================== */}

        <g filter="url(#em-journey-road-shadow)">

          {/* OUTER ROAD BORDER */}

          <path
            data-em-road-draw
            d={journeyRoadPath}
            pathLength={1}
            stroke="#ffedd5"
            strokeWidth="62"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1 1"
            strokeDashoffset="1"
          />

          {/* INNER ROAD BORDER */}

          <path
            data-em-road-draw
            d={journeyRoadPath}
            pathLength={1}
            stroke="#fdba74"
            strokeWidth="52"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1 1"
            strokeDashoffset="1"
          />

          {/* MAIN GRADIENT ROAD */}

          <path
            data-em-road-draw
            d={journeyRoadPath}
            pathLength={1}
            stroke="url(#em-journey-road-gradient)"
            strokeWidth="42"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1 1"
            strokeDashoffset="1"
          />

          {/* ANIMATED WHITE ROAD MARKINGS */}

          <path
            d={journeyRoadPath}
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="14 14"
            mask="url(#em-journey-road-mask)"
            className="em-journey-road-markings"
          />

        </g>


        {/* ============================================== */}
        {/* CONNECTORS AND MILESTONE MARKERS               */}
        {/* ============================================== */}

        {journeyRoadPoints.map((point, index) => {

          const isReached =
            journeyReached > index;

          const isActive =
            journeyHighlightedCard === index;

          const connectorEnd =
            point.side === "bottom"
              ? 365
              : 130;


          return (

            <g key={index}>

              {/* CONNECTOR LINE */}

              <path
                d={`M${point.x} ${point.y} V${connectorEnd}`}
                pathLength={1}
                stroke={
                  isActive
                    ? "#c2410c"
                    : "#f97316"
                }
                strokeWidth={
                  isActive ? 3 : 2
                }
                strokeLinecap="round"
                strokeDasharray="1 1"
                strokeDashoffset={
                  isReached ? 0 : 1
                }
                className="em-journey-connector"
              />


              {/* CONNECTOR END DOT */}

              <circle
                cx={point.x}
                cy={connectorEnd}
                r="3.5"
                fill="#f97316"
                opacity={
                  isReached ? 1 : 0
                }
                className="em-journey-marker"
              />


              {/* MILESTONE POINT */}

              <g
                opacity={
                  isReached ? 1 : 0
                }
                className="em-journey-marker"
              >

                {/* ACTIVE GLOW */}

                <circle
                  cx={point.x}
                  cy={point.y}
                  r="30"
                  fill="#fdba74"
                  opacity={
                    isActive ? 0.5 : 0
                  }
                  className="em-journey-active-glow"
                />


                {/* OUTER CIRCLE */}

                <circle
                  cx={point.x}
                  cy={point.y}
                  r="20"
                  fill="#fff7ed"
                  stroke="#fdba74"
                  strokeWidth="2"
                />


                {/* INNER CIRCLE */}

                <circle
                  cx={point.x}
                  cy={point.y}
                  r="13"
                  fill="white"
                  stroke="#ea580c"
                  strokeWidth="3"
                />


                {/* CENTER POINT */}

                <circle
                  cx={point.x}
                  cy={point.y}
                  r="6"
                  fill="#ea580c"
                />

              </g>

            </g>

          );

        })}


        {/* ============================================== */}
        {/* TRAVELLING LIGHT                               */}
        {/* ============================================== */}

        <g
          ref={journeyLightRef}
          transform="translate(60 340)"
          opacity={
            journeyCompleted ? 0 : 1
          }
          className="em-journey-travel-light"
        >

          <circle
            r="16"
            fill="#fff7ed"
            filter="url(#em-journey-light-glow)"
          />

          <circle
            r="9"
            fill="#fef3c7"
            opacity="0.6"
          />

          <circle
            r="5"
            fill="white"
          />

        </g>

      </svg>


      {/* ================================================ */}
      {/* DESKTOP START                                    */}
      {/* ================================================ */}

      <div
        className="absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 xl:block"
        style={{
          left: `${(60 / JOURNEY_ROAD_WIDTH) * 100}%`,
          top: `${(340 / JOURNEY_ROAD_HEIGHT) * 100}%`,
        }}
      >

        <div className="relative flex flex-col items-center">

          {/* START LABEL */}

          <div className="absolute bottom-[calc(100%+14px)] w-[110px] text-center">

            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-600">

              2022

            </p>

            <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 2xl:text-[30px]">

              Start

            </h3>

          </div>


          {/* START ICON */}

          <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#9a3412] to-[#ea580c] text-white shadow-[0_0_0_5px_#ffedd5,0_8px_20px_rgba(194,65,12,0.2)] 2xl:h-[64px] 2xl:w-[64px]">

            <Flag
              size={25}
              strokeWidth={1.8}
            />

          </div>

        </div>

      </div>


      {/* ================================================ */}
      {/* MOBILE VERTICAL ROAD                             */}
      {/* ================================================ */}

      <div
        aria-hidden="true"
        className="absolute bottom-8 left-[24px] top-6 w-[10px] -translate-x-1/2 overflow-hidden rounded-full border-2 border-orange-200 bg-gradient-to-b from-[#9a3412] via-[#f97316] to-[#f59e0b] xl:hidden"
      >

        <div className="em-journey-mobile-markings absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2" />

      </div>


      {/* ================================================ */}
      {/* MOBILE START                                     */}
      {/* ================================================ */}

      <div className="relative mb-7 grid grid-cols-[48px_minmax(0,1fr)] items-center gap-4 xl:hidden">

        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#9a3412] to-[#ea580c] text-white shadow-[0_0_0_3px_#ffedd5]">

          <Flag size={21} />

        </div>

        <div>

          <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-orange-600">

            Where It All Began

          </p>

          <h3 className="mt-1 text-2xl font-extrabold tracking-tight">

            Start — 2022

          </h3>

        </div>

      </div>


      {/* ================================================ */}
      {/* INTERACTIVE MILESTONE CARDS                      */}
      {/* ================================================ */}

      <div className="space-y-5 xl:space-y-0">

        {milestones.map((milestone, index) => {

          const point =
            journeyRoadPoints[index];

          if (!point) return null;

          const Icon = milestone.icon;


          /* CARD REVEAL */

          const isRevealed =
            journeyReached > index;


          /* ACTIVE CARD */

          const isActive =
            journeyHighlightedCard === index;


          /* AUTOMATIC SPOTLIGHT */

          const isSpotlight =
            journeyAutoSpotlight &&
            journeyAutoCard === index;


          /* DETAILS PANEL */

          const isDetailOpen =
            journeyActiveCard === index ||
            journeyAutoDetailCard === index;


          /* AUTOMATIC DETAILS */

          const isAutomaticDetail =
            journeyActiveCard !== index &&
            journeyAutoDetailCard === index;


          const detailId =
            `journey-details-${index}`;


          return (

            <article
              key={milestone.year}
              data-em-mobile
              data-visible={isRevealed}
              data-side={point.side}
              data-active={isActive}
              data-spotlight={isSpotlight}
              data-auto-detail={isAutomaticDetail}
              className="em-journey-card relative grid grid-cols-[48px_minmax(0,1fr)] items-start gap-4"
              style={{
                "--journey-x":
                  `${(point.x / JOURNEY_ROAD_WIDTH) * 100}%`,
              } as CSSProperties}


              /* MANUAL HOVER */

              onPointerEnter={(event) => {

                if (
                  event.pointerType === "mouse" &&
                  (!journeyDesktop || isRevealed)
                ) {

                  setJourneyActiveCard(index);

                }

              }}


              onPointerLeave={(event) => {

                if (
                  event.pointerType === "mouse" &&
                  !event.currentTarget.querySelector(
                    ":focus-visible"
                  )
                ) {

                  setJourneyActiveCard(
                    (current) =>
                      current === index
                        ? null
                        : current
                  );

                }

              }}

            >

              {/* ====================================== */}
              {/* MOBILE MILESTONE ICON                  */}
              {/* ====================================== */}

              <div
                className={`relative z-10 mt-3 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br ${milestone.color} text-white shadow-[0_0_0_3px_#ffedd5] xl:hidden`}
              >

                <Icon
                  size={21}
                  strokeWidth={1.7}
                />

              </div>


              {/* ====================================== */}
              {/* CARD WRAPPER                           */}
              {/* ====================================== */}

              <div className="em-journey-card-inner relative min-w-0">

                {/* ==================================== */}
                {/* COMPACT MILESTONE CARD               */}
                {/* ==================================== */}

                <button
                  type="button"
                  aria-expanded={isDetailOpen}
                  aria-controls={detailId}

                  onClick={() => {

                    setJourneyActiveCard(
                      (current) =>
                        current === index
                          ? null
                          : index
                    );

                  }}

                  onFocus={(event) => {

                    if (
                      event.currentTarget.matches(
                        ":focus-visible"
                      )
                    ) {

                      setJourneyActiveCard(index);

                    }

                  }}

                  onBlur={() => {

                    setJourneyActiveCard(
                      (current) =>
                        current === index
                          ? null
                          : current
                    );

                  }}

                  onKeyDown={(event) => {

                    if (event.key === "Escape") {

                      setJourneyActiveCard(null);

                      setJourneyPaused(true);

                    }

                  }}

                  className={`em-journey-compact-card group relative isolate block w-full overflow-hidden bg-gradient-to-br ${milestone.color} px-3 py-4 text-left text-white 2xl:px-4`}
                  style={{
                    clipPath:
                      "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)",
                  }}
                >

                  {/* DECORATIVE CIRCLES */}

                  <div className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full border-[20px] border-white/10" />

                  <div className="pointer-events-none absolute -bottom-20 -left-10 h-36 w-36 rounded-full border-[18px] border-white/10" />


                  {/* CHAPTER NUMBER */}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 right-1 select-none text-[65px] font-extrabold leading-none tracking-tighter text-white/10"
                  >

                    0{index + 1}

                  </span>


                  <div className="relative flex items-center gap-2.5">

                    {/* MILESTONE ICON */}

                    <div className="em-journey-card-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/15 transition-transform duration-300 2xl:h-12 2xl:w-12">

                      <Icon
                        size={21}
                        strokeWidth={1.7}
                      />

                    </div>


                    {/* YEAR AND LABEL */}

                    <div className="min-w-0 flex-1">

                      <p className="text-[29px] font-extrabold leading-none tracking-[-0.055em] 2xl:text-[36px]">

                        {milestone.year}

                      </p>

                      <p className="mt-1.5 text-[9px] font-bold uppercase leading-[1.4] tracking-[0.06em] text-white 2xl:text-[10px]">

                        {milestone.label}

                      </p>

                    </div>


                    {/* DETAILS INDICATOR */}

                    <ArrowUpRight
                      size={15}
                      strokeWidth={2}
                      className="shrink-0 self-start text-white/80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />

                  </div>


                  {/* CARD SHINE */}

                  <div className="em-journey-card-shine pointer-events-none absolute" />

                </button>


                {/* ==================================== */}
                {/* FLOATING STORY DETAILS               */}
                {/* ==================================== */}

                <div
                  id={detailId}
                  hidden={!isDetailOpen}
                  className="em-journey-detail-panel"
                >

                  <div className="relative overflow-hidden rounded-xl border border-orange-200 bg-white p-5 shadow-[0_15px_45px_rgba(124,45,18,0.16)]">

                    {/* DECORATIVE WATERMARK */}

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-5 -right-1 select-none text-[100px] font-extrabold leading-none tracking-tighter text-orange-50"
                    >

                      0{index + 1}

                    </span>


                    <div className="relative">

                      {/* CHAPTER LABEL */}

                      <div className="mb-3 flex items-center gap-2">

                        <span className="h-[2px] w-6 rounded-full bg-orange-500" />

                        <p className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-orange-600">

                          Chapter 0{index + 1}

                        </p>

                      </div>


                      {/* MILESTONE TITLE */}

                      <h3 className="text-lg font-extrabold leading-[1.35] tracking-[-0.035em] text-slate-950">

                        {milestone.title}

                      </h3>


                      {/* MILESTONE DESCRIPTION */}

                      <p className="mt-3 text-[13px] leading-[1.85] text-slate-600">

                        {milestone.description}

                      </p>


                      {/* DECORATIVE LINE */}

                      <div className="mt-4 flex items-center gap-1.5">

                        <span className="h-[2px] w-10 rounded-full bg-orange-500" />

                        <span className="h-[2px] w-2 rounded-full bg-amber-300" />

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </article>

          );

        })}

      </div>


      {/* ================================================ */}
      {/* DESKTOP FUTURE                                   */}
      {/* ================================================ */}

      <div
        className="absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 xl:block"
        style={{
          left: `${(1340 / JOURNEY_ROAD_WIDTH) * 100}%`,
          top: `${(145 / JOURNEY_ROAD_HEIGHT) * 100}%`,
        }}
      >

        <div
          className="em-journey-future-reveal relative flex flex-col items-center"
          data-visible={journeyCompleted}
        >

          {/* FUTURE LABEL */}

          <div className="absolute bottom-[calc(100%+16px)] w-[150px] text-center">

            <p className="text-[9px] font-extrabold uppercase tracking-[0.13em] text-orange-600">

              The Next Chapter

            </p>

            <h3 className="mt-1 text-[29px] font-extrabold leading-none tracking-tight text-slate-950 2xl:text-[34px]">

              Future

            </h3>

          </div>


          {/* FUTURE GLOW */}

          <div className="em-journey-future-glow pointer-events-none absolute -inset-4 rounded-full bg-amber-300/40 blur-xl" />


          {/* FUTURE ROCKET */}

          <div className="relative flex h-[62px] w-[62px] items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#c2410c] via-[#f97316] to-[#f59e0b] text-white shadow-[0_0_0_6px_#ffedd5,0_10px_25px_rgba(249,115,22,0.25)] 2xl:h-[70px] 2xl:w-[70px]">

            <Rocket
              size={29}
              strokeWidth={1.7}
              className="em-journey-rocket"
            />

            <Sparkles
              size={13}
              className="absolute right-1.5 top-1.5 text-amber-100"
            />

          </div>

        </div>

      </div>


      {/* ================================================ */}
      {/* MOBILE FUTURE                                    */}
      {/* ================================================ */}

      <div
        data-em-mobile
        className="em-journey-mobile-future-reveal relative mt-7 grid grid-cols-[48px_minmax(0,1fr)] items-center gap-4 xl:hidden"
      >

        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_0_0_4px_#ffedd5]">

          <Rocket size={23} />

        </div>


        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#c2410c] via-[#f97316] to-[#f59e0b] p-5 text-white">

          <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border-[25px] border-white/10" />


          <div className="relative">

            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-orange-100">

              The Next Chapter

            </p>

            <h3 className="mt-1 text-3xl font-extrabold tracking-tight">

              Future

            </h3>

            <p className="mt-2 text-sm font-semibold">

              Building a Brand That Lasts.

            </p>

          </div>

        </div>

      </div>

    </div>


    {/* ================================================== */}
    {/* ROADMAP CONTROLS                                   */}
    {/* ================================================== */}

    <div className="mt-8 hidden flex-wrap items-center justify-center gap-5 xl:flex">

      {/* HOVER INSTRUCTION */}

      <div className="flex items-center gap-2.5">

        <span className="relative flex h-2.5 w-2.5">

          {journeyAutoRunning && (

            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-60 motion-reduce:animate-none" />

          )}

          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500" />

        </span>


        <p className="text-xs font-medium text-slate-500">

          Hover over a milestone to explore its story.

        </p>

      </div>


      <span className="h-6 w-px bg-orange-200 motion-reduce:hidden" />


      {/* PAUSE / RESUME ANIMATION */}

      <button
        type="button"
        onClick={() => {

          setJourneyPaused(
            (previous) => !previous
          );

        }}
        className="group inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2.5 text-xs font-bold text-orange-600 transition-all duration-300 hover:border-orange-500 hover:bg-orange-50 motion-reduce:hidden"
      >

        {journeyPaused ? (

          <Play size={15} />

        ) : (

          <Pause size={15} />

        )}

        {journeyPaused
          ? "Resume Animation"
          : "Pause Animation"}

      </button>


      {/* REPLAY JOURNEY */}

      <button
        type="button"
        onClick={replayJourney}
        className="group inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2.5 text-xs font-bold text-orange-600 transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white motion-reduce:hidden"
      >

        <RotateCcw
          size={15}
          className="transition-transform duration-500 group-hover:-rotate-90"
        />

        Replay Journey

      </button>

    </div>


    {/* MOBILE INSTRUCTION */}

    <p className="mt-7 text-center text-xs font-medium text-slate-500 xl:hidden">

      Tap a milestone to explore its story.

    </p>

  </div>


  {/* ==================================================== */}
  {/* CUSTOM CSS & ANIMATIONS                              */}
  {/* ==================================================== */}

  <style>{`

    /* ================================================== */
    /* DESKTOP ROADMAP                                    */
    /* ================================================== */

    @media (min-width: 1280px) {

      #our-journey .em-journey-map {

        width: 100%;

        max-width: min(
          1400px,
          max(
            1000px,
            calc((100svh - 160px) * 2.8)
          )
        );

        height: auto;

        aspect-ratio: 1400 / 500;

      }


      /* ================================================ */
      /* MILESTONE CARD POSITIONING                       */
      /* ================================================ */

      #our-journey .em-journey-card {

        position: absolute;

        display: block;

        left: var(--journey-x);

        width: 17.5%;

        max-width: 240px;

        z-index: 10;

        transform: translateX(-50%);

      }


      /* BOTTOM CARDS */

      #our-journey
      .em-journey-card[data-side="bottom"] {

        top: 73%;

      }


      /* TOP CARDS */

      #our-journey
      .em-journey-card[data-side="top"] {

        bottom: 74%;

      }


      /* ACTIVE CARD LAYER */

      #our-journey
      .em-journey-card[data-active="true"] {

        z-index: 40;

      }


      /* ================================================ */
      /* INITIAL CARD REVEAL                              */
      /* ================================================ */

      #our-journey .em-journey-card-inner {

        opacity: 0;

        visibility: hidden;

        filter: drop-shadow(
          0 8px 12px rgba(194,65,12,0.1)
        );

        transition:
          opacity 500ms ease 250ms,
          transform 650ms
          cubic-bezier(0.22,1,0.36,1) 250ms,
          visibility 0s linear 250ms;

      }


      #our-journey
      .em-journey-card[data-side="bottom"]
      .em-journey-card-inner {

        transform:
          translateY(-18px)
          scale(0.96);

      }


      #our-journey
      .em-journey-card[data-side="top"]
      .em-journey-card-inner {

        transform:
          translateY(18px)
          scale(0.96);

      }


      #our-journey
      .em-journey-card[data-visible="true"]
      .em-journey-card-inner {

        opacity: 1;

        visibility: visible;

        transform:
          translateY(0)
          scale(1);

      }


      /* ================================================ */
      /* COMPACT CARD SIZE                                */
      /* ================================================ */

      #our-journey .em-journey-compact-card {

        min-height: 76px;

        padding-top: 12px;

        padding-bottom: 12px;

      }


      /* ================================================ */
      /* FLOATING DETAILS PANEL                           */
      /* ================================================ */

      #our-journey .em-journey-detail-panel {

        position: absolute;

        left: 50%;

        width: 290px;

        max-width: 32vw;

        z-index: 50;

        transform: translateX(-50%);

      }


      /* BOTTOM CARD DETAILS — OPEN UPWARD */

      #our-journey
      .em-journey-card[data-side="bottom"]
      .em-journey-detail-panel {

        bottom: 100%;

        padding-bottom: 10px;

      }


      /* TOP CARD DETAILS — OPEN DOWNWARD */

      #our-journey
      .em-journey-card[data-side="top"]
      .em-journey-detail-panel {

        top: 100%;

        padding-top: 10px;

      }


      /* ================================================ */
      /* ROUND 02 — AUTOMATIC CARD SPOTLIGHT              */
      /* ================================================ */

      #our-journey
      .em-journey-card[data-spotlight="true"] {

        z-index: 45;

      }


      #our-journey
      .em-journey-card[data-spotlight="true"]
      .em-journey-compact-card {

        animation:
          emJourneyMilestoneSpotlight
          ${JOURNEY_SPOTLIGHT_DURATION}ms
          cubic-bezier(0.22,1,0.36,1)
          both;

      }


      #our-journey
      .em-journey-card[data-spotlight="true"]
      .em-journey-card-inner {

        animation:
          emJourneySpotlightShadow
          ${JOURNEY_SPOTLIGHT_DURATION}ms
          ease-in-out
          both;

      }


      /* ================================================ */
      /* ROUND 03 — AUTOMATIC DETAILS POPUP               */
      /* ================================================ */

      #our-journey
      .em-journey-card[data-auto-detail="true"] {

        z-index: 50;

      }


      #our-journey
      .em-journey-card[data-auto-detail="true"]
      .em-journey-detail-panel {

        pointer-events: none;

      }


      #our-journey
      .em-journey-card[data-auto-detail="true"]
      .em-journey-detail-panel:not([hidden]) > div {

        animation:
          emJourneyAutomaticPopup
          ${JOURNEY_DETAILS_DURATION}ms
          ease-in-out
          both;

      }

    }


    /* ================================================== */
    /* GENERAL CARD INTERACTION                           */
    /* ================================================== */

    #our-journey .em-journey-compact-card {

      cursor: pointer;

      transform-origin: center;

      transition:
        filter 300ms ease,
        transform 350ms ease;

    }


    #our-journey
    .em-journey-card[data-active="true"]
    .em-journey-compact-card {

      filter: brightness(1.06);

      transform: scale(1.025);

    }


    #our-journey
    .em-journey-card[data-active="true"]
    .em-journey-card-icon {

      transform:
        rotate(-7deg)
        scale(1.04);

    }


    #our-journey
    .em-journey-card-inner:focus-within {

      outline: 2px solid #c2410c;

      outline-offset: 5px;

    }


    /* ================================================== */
    /* MANUAL DETAILS POPUP                               */
    /* ================================================== */

    #our-journey .em-journey-detail-panel[hidden] {

      display: none;

    }


    #our-journey
    .em-journey-detail-panel:not([hidden]) > div {

      animation:
        emJourneyDetailsIn
        300ms
        cubic-bezier(0.22,1,0.36,1)
        both;

    }


    @keyframes emJourneyDetailsIn {

      from {

        opacity: 0;

        transform:
          translateY(8px)
          scale(0.96);

      }

      to {

        opacity: 1;

        transform:
          translateY(0)
          scale(1);

      }

    }


    /* ================================================== */
    /* ROUND 02 — CARD ZOOM KEYFRAMES                     */
    /* ================================================== */

    @keyframes emJourneyMilestoneSpotlight {

      0% {

        transform: scale(1);

        filter: brightness(1);

      }

      35% {

        transform: scale(1.09);

        filter: brightness(1.1);

      }

      65% {

        transform: scale(1.07);

        filter: brightness(1.07);

      }

      100% {

        transform: scale(1);

        filter: brightness(1);

      }

    }


    /* SPOTLIGHT SHADOW */

    @keyframes emJourneySpotlightShadow {

      0%, 100% {

        filter: drop-shadow(
          0 8px 12px rgba(194,65,12,0.1)
        );

      }

      45% {

        filter: drop-shadow(
          0 12px 22px rgba(249,115,22,0.28)
        );

      }

    }


    /* ================================================== */
    /* ROUND 03 — AUTOMATIC POPUP KEYFRAMES               */
    /* ================================================== */

    @keyframes emJourneyAutomaticPopup {

      0% {

        opacity: 0;

        transform:
          translateY(10px)
          scale(0.94);

      }

      10% {

        opacity: 1;

        transform:
          translateY(0)
          scale(1);

      }

      90% {

        opacity: 1;

        transform:
          translateY(0)
          scale(1);

      }

      100% {

        opacity: 0;

        transform:
          translateY(6px)
          scale(0.97);

      }

    }


    /* ================================================== */
    /* ROAD MARKINGS                                      */
    /* ================================================== */

    #our-journey .em-journey-road-markings {

      animation:
        emJourneyRoadMovement
        1.6s
        linear
        infinite;

    }


    @keyframes emJourneyRoadMovement {

      from {

        stroke-dashoffset: 0;

      }

      to {

        stroke-dashoffset: -28;

      }

    }


    /* ================================================== */
    /* CONNECTOR AND MARKER ANIMATIONS                    */
    /* ================================================== */

    #our-journey .em-journey-connector {

      transition:
        stroke-dashoffset 500ms ease,
        stroke 300ms ease,
        stroke-width 300ms ease;

    }


    #our-journey .em-journey-marker,

    #our-journey .em-journey-active-glow,

    #our-journey .em-journey-travel-light {

      transition:
        opacity 350ms ease;

    }


    /* ================================================== */
    /* CARD SHINE                                         */
    /* ================================================== */

    #our-journey .em-journey-card-shine {

      top: -60%;

      left: -100%;

      width: 45%;

      height: 220%;

      background: linear-gradient(
        90deg,
        transparent,
        rgba(255,255,255,0.35),
        transparent
      );

      transform: skewX(-25deg);

    }


    #our-journey
    .em-journey-card[data-active="true"]
    .em-journey-card-shine {

      animation:
        emJourneyCompactShine
        1s
        ease-in-out;

    }


    @keyframes emJourneyCompactShine {

      from {

        left: -100%;

      }

      to {

        left: 160%;

      }

    }


    /* ================================================== */
    /* FUTURE REVEAL                                      */
    /* ================================================== */

    #our-journey .em-journey-future-reveal {

      opacity: 0;

      visibility: hidden;

      transform: scale(0.5);

      transition:
        opacity 700ms ease,
        transform 800ms
        cubic-bezier(0.22,1,0.36,1);

    }


    #our-journey
    .em-journey-future-reveal[data-visible="true"] {

      opacity: 1;

      visibility: visible;

      transform: scale(1);

    }


    /* FUTURE GLOW */

    #our-journey .em-journey-future-glow {

      animation:
        emJourneyFutureGlow
        3.5s
        ease-in-out
        infinite;

    }


    @keyframes emJourneyFutureGlow {

      0%, 100% {

        opacity: 0.3;

        transform: scale(0.9);

      }

      50% {

        opacity: 0.8;

        transform: scale(1.15);

      }

    }


    /* ROCKET FLOAT */

    #our-journey .em-journey-rocket {

      animation:
        emJourneyRocketFloat
        3s
        ease-in-out
        infinite;

    }


    @keyframes emJourneyRocketFloat {

      0%, 100% {

        transform: translateY(0);

      }

      50% {

        transform: translateY(-4px);

      }

    }


    /* ================================================== */
    /* PAUSE CONTINUOUS DECORATIVE ANIMATIONS              */
    /* ================================================== */

    #our-journey
    .em-journey-map[data-playing="false"]
    .em-journey-road-markings,

    #our-journey
    .em-journey-map[data-playing="false"]
    .em-journey-future-glow,

    #our-journey
    .em-journey-map[data-playing="false"]
    .em-journey-rocket {

      animation-play-state: paused;

    }


    /* ================================================== */
    /* MOBILE & TABLET LAYOUT                             */
    /* ================================================== */

    @media (max-width: 1279px) {

      #our-journey .em-journey-detail-panel {

        position: relative;

        width: 100%;

        margin-top: 10px;

      }


      #our-journey .em-journey-card,

      #our-journey .em-journey-mobile-future-reveal {

        transition:
          opacity 600ms ease,
          transform 700ms ease;

      }


      #our-journey
      .em-journey-card[data-mobile-visible="false"],

      #our-journey
      .em-journey-mobile-future-reveal[data-mobile-visible="false"] {

        opacity: 0;

        transform: translateY(20px);

      }


      #our-journey
      .em-journey-card[data-mobile-visible="true"],

      #our-journey
      .em-journey-mobile-future-reveal[data-mobile-visible="true"] {

        opacity: 1;

        transform: translateY(0);

      }

    }


    /* MOBILE ROAD MARKINGS */

    #our-journey .em-journey-mobile-markings {

      background: repeating-linear-gradient(
        to bottom,
        white 0px,
        white 10px,
        transparent 10px,
        transparent 20px
      );

      background-size: 100% 20px;

      animation:
        emJourneyMobileRoad
        1.5s
        linear
        infinite;

    }

    @keyframes emJourneyMobileRoad {

      from {
        background-position: 0 0;
      }

      to {
        background-position: 0 20px;
      }

    }


    /* ================================================== */
    /* REDUCED MOTION                                     */
    /* ================================================== */

    @media (prefers-reduced-motion: reduce) {

      #our-journey *,

      #our-journey *::before,

      #our-journey *::after {

        animation: none !important;

        transition: none !important;

      }


      #our-journey .em-journey-card-inner,

      #our-journey .em-journey-future-reveal,

      #our-journey .em-journey-mobile-future-reveal {

        opacity: 1 !important;

        visibility: visible !important;

        transform: none !important;

      }


      #our-journey .em-journey-card {

        opacity: 1 !important;

      }


      #our-journey [data-em-road-draw],
      #our-journey .em-journey-connector {

        stroke-dashoffset: 0 !important;

      }


      #our-journey .em-journey-marker {

        opacity: 1 !important;

      }


      #our-journey .em-journey-travel-light,

      #our-journey .em-journey-card-shine {

        display: none;

      }

    }


    @media (prefers-reduced-motion: reduce)
    and (max-width: 1279px) {

      #our-journey .em-journey-card {

        transform: none !important;

      }

    }

  `}</style>

</section>

{/* ====================================================== */}
{/* 05 — THE CHALLENGES THAT SHAPED US                     */}
{/* ====================================================== */}

<section
  id="challenges"
  className={`relative scroll-mt-24 overflow-hidden bg-white ${sectionSpacing}`}
>
  <div className={sectionContainer}>

    {/* ================================================== */}
    {/* SECTION HEADING                                    */}
    {/* ================================================== */}

    <div className="grid items-end gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div>
        <SectionLabel>Lessons Along the Way</SectionLabel>

        <h2 className={sectionHeading}>
          The Challenges
          <span className={`block ${gradientText}`}>
            That Shaped Us.
          </span>
        </h2>
      </div>

      <div className="border-l-[3px] border-orange-500 bg-orange-50/70 p-6 sm:p-8">
        <p className={bodyText}>
          Our journey was never a straight road. There
          were challenges, interruptions, and moments
          when progress came to a standstill. Yet each
          time, we found a way to continue.
        </p>
      </div>
    </div>

    {/* ================================================== */}
    {/* CHALLENGE CARDS                                    */}
    {/* ================================================== */}

    <div className="mt-14 grid gap-5 md:grid-cols-3">
      {challenges.map((item) => {
        const Icon = item.icon;

        return (
          <article
            key={item.number}
            className={`group relative isolate overflow-hidden rounded-[1.8rem] bg-gradient-to-br ${item.color} p-7 text-white transition-all duration-500 ease-out hover:z-10 hover:shadow-[0_24px_55px_-15px_rgba(234,88,12,0.45)] motion-safe:hover:-translate-y-3 motion-safe:hover:scale-[1.025] motion-reduce:transition-none sm:p-8`}
          >

            {/* DOTTED BACKGROUND */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:10px_10px] transition-opacity duration-500 group-hover:opacity-[0.24] motion-reduce:transition-none"
            />

            {/* BACKGROUND NUMBER */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-7 text-[140px] font-extrabold leading-none tracking-[-0.08em] text-white/10 transition-all duration-700 group-hover:text-white/20 motion-safe:group-hover:-translate-x-2 motion-safe:group-hover:scale-110 motion-reduce:transition-none"
            >
              {item.number}
            </span>

            {/* DECORATIVE RING */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border-[32px] border-white/10 transition-all duration-700 group-hover:border-white/20 motion-safe:group-hover:scale-125 motion-reduce:transition-none"
            />

            {/* HOVER LIGHT EFFECT */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
            />

            {/* ANIMATED SHINE EFFECT */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 z-20 w-1/3 skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-[left] duration-1000 ease-out motion-safe:group-hover:left-[130%] motion-reduce:hidden"
            />

            {/* CARD ICON */}

            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-sm transition-all duration-500 group-hover:border-white/60 group-hover:bg-white/25 group-hover:shadow-lg group-hover:shadow-black/10 motion-safe:group-hover:rotate-[-8deg] motion-safe:group-hover:scale-110 motion-reduce:transition-none">
              <Icon size={26} strokeWidth={1.7} />
            </div>

            {/* CARD LABEL */}

            <p className="relative mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">
              {item.label}
            </p>

            {/* CARD TITLE */}

            <h3 className="relative mt-3 text-2xl font-extrabold leading-tight tracking-tight">
              {item.title}
            </h3>

            {/* CARD DESCRIPTION */}

            <p className="relative mt-4 text-sm leading-7 text-white">
              {item.description}
            </p>

            {/* ANIMATED BOTTOM LINE */}

            <div className="relative mt-8 h-[3px] w-10 overflow-hidden rounded-full bg-white/80 transition-all duration-700 ease-out group-hover:w-28 motion-reduce:transition-none">

              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/30" />

            </div>

          </article>
        );
      })}
    </div>

    {/* ================================================== */}
    {/* INSPIRATIONAL STATEMENT                            */}
    {/* ================================================== */}

    <div className="group relative mx-auto mt-16 max-w-5xl text-center sm:mt-20 lg:mt-24">

      {/* STATEMENT LABEL */}

      <div className="flex items-center justify-center gap-4">

        <span className="h-px w-8 bg-gradient-to-r from-transparent to-orange-400 sm:w-14" />

        <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-orange-600 sm:text-xs">
          Keep Moving Forward
        </span>

        <span className="h-px w-8 bg-gradient-to-l from-transparent to-orange-400 sm:w-14" />

      </div>

      {/* MAIN STATEMENT */}

      <blockquote className="mx-auto mt-6 max-w-4xl text-2xl font-extrabold leading-[1.5] tracking-[-0.035em] text-slate-900 sm:text-3xl lg:text-[36px]">

        The journey was not defined by how many
        times we stopped, but by

        <span
          className={`mt-1 block pb-2 ${gradientText}`}
        >
          our willingness to start again.
        </span>

      </blockquote>

      {/* ANIMATED BOTTOM ACCENT */}

      <div className="mt-7 flex items-center justify-center gap-1.5">

        <span className="h-[3px] w-12 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 transition-all duration-700 ease-out group-hover:w-20 motion-reduce:transition-none" />

        <span className="h-[3px] w-3 rounded-full bg-orange-400" />

        <span className="h-[3px] w-1.5 rounded-full bg-amber-400" />

      </div>

    </div>

  </div>
</section>


{/* ====================================================== */}
{/* 06 — OUR EVOLUTION                                     */}
{/* ====================================================== */}

<section
  id="our-evolution"
  className="relative w-full scroll-mt-24 overflow-hidden bg-[#fffaf5] py-16 sm:py-20 lg:py-24"
>
  {/* BACKGROUND GLOW */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-orange-200/25 blur-[140px]"
  />

  {/* ==================================================== */}
  {/* SECTION HEADING                                      */}
  {/* ==================================================== */}

  <div className="relative px-6 sm:px-8 lg:px-12">
    <div className={sectionContainer}>

      <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">

        {/* LEFT SIDE */}

        <div>
          <SectionLabel>Our Evolution</SectionLabel>

          <h2 className={sectionHeading}>
            From Creative Roots
            <span className={`block pb-2 ${gradientText}`}>
              To Digital Possibilities.
            </span>
          </h2>

          <div className="mt-5 flex items-center gap-1.5">
            <span className="h-[3px] w-12 rounded-full bg-orange-600" />
            <span className="h-[3px] w-3 rounded-full bg-orange-400" />
            <span className="h-[3px] w-1.5 rounded-full bg-amber-400" />
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="relative border-l-[3px] border-orange-500 py-2 pl-6 sm:pl-8">

          <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-600">
            An Evolving Identity
          </p>

          <p className={bodyText}>
            EasyMaster did not begin as an IT company.
            Our identity evolved through creativity,
            new opportunities, and an expanding interest
            in technology.
          </p>

        </div>

      </div>
    </div>
  </div>

  {/* ==================================================== */}
  {/* FULL WIDTH EVOLUTION CARDS                           */}
  {/* ==================================================== */}

  <div className="em-evolution-grid relative mt-12 grid w-full max-w-none sm:mt-14 lg:mt-16">

    {evolution.map((item, index) => {
      const Icon = item.icon;

      const position =
        index === 0
          ? "first"
          : index === evolution.length - 1
            ? "last"
            : "middle";

      const cardColors = [
        "from-[#9a3412] via-[#c2410c] to-[#ea580c]",
        "from-[#c2410c] via-[#ea580c] to-[#f97316]",
        "from-[#ea580c] via-[#f97316] to-[#f59e0b]",
      ];

      return (
        <article
          key={item.number}
          data-position={position}
          className={`em-evolution-card group relative isolate grid min-w-0 overflow-hidden bg-gradient-to-br ${cardColors[index] ?? item.color}`}
        >

          {/* DOTTED BACKGROUND */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:10px_10px] transition-opacity duration-500 group-hover:opacity-[0.22]"
          />

          {/* ============================================ */}
          {/* UPPER CONTENT AREA                           */}
          {/* ============================================ */}

          <div className="em-evolution-panel relative overflow-hidden px-6 py-6 text-white">

            {/* CONTRAST LAYER */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/[0.20] to-black/[0.08]"
            />

            {/* BACKGROUND NUMBER */}

            <span
              aria-hidden="true"
              className="em-evolution-number pointer-events-none absolute -top-6 right-5 select-none text-[135px] font-extrabold leading-none tracking-[-0.09em] text-white/10 transition-all duration-700 group-hover:text-white/20 motion-safe:group-hover:scale-110 2xl:text-[160px]"
            >
              {item.number}
            </span>

            {/* ICON AND PERIOD */}

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">

              <div className="flex items-center gap-3">

                {/* ICON — WITHOUT STATUS DOT */}

                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-white/40 bg-white/15 backdrop-blur-sm transition-all duration-500 group-hover:border-white/70 group-hover:bg-white/25 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110">

                  <Icon
                    size={25}
                    strokeWidth={1.7}
                  />

                </div>

                {/* CHAPTER NUMBER */}

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/75">
                    Chapter
                  </p>

                  <p className="mt-0.5 text-lg font-extrabold leading-none">
                    {item.number}
                  </p>
                </div>

              </div>

              {/* PERIOD */}

              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-2 text-[10px] font-bold tracking-wide text-white backdrop-blur-sm transition-colors duration-500 group-hover:bg-white/20">

                <span className="h-1.5 w-1.5 rounded-full bg-white" />

                {item.period}

              </span>

            </div>

            {/* CARD TITLE */}

            <div className="relative z-10 mt-6">

              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/90">
                {item.label}
              </p>

              <h3 className="mt-2 break-words text-[25px] font-extrabold leading-[1.18] tracking-[-0.035em] transition-transform duration-500 motion-safe:group-hover:translate-x-1 xl:text-[28px] 2xl:text-[32px]">
                {item.title}
              </h3>

              {/* TITLE ACCENT */}

              <div className="mt-4 flex items-center gap-1.5">

                <span className="h-[3px] w-9 rounded-full bg-white transition-all duration-700 group-hover:w-16" />

                <span className="h-[3px] w-2.5 rounded-full bg-white/65" />

                <span className="h-[3px] w-1 rounded-full bg-white/40" />

              </div>

            </div>

          </div>

          {/* ============================================ */}
          {/* TRANSPARENT WHITE CONTENT AREA               */}
          {/* ============================================ */}

          <div className="em-evolution-panel relative z-10 flex flex-col border-t border-white/40 bg-white/[0.35] px-6 py-5 transition-colors duration-500 group-hover:bg-white/[0.48]">

            {/* DESCRIPTION */}

            <p className="text-sm font-medium leading-[1.85] text-[#431407] 2xl:text-[15px]">
              {item.description}
            </p>

            {/* TAGS */}

            <div className="mt-auto pt-5">

              <div className="flex flex-wrap gap-1.5">

                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/40 px-3 py-1.5 text-[10px] font-bold text-[#7c2d12] transition-colors duration-300 group-hover:border-white/80 group-hover:bg-white/70"
                  >

                    <span className="h-1 w-1 rounded-full bg-orange-700" />

                    {tag}

                  </span>
                ))}

              </div>

            </div>

          </div>

          {/* ============================================ */}
          {/* HOVER LIGHT EFFECT                           */}
          {/* ============================================ */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-br from-white/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* MOVING SHINE EFFECT */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 z-30 w-1/4 skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-[left] duration-1000 ease-out motion-safe:group-hover:left-[140%] motion-reduce:hidden"
          />

          {/* TOP EDGE HIGHLIGHT */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-white/40 transition-colors duration-500 group-hover:bg-white/80"
          />

        </article>
      );
    })}

  </div>

  {/* ==================================================== */}
  {/* BOTTOM STATEMENT                                     */}
  {/* ==================================================== */}

  <div className="relative mx-auto mt-10 max-w-4xl px-6 text-center sm:mt-12">

    <div className="flex items-center justify-center gap-4">

      <span className="h-px w-8 shrink-0 bg-gradient-to-r from-transparent to-orange-400 sm:w-20" />

      <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-orange-600">
        Always Evolving
      </span>

      <span className="h-px w-8 shrink-0 bg-gradient-to-l from-transparent to-orange-400 sm:w-20" />

    </div>

    <p className="mt-3 text-lg font-extrabold leading-relaxed tracking-tight text-slate-800 sm:text-xl lg:text-2xl">

      Different chapters.{" "}

      <span className={gradientText}>
        One continuing journey.
      </span>

    </p>

  </div>

  {/* ==================================================== */}
  {/* EVOLUTION STYLES                                     */}
  {/* ==================================================== */}

  <style>{`

    /* FULL WIDTH CONTAINER */

    #our-evolution .em-evolution-grid {
      width: 100%;
      max-width: none;
      margin-left: 0;
      margin-right: 0;
    }

    /* DEFAULT CARD */

    #our-evolution .em-evolution-card {
      grid-template-rows: auto 1fr;
      min-width: 0;
      transition: filter 500ms ease;
    }

    /* ================================================== */
    /* DESKTOP — RIGHT FACING ARROW CARDS                 */
    /* ================================================== */

    @media (min-width: 1024px) {

      #our-evolution .em-evolution-grid {

        --em-evolution-arrow: clamp(28px, 3.4vw, 65px);
        --em-evolution-padding: clamp(20px, 2.2vw, 42px);

        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-template-rows: auto auto;

        column-gap: 22px;
        row-gap: 0;

        align-items: stretch;
      }

      #our-evolution .em-evolution-card {

        grid-row: 1 / span 2;
        grid-template-rows: subgrid;

        row-gap: 0;
        border-radius: 0;
      }

      /* FIRST CARD — FLAT LEFT, ARROW RIGHT */

      #our-evolution
      .em-evolution-card[data-position="first"] {

        margin-right: calc(
          -1 * var(--em-evolution-arrow)
        );

        clip-path: polygon(
          0 0,
          calc(100% - var(--em-evolution-arrow)) 0,
          100% 50%,
          calc(100% - var(--em-evolution-arrow)) 100%,
          0 100%
        );
      }

      /* MIDDLE CARD — CHEVRON SHAPE */

      #our-evolution
      .em-evolution-card[data-position="middle"] {

        margin-right: calc(
          -1 * var(--em-evolution-arrow)
        );

        clip-path: polygon(
          0 0,
          calc(100% - var(--em-evolution-arrow)) 0,
          100% 50%,
          calc(100% - var(--em-evolution-arrow)) 100%,
          0 100%,
          var(--em-evolution-arrow) 50%
        );
      }

      /* LAST CARD — FLAT RIGHT */

      #our-evolution
      .em-evolution-card[data-position="last"] {

        clip-path: polygon(
          0 0,
          100% 0,
          100% 100%,
          0 100%,
          var(--em-evolution-arrow) 50%
        );
      }

      /* FIRST CARD CONTENT SPACING */

      #our-evolution
      .em-evolution-card[data-position="first"]
      .em-evolution-panel {

        padding-left: var(--em-evolution-padding);

        padding-right: calc(
          var(--em-evolution-arrow) +
          var(--em-evolution-padding)
        );
      }

      /* MIDDLE CARD CONTENT SPACING */

      #our-evolution
      .em-evolution-card[data-position="middle"]
      .em-evolution-panel {

        padding-left: calc(
          var(--em-evolution-arrow) +
          var(--em-evolution-padding)
        );

        padding-right: calc(
          var(--em-evolution-arrow) +
          var(--em-evolution-padding)
        );
      }

      /* LAST CARD CONTENT SPACING */

      #our-evolution
      .em-evolution-card[data-position="last"]
      .em-evolution-panel {

        padding-left: calc(
          var(--em-evolution-arrow) +
          var(--em-evolution-padding)
        );

        padding-right: var(--em-evolution-padding);
      }

      /* BACKGROUND NUMBER POSITION */

      #our-evolution
      .em-evolution-card:not([data-position="last"])
      .em-evolution-number {

        right: calc(
          var(--em-evolution-arrow) + 10px
        );
      }

    }

    /* ================================================== */
    /* HOVER EFFECT                                       */
    /* ================================================== */

    @media (hover: hover) and (pointer: fine) {

      #our-evolution .em-evolution-card:hover {
        filter: brightness(1.055) saturate(1.04);
      }

    }

    /* ================================================== */
    /* MOBILE AND TABLET — DOWNWARD ARROW CARDS           */
    /* ================================================== */

    @media (max-width: 1023px) {

      #our-evolution .em-evolution-grid {

        --em-evolution-mobile-arrow: clamp(30px, 7vw, 55px);

        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: none;

        gap: 18px;

        width: 100%;
        max-width: none;
      }

      /* DEFAULT MOBILE CARD */

      #our-evolution .em-evolution-card {

        grid-row: auto;
        grid-template-rows: auto 1fr;

        margin: 0;
        border-radius: 0;
      }

      /* FIRST CARD — FLAT TOP, DOWNWARD ARROW */

      #our-evolution
      .em-evolution-card[data-position="first"] {

        margin-bottom: calc(
          -1 * var(--em-evolution-mobile-arrow)
        );

        clip-path: polygon(
          0 0,
          100% 0,
          100% calc(100% - var(--em-evolution-mobile-arrow)),
          50% 100%,
          0 calc(100% - var(--em-evolution-mobile-arrow))
        );
      }

      /* MIDDLE CARD — DOWNWARD CHEVRON */

      #our-evolution
      .em-evolution-card[data-position="middle"] {

        margin-bottom: calc(
          -1 * var(--em-evolution-mobile-arrow)
        );

        clip-path: polygon(
          0 0,
          50% var(--em-evolution-mobile-arrow),
          100% 0,
          100% calc(100% - var(--em-evolution-mobile-arrow)),
          50% 100%,
          0 calc(100% - var(--em-evolution-mobile-arrow))
        );
      }

      /* LAST CARD — CHEVRON TOP, FLAT BOTTOM */

      #our-evolution
      .em-evolution-card[data-position="last"] {

        clip-path: polygon(
          0 0,
          50% var(--em-evolution-mobile-arrow),
          100% 0,
          100% 100%,
          0 100%
        );
      }

      /* MOBILE CONTENT SPACING */

      #our-evolution .em-evolution-panel {

        padding-left: clamp(24px, 6vw, 48px);
        padding-right: clamp(24px, 6vw, 48px);
      }

      /* SPACE BELOW THE TOP ARROW CUT */

      #our-evolution
      .em-evolution-card:not([data-position="first"])
      .em-evolution-panel {

        padding-top: calc(
          var(--em-evolution-mobile-arrow) + 20px
        );
      }

      /* TRANSPARENT WHITE CONTENT AREA */

      #our-evolution
      .em-evolution-card
      .em-evolution-panel + .em-evolution-panel {

        padding-top: 20px;
        padding-bottom: 24px;
      }

      /* SPACE ABOVE THE BOTTOM ARROW POINT */

      #our-evolution
      .em-evolution-card:not([data-position="last"])
      .em-evolution-panel + .em-evolution-panel {

        padding-bottom: calc(
          var(--em-evolution-mobile-arrow) + 24px
        );
      }

      /* BACKGROUND NUMBER POSITION */

      #our-evolution
      .em-evolution-card:not([data-position="first"])
      .em-evolution-number {

        top: var(--em-evolution-mobile-arrow);
      }

    }

    /* ================================================== */
    /* REDUCED MOTION                                     */
    /* ================================================== */

    @media (prefers-reduced-motion: reduce) {

      #our-evolution *,
      #our-evolution *::before,
      #our-evolution *::after {

        animation: none !important;
        transition: none !important;
      }

    }

  `}</style>

</section>


{/* ====================================================== */}
{/* 07 — STORY STATEMENT                                   */}
{/* ====================================================== */}

<section
  id="story-statement"
  className={`group relative isolate scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#160703] via-[#321005] to-[#521b08] text-white ${sectionSpacing}`}
>

  {/* ==================================================== */}
  {/* ANIMATED BACKGROUND DESIGN                           */}
  {/* ==================================================== */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden"
  >

    {/* ANIMATED ORANGE GLOW — TOP RIGHT */}

    <div className="em-statement-glow-one absolute -right-32 -top-48 h-[480px] w-[480px] rounded-full bg-orange-600/25 blur-[130px] sm:h-[600px] sm:w-[600px]" />

    {/* ANIMATED AMBER GLOW — BOTTOM LEFT */}

    <div className="em-statement-glow-two absolute -bottom-56 left-[5%] h-[420px] w-[420px] rounded-full bg-amber-600/15 blur-[120px] sm:h-[520px] sm:w-[520px]" />

    {/* DOTTED BACKGROUND PATTERN */}

    <div className="absolute inset-0 opacity-[0.09] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:12px_12px]" />

    {/* SUBTLE DARK GRADIENT OVERLAY */}

    <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />

    {/* MOVING DIAGONAL LIGHT SWEEP */}

    <div className="em-statement-light-sweep absolute -inset-y-1/2 -left-1/2 w-[30%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-orange-200/[0.055] to-transparent" />

    {/* ================================================== */}
    {/* LARGE BACKGROUND QUOTATION MARK                   */}
    {/* ================================================== */}

    <span className="absolute -bottom-44 -right-10 select-none font-serif text-[500px] font-bold leading-none text-white/[0.055] transition-all duration-1000 group-hover:text-white/[0.085] motion-safe:group-hover:-translate-x-4 motion-reduce:transition-none sm:text-[650px] lg:-bottom-64 lg:-right-8 lg:text-[850px]">

      &rdquo;

    </span>

    {/* TOP EDGE ACCENT */}

    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/60 to-transparent" />

    {/* BOTTOM EDGE ACCENT */}

    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange-400/60 to-transparent" />

  </div>

  {/* ==================================================== */}
  {/* MAIN CONTENT                                         */}
  {/* ==================================================== */}

  <div className={sectionContainer}>

    <div className="grid items-center gap-8 lg:grid-cols-[0.32fr_1fr] lg:gap-14 xl:gap-20">

      {/* ================================================== */}
      {/* LEFT SIDE — QUOTATION ICON                         */}
      {/* ================================================== */}

      <div className="relative flex items-center gap-5 lg:flex-col lg:items-start lg:gap-6">

        {/* QUOTE ICON */}

        <div className="relative shrink-0">

          <Quote
            size={76}
            strokeWidth={1.25}
            className="text-orange-200 transition-all duration-700 ease-out group-hover:text-amber-200 group-hover:drop-shadow-[0_0_18px_rgba(251,146,60,0.35)] motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 motion-reduce:transition-none lg:h-24 lg:w-24"
          />

        </div>

        <div>

          {/* DECORATIVE LINE */}

          <div className="mb-4 flex items-center gap-1.5">

            <span className="h-[3px] w-9 rounded-full bg-orange-300 transition-all duration-700 group-hover:w-14 motion-reduce:transition-none" />

            <span className="h-[3px] w-2 rounded-full bg-orange-300/70" />

          </div>

          {/* SECTION LABEL */}

          <p className="max-w-[200px] text-[11px] font-extrabold uppercase leading-[1.9] tracking-[0.22em] text-orange-100 sm:text-xs">

            What Our Journey Taught Us

          </p>

        </div>

      </div>

      {/* ================================================== */}
      {/* RIGHT SIDE — MAIN STATEMENT                        */}
      {/* ================================================== */}

      <div className="relative border-t border-white/20 pt-8 lg:border-l lg:border-t-0 lg:py-3 lg:pl-12 xl:pl-16">

        {/* MAIN QUOTATION */}

        <blockquote className="relative">

          <p className="text-[30px] font-extrabold leading-[1.25] tracking-[-0.045em] text-white sm:text-[38px] lg:text-[44px] xl:text-[52px]">

            We didn&apos;t start with a Company.

            {/* SECOND LINE */}

            <span className="mt-3 block pb-4">

              <span className="bg-gradient-to-r from-[#ffedd5] via-[#fed7aa] to-[#fdba74] bg-clip-text text-transparent">

                We started with an

              </span>

              {" "}

              {/* HIGHLIGHTED OPPORTUNITY WORD */}

              <span className="relative inline-block">

                <span className="bg-gradient-to-r from-[#fdba74] to-[#fde68a] bg-clip-text text-transparent">

                  Opportunity.

                </span>

                {/* ANIMATED CURVED UNDERLINE */}

                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 16"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible text-orange-400 sm:h-4"
                >

                  <path
                    d="M4 11 Q145 -2 296 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    pathLength="1"
                    strokeDasharray="1"
                    className="em-statement-underline"
                  />

                </svg>

              </span>

            </span>

          </p>

        </blockquote>

        {/* ================================================== */}
        {/* DESCRIPTION                                        */}
        {/* ================================================== */}

        <p className="mt-5 max-w-3xl text-sm font-medium leading-[1.9] text-orange-50/85 sm:text-base lg:text-[17px]">

          What followed was a journey of creativity,
          challenges, determination, and the willingness
          to keep moving forward.

        </p>

        {/* ================================================== */}
        {/* ANIMATED BOTTOM ACCENT                             */}
        {/* ================================================== */}

        <div className="mt-8 flex items-center gap-1.5">

          <span className="h-[3px] w-16 rounded-full bg-gradient-to-r from-orange-400 to-amber-200 transition-all duration-700 ease-out group-hover:w-28 motion-reduce:transition-none" />

          <span className="h-[3px] w-4 rounded-full bg-orange-300/80" />

          <span className="h-[3px] w-1.5 rounded-full bg-amber-200/70" />

        </div>

      </div>

    </div>

  </div>

  {/* ==================================================== */}
  {/* STORY STATEMENT ANIMATIONS                           */}
  {/* ==================================================== */}

  <style>{`

    /* ================================================== */
    /* FLOATING ORANGE GLOW                               */
    /* ================================================== */

    #story-statement .em-statement-glow-one {

      animation: em-statement-glow-one 12s ease-in-out infinite alternate;

      will-change: transform, opacity;

    }

    @keyframes em-statement-glow-one {

      0% {
        transform: translate3d(0, 0, 0) scale(1);
        opacity: 0.65;
      }

      50% {
        transform: translate3d(-100px, 65px, 0) scale(1.15);
        opacity: 1;
      }

      100% {
        transform: translate3d(-180px, 15px, 0) scale(0.95);
        opacity: 0.8;
      }

    }

    /* ================================================== */
    /* FLOATING AMBER GLOW                                */
    /* ================================================== */

    #story-statement .em-statement-glow-two {

      animation: em-statement-glow-two 16s ease-in-out infinite alternate;

      will-change: transform, opacity;

    }

    @keyframes em-statement-glow-two {

      0% {
        transform: translate3d(0, 0, 0) scale(1);
        opacity: 0.6;
      }

      50% {
        transform: translate3d(100px, -55px, 0) scale(1.1);
        opacity: 0.9;
      }

      100% {
        transform: translate3d(200px, -15px, 0) scale(1.2);
        opacity: 0.7;
      }

    }

    /* ================================================== */
    /* DIAGONAL LIGHT SWEEP                               */
    /* ================================================== */

    #story-statement .em-statement-light-sweep {

      animation: em-statement-light-sweep 10s ease-in-out infinite;

      will-change: transform, opacity;

    }

    @keyframes em-statement-light-sweep {

      0% {
        transform: translateX(0) skewX(-25deg);
        opacity: 0;
      }

      12% {
        opacity: 1;
      }

      48% {
        transform: translateX(600%) skewX(-25deg);
        opacity: 1;
      }

      55%,
      100% {
        transform: translateX(600%) skewX(-25deg);
        opacity: 0;
      }

    }

    /* ================================================== */
    /* OPPORTUNITY UNDERLINE                              */
    /* ================================================== */

    #story-statement .em-statement-underline {

      stroke-dashoffset: 0;
      opacity: 0.95;

      animation: em-statement-underline-draw
        1.5s cubic-bezier(0.22, 1, 0.36, 1) 0.4s both;

    }

    @keyframes em-statement-underline-draw {

      0% {
        stroke-dashoffset: 1;
        opacity: 0.3;
      }

      100% {
        stroke-dashoffset: 0;
        opacity: 1;
      }

    }

    /* DRAW UNDERLINE WHEN ENTERING THE VIEWPORT */

    @supports (animation-timeline: view()) {

      #story-statement .em-statement-underline {

        animation: em-statement-underline-draw
          1s linear both;

        animation-timeline: view();

        animation-range: entry 0% entry 100%;

      }

    }

    /* REDRAW UNDERLINE ON HOVER */

    @media (hover: hover) and (pointer: fine) {

      #story-statement:hover .em-statement-underline {

        animation: em-statement-underline-hover
          1.3s cubic-bezier(0.22, 1, 0.36, 1) both;

        animation-timeline: auto;

      }

    }

    @keyframes em-statement-underline-hover {

      0% {
        stroke-dashoffset: 1;
        opacity: 0.4;
      }

      100% {
        stroke-dashoffset: 0;
        opacity: 1;
      }

    }

    /* ================================================== */
    /* REDUCED MOTION SUPPORT                             */
    /* ================================================== */

    @media (prefers-reduced-motion: reduce) {

      #story-statement *,
      #story-statement *::before,
      #story-statement *::after {

        animation: none !important;
        transition: none !important;

      }

      #story-statement .em-statement-underline {

        stroke-dashoffset: 0;
        opacity: 1;

      }

      #story-statement .em-statement-light-sweep {

        display: none;

      }

    }

  `}</style>

</section>


{/* ====================================================== */}
{/* 08 — EASYMASTER TODAY                                  */}
{/* ====================================================== */}


<section
  id="easymaster-today"
  className="relative isolate scroll-mt-24 overflow-hidden bg-white px-6 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
>

  {/* ANGLED SECTION BACKGROUND */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] bg-gradient-to-br from-orange-50/30 via-orange-50 to-orange-100/60 [clip-path:polygon(38%_0,100%_0,100%_100%,0_100%)] lg:block"
  />

  <div className={sectionContainer}>

    {/* ================================================== */}
    {/* MAIN TWO COLUMN LAYOUT                             */}
    {/* ================================================== */}

    <div className="grid items-center gap-9 lg:grid-cols-[1fr_0.95fr] lg:gap-12 xl:gap-20">

      {/* ================================================== */}
      {/* LEFT SIDE — EASYMASTER TODAY                       */}
      {/* ================================================== */}

      <div>

        <SectionLabel>The Present — 2026</SectionLabel>

        <h2 className={sectionHeading}>

          EasyMaster

          <span className={`block pb-1 ${gradientText}`}>
            Today.
          </span>

        </h2>

        {/* HEADING ACCENT */}

        <div className="mt-3 flex items-center gap-1.5">

          <span className="h-[3px] w-12 rounded-full bg-orange-600" />

          <span className="h-[3px] w-3 rounded-full bg-orange-400" />

          <span className="h-[3px] w-1.5 rounded-full bg-amber-400" />

        </div>

        {/* INTRODUCTION */}

        <p className="mt-5 text-base font-semibold leading-[1.75] tracking-[-0.015em] text-slate-800 sm:text-lg">

          Today, EasyMaster IT Solutions represents the
          evolution of a creative journey that began
          with graphic design in 2022.

        </p>

        <p className="mt-3 text-sm leading-[1.8] text-slate-600 sm:text-base">

          Becoming a Private Limited company in 2026
          marked a new chapter in our story, bringing
          together our creative background, experience
          in web development, and ambition to grow
          within the technology industry.

        </p>

        <p className="mt-3 text-sm leading-[1.8] text-slate-600 sm:text-base">

          Although our identity has evolved, the
          determination that shaped our early journey
          remains an important part of who we are today.

        </p>

        {/* ================================================== */}
        {/* FOUNDATION BUTTON                                  */}
        {/* ================================================== */}

        <Link
          href="/company/mission-vision"
          className="group/cta relative mt-6 inline-flex max-w-full items-center gap-4 overflow-hidden rounded-full bg-slate-950 py-1.5 pl-5 pr-1.5 text-sm font-bold text-white transition-all duration-500 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600 motion-safe:hover:-translate-y-1"
        >

          {/* BUTTON SHINE */}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-[left] duration-700 motion-safe:group-hover/cta:left-[140%]"
          />

          <span className="relative z-10">
            Discover Our Foundation
          </span>

          {/* BUTTON ARROW */}

          <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition-all duration-500 group-hover/cta:bg-white group-hover/cta:text-orange-600">

            <ArrowRight
              size={17}
              strokeWidth={2}
              className="transition-transform duration-500 motion-safe:group-hover/cta:-rotate-45"
            />

          </span>

        </Link>

      </div>

      {/* ================================================== */}
      {/* RIGHT SIDE — ANIMATED CORPORATE MILESTONE           */}
      {/* ================================================== */}

      <div className="em-today-color-card group/milestone relative isolate mx-auto w-full min-w-0 max-w-[550px] overflow-hidden rounded-lg px-5 py-6 text-white shadow-[0_20px_50px_-25px_rgba(234,88,12,0.5)] transition-shadow duration-700 hover:shadow-[0_25px_65px_-20px_rgba(234,88,12,0.5)] sm:px-7 sm:py-8 lg:max-w-none">

        {/* ================================================== */}
        {/* ANIMATED BACKGROUND DESIGN                         */}
        {/* ================================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >

          {/* DARK OVERLAY */}

          <div className="absolute inset-0 bg-gradient-to-r from-[#431407]/45 via-[#7c2d12]/30 to-[#7c2d12]/35" />

          {/* DOTTED PATTERN */}

          <div className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:10px_10px] transition-opacity duration-700 group-hover/milestone:opacity-[0.22]" />

          {/* DIAGONAL SHAPES */}

          <div className="absolute -right-20 -top-40 h-[650px] w-36 rotate-[35deg] bg-white/[0.07] transition-transform duration-1000 motion-safe:group-hover/milestone:translate-x-6" />

          <div className="absolute right-24 -top-40 h-[650px] w-5 rotate-[35deg] bg-white/[0.08] transition-transform duration-1000 motion-safe:group-hover/milestone:translate-x-3" />

          {/* DECORATIVE RINGS */}

          <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full border-[25px] border-white/[0.07] transition-transform duration-1000 motion-safe:group-hover/milestone:scale-125" />

          <div className="absolute -bottom-52 -right-52 h-[420px] w-[420px] rounded-full border-[20px] border-white/[0.05]" />

          {/* MOVING LIGHT EFFECT */}

          <div className="em-today-light absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/[0.13] to-transparent" />

          {/* TOP EDGE HIGHLIGHT */}

          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />

        </div>

        {/* ================================================== */}
        {/* ANIMATED CORNER BORDERS                            */}
        {/* ================================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-2 h-8 w-8 border-l-2 border-t-2 border-white/70 transition-all duration-700 group-hover/milestone:h-14 group-hover/milestone:w-14"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 h-8 w-8 border-b-2 border-r-2 border-white/70 transition-all duration-700 group-hover/milestone:h-14 group-hover/milestone:w-14"
        />

        {/* ================================================== */}
        {/* TOP LABEL                                          */}
        {/* ================================================== */}

        <div className="relative z-10 flex items-center justify-between gap-3">

          <div>

            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-100">

              A New Chapter

            </p>

            <p className="mt-1 text-xs font-medium text-white/90 sm:text-sm">

              From an idea to a company.

            </p>

          </div>

          {/* COMPANY ICON */}

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/40 bg-white/15 text-white backdrop-blur-sm transition-all duration-500 group-hover/milestone:border-white/70 group-hover/milestone:bg-white group-hover/milestone:text-orange-600 motion-safe:group-hover/milestone:-rotate-6 motion-safe:group-hover/milestone:scale-110">

            <Building2
              size={23}
              strokeWidth={1.6}
            />

          </div>

        </div>

        {/* ================================================== */}
        {/* LARGE 2026 TYPOGRAPHY                               */}
        {/* ================================================== */}

        <div className="em-today-year relative z-10 mt-4 flex items-center justify-center whitespace-nowrap py-1 font-extrabold leading-none tracking-[-0.085em]">

          {/* OUTLINED 20 */}

          <span
            className="text-transparent transition-all duration-700 group-hover/milestone:text-white/15"
            style={{
              WebkitTextStroke: "1.5px #ffedd5",
            }}
          >

            20

          </span>

          {/* GRADIENT 26 */}

          <span className="relative bg-gradient-to-br from-white via-[#ffedd5] to-[#fde68a] bg-clip-text pr-2 text-transparent transition-transform duration-700 motion-safe:group-hover/milestone:-translate-y-1.5">

            26

          </span>

        </div>

        {/* ANIMATED YEAR DIVIDER */}

        <div className="relative z-10 mt-3 h-[2px] w-full overflow-hidden rounded-full bg-white/25">

          <span className="absolute inset-y-0 left-0 w-[35%] rounded-full bg-gradient-to-r from-white to-amber-200 transition-all duration-1000 ease-out group-hover/milestone:w-full" />

        </div>

        {/* ================================================== */}
        {/* CURRENT COMPANY IDENTITY                           */}
        {/* ================================================== */}

        <div className="relative z-10 mt-5">

          <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-100">

            Our Current Identity

          </p>

          {/* SINGLE LINE COMPANY NAME */}

          <h3 className="em-today-company-name mt-3 whitespace-nowrap font-extrabold leading-[1.2] tracking-[-0.045em] text-white">

            Easy Master{" "}

            <span className="bg-gradient-to-r from-[#ffedd5] via-[#fde68a] to-white bg-clip-text text-transparent">

              IT Solutions

            </span>

          </h3>

          {/* COMPANY TYPE */}

          <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-3.5 py-1.5 text-[10px] font-bold text-white backdrop-blur-sm transition-all duration-500 group-hover/milestone:border-white/70 group-hover/milestone:bg-white/25">

            <Building2
              size={13}
              strokeWidth={1.8}
            />

            Private Limited Company

          </span>

        </div>

      </div>

    </div>

    {/* ==================================================== */}
    {/* WHO WE ARE TODAY — INFINITE HORIZONTAL SLIDING CARDS  */}
    {/* ==================================================== */}

    <div className="relative mt-9 sm:mt-10 lg:mt-12">

      {/* SLIDING CONTROL */}

      <input
        type="checkbox"
        id="em-today-pause"
        aria-label="Pause motion"
        aria-controls="em-today-marquee-track"
        className="peer sr-only"
      />

      {/* ================================================== */}
      {/* SLIDER HEADING                                     */}
      {/* ================================================== */}

      <div className="flex flex-wrap items-center gap-3">

        <span className="h-[2px] w-7 shrink-0 bg-orange-500" />

        <p className="shrink-0 text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600">

          Who We Are Today

        </p>

        <span className="h-px min-w-0 flex-1 bg-gradient-to-r from-orange-300 to-orange-100" />

        {/* PAUSE / RESUME CONTROL */}

        <label
          htmlFor="em-today-pause"
          className="em-today-pause-label inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-1.5 text-[10px] font-bold text-orange-700 transition-colors hover:bg-orange-50"
        >

          {/* PAUSE ICON */}

          <span
            aria-hidden="true"
            className="em-today-pause-icon flex items-center gap-[3px]"
          >

            <span className="h-2.5 w-[2px] rounded-full bg-orange-600" />

            <span className="h-2.5 w-[2px] rounded-full bg-orange-600" />

          </span>

          {/* PLAY ICON */}

          <span
            aria-hidden="true"
            className="em-today-play-icon hidden h-0 w-0 border-y-[5px] border-l-[7px] border-y-transparent border-l-orange-600"
          />

          <span className="em-today-pause-text">
            Pause motion
          </span>

          <span className="em-today-resume-text hidden">
            Resume motion
          </span>

        </label>

      </div>

      {/* ================================================== */}
      {/* INFINITE SLIDER VIEWPORT                           */}
      {/*                                                    */}
      {/* WHITE FADE DIVS REMOVED                             */}
      {/* TRANSPARENT CSS MASK USED INSTEAD                  */}
      {/* ================================================== */}

      <div className="em-today-marquee relative mt-2 min-w-0 overflow-hidden py-3">

        {/* ================================================== */}
        {/* CONTINUOUS MOVING TRACK                            */}
        {/* ================================================== */}

        <div
          id="em-today-marquee-track"
          className="em-today-track flex w-max items-stretch"
        >

          {/* TWO IDENTICAL GROUPS FOR SEAMLESS LOOP */}

          {[0, 1].map((groupIndex) => (

            <div
              key={groupIndex}
              aria-hidden={groupIndex === 1 ? true : undefined}
              className={`em-today-card-group flex shrink-0 items-stretch gap-4 pr-4 ${
                groupIndex === 1 ? "em-today-duplicate" : ""
              }`}
            >

              {/* ================================================== */}
              {/* FIVE CARDS — REFERENCE IMAGE COLOR PALETTE          */}
              {/* ================================================== */}

              {[
                {
                  number: "01",
                  icon: Palette,
                  label: "Our Foundation",
                  title: "Creative Roots",
                  description:
                    "Where our journey began, with creativity and a passion for design.",
                  color:
                    "from-[#9c3b17] via-[#b64d22] to-[#96340b]",
                },
                {
                  number: "02",
                  icon: Code2,
                  label: "Our Evolution",
                  title: "Technology & Development",
                  description:
                    "Expanding our creative journey into the world of technology.",
                  color:
                    "from-[#da5413] via-[#e55a14] to-[#ba4b0b]",
                },
                {
                  number: "03",
                  icon: ArrowRight,
                  label: "Our Strength",
                  title: "Determination",
                  description:
                    "Moving forward through challenges, changes, and new beginnings.",
                  color:
                    "from-[#f26d19] via-[#f77f2d] to-[#c2601b]",
                },
                {
                  number: "04",
                  icon: Building2,
                  label: "Our Identity",
                  title: "A New Chapter",
                  description:
                    "From a creative beginning to a Private Limited company.",
                  color:
                    "from-[#fa8935] via-[#f79547] to-[#c27429]",
                },
                {
                  number: "05",
                  icon: Rocket,
                  label: "Our Future",
                  title: "A Growing Vision",
                  description:
                    "Looking ahead with ambition, purpose, and a willingness to evolve.",
                  color:
                    "from-[#ea9210] via-[#f1a122] to-[#c1810e]",
                },
              ].map((item) => {

                const Icon = item.icon;

                return (

                  <article
                    key={item.number}
                    className={`em-today-slider-card group/identity relative isolate flex shrink-0 items-center gap-4 overflow-hidden rounded-[1rem] bg-gradient-to-br ${item.color} p-4 text-white shadow-[0_10px_25px_-15px_rgba(194,65,12,0.4)] transition-all duration-500 ease-out hover:shadow-[0_18px_35px_-12px_rgba(194,65,12,0.45)] motion-safe:hover:-translate-y-1 sm:gap-5 sm:px-5 sm:py-4`}
                  >

                    {/* ====================================== */}
                    {/* CARD BACKGROUND DESIGN                 */}
                    {/* ====================================== */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                    >

                      {/* DARK OVERLAY */}

                      <div className="absolute inset-0 bg-gradient-to-br from-black/[0.25] via-black/[0.15] to-black/[0.20]" />

                      {/* DOTTED PATTERN */}

                      <div className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:9px_9px] transition-opacity duration-500 group-hover/identity:opacity-[0.22]" />

                      {/* LARGE BACKGROUND NUMBER */}

                      <span className="absolute -bottom-5 -right-1 select-none text-[110px] font-extrabold leading-none tracking-[-0.09em] text-white/10 transition-all duration-700 group-hover/identity:text-white/20 motion-safe:group-hover/identity:-translate-x-2 motion-safe:group-hover/identity:scale-110">

                        {item.number}

                      </span>

                      {/* DECORATIVE RINGS */}

                      <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full border-[18px] border-white/[0.08] transition-transform duration-700 motion-safe:group-hover/identity:scale-125" />

                      <div className="absolute -bottom-28 -right-28 h-56 w-56 rounded-full border-[12px] border-white/[0.06]" />

                      {/* DIAGONAL SHAPE */}

                      <div className="absolute -right-8 -top-20 h-64 w-12 rotate-[35deg] bg-white/[0.06] transition-transform duration-700 motion-safe:group-hover/identity:translate-x-5" />

                      {/* HOVER LIGHT OVERLAY */}

                      <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/identity:opacity-100" />

                      {/* HOVER SHINE */}

                      <div className="absolute inset-y-0 -left-1/2 z-20 w-1/3 skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-[left] duration-1000 ease-out motion-safe:group-hover/identity:left-[140%]" />

                    </div>

                    {/* ====================================== */}
                    {/* LEFT SIDE — ICON                       */}
                    {/* ====================================== */}

                    <div className="relative z-10 flex shrink-0 flex-col items-center gap-2">

                      {/* ICON BOX */}

                      <div className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-white/40 bg-white/15 text-white backdrop-blur-sm transition-all duration-500 group-hover/identity:border-white/70 group-hover/identity:bg-white group-hover/identity:text-orange-600 group-hover/identity:shadow-lg motion-safe:group-hover/identity:-rotate-6 motion-safe:group-hover/identity:scale-110 sm:h-14 sm:w-14">

                        <Icon
                          size={25}
                          strokeWidth={1.7}
                          className="transition-transform duration-500 motion-safe:group-hover/identity:scale-110"
                        />

                      </div>

                      {/* SMALL CHAPTER NUMBER */}

                      <span className="text-[10px] font-extrabold tracking-[0.18em] text-white/80">

                        {item.number}

                      </span>

                    </div>

                    {/* ====================================== */}
                    {/* RIGHT SIDE — COMPACT TEXT CONTENT      */}
                    {/* ====================================== */}

                    <div className="relative z-10 min-w-0 flex-1 border-l border-white/25 pl-4 sm:pl-5">

                      {/* LABEL */}

                      <p className="text-[9px] font-extrabold uppercase tracking-[0.17em] text-orange-50">

                        {item.label}

                      </p>

                      {/* TITLE */}

                      <h3 className="mt-1 text-[16px] font-extrabold leading-[1.25] tracking-[-0.035em] text-white transition-transform duration-500 motion-safe:group-hover/identity:translate-x-1 sm:text-[18px]">

                        {item.title}

                      </h3>

                      {/* DESCRIPTION */}

                      <p className="mt-1.5 text-[11px] font-medium leading-[1.65] text-white sm:text-xs">

                        {item.description}

                      </p>

                      {/* SMALL ANIMATED ACCENT */}

                      <div className="mt-2.5 flex items-center gap-1">

                        <span className="h-[2px] w-7 rounded-full bg-white transition-all duration-700 group-hover/identity:w-14" />

                        <span className="h-[2px] w-2 rounded-full bg-white/65" />

                        <span className="h-[2px] w-1 rounded-full bg-white/35" />

                      </div>

                    </div>

                    {/* ====================================== */}
                    {/* TOP EDGE HIGHLIGHT                     */}
                    {/* ====================================== */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    />

                    {/* ANIMATED BOTTOM BORDER */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-white/30 via-white to-amber-200 transition-transform duration-700 group-hover/identity:scale-x-100"
                    />

                  </article>

                );

              })}

            </div>

          ))}

        </div>

      </div>

    </div>

  </div>

  {/* ====================================================== */}
  {/* SECTION ANIMATIONS AND RESPONSIVE STYLES               */}
  {/* ====================================================== */}

  <style>{`

    /* ================================================== */
    /* CORPORATE CARD — COLOR CHANGING BACKGROUND          */
    /* ================================================== */

    #easymaster-today .em-today-color-card {

      container-type: inline-size;

      background: linear-gradient(
        125deg,
        #9a3412,
        #c2410c,
        #ea580c,
        #f59e0b,
        #ea580c,
        #9a3412
      );

      background-size: 400% 400%;

      animation: em-today-color-change 12s ease-in-out infinite;

    }

    @keyframes em-today-color-change {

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

    /* ================================================== */
    /* RESPONSIVE YEAR TYPOGRAPHY                         */
    /* ================================================== */

    #easymaster-today .em-today-year {

      font-size: clamp(4rem, 10vw, 8rem);

      font-size: clamp(3rem, 28cqw, 8rem);

    }

    /* ================================================== */
    /* SINGLE LINE COMPANY NAME                           */
    /* ================================================== */

    #easymaster-today .em-today-company-name {

      font-size: clamp(14px, 2.2vw, 28px);

      font-size: clamp(12px, 7.4cqw, 36px);

    }

    /* ================================================== */
    /* MOVING LIGHT EFFECT                                */
    /* ================================================== */

    #easymaster-today .em-today-light {

      animation: em-today-light-sweep 9s ease-in-out infinite;

    }

    @keyframes em-today-light-sweep {

      0% {
        transform: translateX(0) skewX(-25deg);
        opacity: 0;
      }

      10% {
        opacity: 1;
      }

      45% {
        transform: translateX(600%) skewX(-25deg);
        opacity: 1;
      }

      55%,
      100% {
        transform: translateX(600%) skewX(-25deg);
        opacity: 0;
      }

    }

    /* ================================================== */
    /* INFINITE SLIDER VIEWPORT                           */
    /* TRANSPARENT EDGE FADE — WHITE BACKGROUND FIX       */
    /* ================================================== */

    #easymaster-today .em-today-marquee {

      width: 100%;

      max-width: 100%;

      overflow: hidden;

      -webkit-mask-image: linear-gradient(
        to right,
        transparent 0%,
        #000 3%,
        #000 97%,
        transparent 100%
      );

      mask-image: linear-gradient(
        to right,
        transparent 0%,
        #000 3%,
        #000 97%,
        transparent 100%
      );

      -webkit-mask-repeat: no-repeat;

      mask-repeat: no-repeat;

      -webkit-mask-size: 100% 100%;

      mask-size: 100% 100%;

    }

    /* ================================================== */
    /* CONTINUOUS SLIDING TRACK                           */
    /* ================================================== */

    #easymaster-today .em-today-track {

      display: flex;

      width: max-content;

      gap: 0;

      animation: em-today-slide-left 40s linear infinite;

      will-change: transform;

    }

    #easymaster-today .em-today-card-group {

      flex-shrink: 0;

    }

    /* ================================================== */
    /* COMPACT HORIZONTAL CARD SIZE                       */
    /* ================================================== */

    #easymaster-today .em-today-slider-card {

      width: clamp(320px, 34vw, 420px);

      min-width: 0;

      min-height: 120px;

      height: auto;

      flex-shrink: 0;

    }

    /* ================================================== */
    /* SEAMLESS RIGHT TO LEFT ANIMATION                   */
    /* ================================================== */

    @keyframes em-today-slide-left {

      from {
        transform: translate3d(0, 0, 0);
      }

      to {
        transform: translate3d(-50%, 0, 0);
      }

    }

    /* ================================================== */
    /* MANUAL PAUSE / RESUME CONTROL                      */
    /* ================================================== */

    #easymaster-today #em-today-pause:checked
    ~ .em-today-marquee .em-today-track {

      animation-play-state: paused;

    }

    #easymaster-today #em-today-pause:checked
    ~ div .em-today-pause-icon {

      display: none;

    }

    #easymaster-today #em-today-pause:checked
    ~ div .em-today-play-icon {

      display: inline-block;

    }

    #easymaster-today #em-today-pause:checked
    ~ div .em-today-pause-text {

      display: none;

    }

    #easymaster-today #em-today-pause:checked
    ~ div .em-today-resume-text {

      display: inline;

    }

    #easymaster-today #em-today-pause:checked
    ~ div .em-today-pause-label {

      background: #fff7ed;

      border-color: #fb923c;

    }

    #easymaster-today #em-today-pause:focus-visible
    ~ div .em-today-pause-label {

      outline: 2px solid #ea580c;

      outline-offset: 4px;

    }

    /* ================================================== */
    /* MOBILE RESPONSIVE SLIDER                           */
    /* ================================================== */

    @media (max-width: 639px) {

      #easymaster-today .em-today-slider-card {

        width: 320px;

        min-height: 116px;

      }

      #easymaster-today .em-today-track {

        animation-duration: 34s;

      }

      #easymaster-today .em-today-pause-label {

        padding: 5px 8px;

        font-size: 9px;

      }

    }

    /* ================================================== */
    /* REDUCED MOTION SUPPORT                             */
    /* ================================================== */

    @media (prefers-reduced-motion: reduce) {

      #easymaster-today *,
      #easymaster-today *::before,
      #easymaster-today *::after {

        animation: none !important;

        transition: none !important;

      }

      #easymaster-today .em-today-light {

        display: none;

      }

      #easymaster-today .em-today-track {

        transform: none;

        will-change: auto;

      }

      #easymaster-today .em-today-marquee {

        overflow-x: auto;

        scrollbar-width: thin;

        scrollbar-color: #fb923c #fff7ed;

        -webkit-mask-image: none;

        mask-image: none;

      }

      #easymaster-today .em-today-duplicate,
      #easymaster-today .em-today-pause-label,
      #easymaster-today #em-today-pause {

        display: none;

      }

    }

  `}</style>

</section>


{/* ====================================================== */}
{/* 09 — OUR STORY IN NUMBERS                              */}
{/* ====================================================== */}

<section
  id="story-in-numbers"
  className="relative isolate scroll-mt-24 overflow-hidden bg-[#faf7f3] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
>
  <div className={sectionContainer}>

    {/* ================================================== */}
    {/* SECTION HEADING                                    */}
    {/* ================================================== */}

    <div className="grid items-end gap-7 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">

      {/* LEFT SIDE — TITLE */}

      <div>

        <SectionLabel>
          Our Story in Numbers
        </SectionLabel>

        <h2 className={sectionHeading}>

          Small Beginnings.

          <span className={`block pb-2 ${gradientText}`}>
            Meaningful Milestones.
          </span>

        </h2>

        {/* HEADING ACCENT */}

        <div className="mt-4 flex items-center gap-1.5">

          <span className="h-[3px] w-12 rounded-full bg-orange-600" />

          <span className="h-[3px] w-3 rounded-full bg-orange-400" />

          <span className="h-[3px] w-1.5 rounded-full bg-amber-400" />

        </div>

      </div>

      {/* RIGHT SIDE — DESCRIPTION */}

      <div className="relative border-l-[3px] border-orange-500 py-2 pl-6 sm:pl-8">

        <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-600">

          Every Number Has a Story

        </p>

        <p className={bodyText}>

          Behind every milestone is a moment that helped
          shape the direction of EasyMaster.

        </p>

      </div>

    </div>

    {/* ================================================== */}
    {/* MILESTONE STATISTICS CARDS                         */}
    {/* ================================================== */}

    <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

      {storyNumbers.map((item, index) => {

        {/* HOVER GRADIENT COLORS */}

        const cardColors = [

          "from-[#9a3412] via-[#b64d22] to-[#c2410c]",

          "from-[#c2410c] via-[#da5413] to-[#ea580c]",

          "from-[#ea580c] via-[#f26d19] to-[#fb923c]",

          "from-[#b45309] via-[#d97706] to-[#f59e0b]",

        ];

        {/* NORMAL VIEW — LIGHT ORANGE GRADIENTS */}

        const lightCardColors = [

          "from-[#fff1e6] via-[#ffe5d2] to-[#fed7ba]",

          "from-[#fff0df] via-[#ffe2c5] to-[#fed0a5]",

          "from-[#fff3e5] via-[#ffe7cc] to-[#ffdab5]",

          "from-[#fff5d9] via-[#ffedbc] to-[#ffe2a0]",

        ];

        const cardColor =
          cardColors[index % cardColors.length];

        const lightCardColor =
          lightCardColors[index % lightCardColors.length];

        return (

          <article
            key={item.title}
            className={`em-number-card group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[1.25rem] border border-orange-200/70 bg-gradient-to-br ${lightCardColor} p-5 shadow-[0_8px_30px_-20px_rgba(154,52,18,0.18)] transition-all duration-500 ease-out hover:border-transparent hover:shadow-[0_20px_45px_-15px_rgba(234,88,12,0.35)] motion-safe:hover:-translate-y-2 sm:p-6`}
          >

            {/* ========================================== */}
            {/* ANIMATED ORANGE BACKGROUND                 */}
            {/* ========================================== */}

            <div
              aria-hidden="true"
              className={`em-number-fill pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${cardColor}`}
            />

            {/* DARK OVERLAY FOR HOVER TEXT CONTRAST */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-black/[0.18] to-black/[0.32] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            {/* ========================================== */}
            {/* DOTTED BACKGROUND PATTERN                  */}
            {/* ========================================== */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(circle,#ea580c_1px,transparent_1px)] [background-size:10px_10px] transition-opacity duration-500 group-hover:opacity-0"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-0 [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:10px_10px] transition-opacity duration-500 group-hover:opacity-[0.17]"
            />

            {/* ========================================== */}
            {/* DECORATIVE BACKGROUND NUMBER               */}
            {/* ========================================== */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-9 -right-2 -z-10 select-none text-[145px] font-extrabold leading-none tracking-[-0.09em] text-orange-600/[0.07] transition-all duration-700 group-hover:text-white/10 motion-safe:group-hover:-translate-x-2 motion-safe:group-hover:scale-110"
            >

              {String(index + 1).padStart(2, "0")}

            </span>

            {/* ========================================== */}
            {/* DECORATIVE RINGS                           */}
            {/* ========================================== */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 -z-10 h-48 w-48 rounded-full border-[20px] border-orange-500/[0.07] transition-all duration-700 group-hover:border-white/10 motion-safe:group-hover:scale-125"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-32 -z-10 h-64 w-64 rounded-full border-[12px] border-orange-500/[0.05] transition-all duration-700 group-hover:border-white/[0.06] motion-safe:group-hover:scale-110"
            />

            {/* ========================================== */}
            {/* TOP ANIMATED GRADIENT BORDER               */}
            {/* ========================================== */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-0 h-[3px] overflow-hidden rounded-b-full sm:inset-x-6"
            >

              <span
                className={`absolute inset-y-0 left-0 w-12 rounded-full bg-gradient-to-r ${cardColor} transition-all duration-700 ease-out group-hover:w-full group-hover:opacity-0`}
              />

              <span className="absolute inset-y-0 left-0 w-0 rounded-full bg-gradient-to-r from-white/40 via-white to-amber-200 transition-all duration-700 ease-out group-hover:w-full" />

            </div>

            {/* ========================================== */}
            {/* CARD LABEL AND ARROW                       */}
            {/* ========================================== */}

            <div className="relative flex items-center justify-between gap-3">

              <div className="min-w-0">

                <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-orange-700 transition-colors duration-500 group-hover:text-orange-50">

                  Milestone {String(index + 1).padStart(2, "0")}

                </p>

                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9a3412] transition-colors duration-500 group-hover:text-white/90">

                  {item.label}

                </p>

              </div>

              {/* ARROW ICON */}

              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-300/60 bg-white/40 text-orange-700 backdrop-blur-sm transition-all duration-500 group-hover:border-white/40 group-hover:bg-white/20 group-hover:text-white motion-safe:group-hover:-rotate-6"
              >

                <ArrowUpRight
                  size={20}
                  strokeWidth={1.8}
                  className="transition-transform duration-500 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />

              </div>

            </div>

            {/* ========================================== */}
            {/* LARGE MILESTONE NUMBER                     */}
            {/* ========================================== */}

            <div className="relative mt-5">

              <p
                className={`em-number-value bg-gradient-to-br ${cardColor} bg-clip-text pb-1 text-transparent`}
              >

                {item.value}

              </p>

            </div>

            {/* ========================================== */}
            {/* ANIMATED NUMBER DIVIDER                    */}
            {/* ========================================== */}

            <div className="relative mt-3 h-px w-full overflow-hidden bg-orange-300/60 transition-colors duration-500 group-hover:bg-white/25">

              <span
                className={`absolute inset-y-0 left-0 w-[30%] bg-gradient-to-r ${cardColor} transition-all duration-700 group-hover:w-full group-hover:opacity-0`}
              />

              <span className="absolute inset-y-0 left-0 w-0 bg-white/80 transition-all duration-700 group-hover:w-full" />

            </div>

            {/* ========================================== */}
            {/* CARD TITLE AND DESCRIPTION                 */}
            {/* ========================================== */}

            <div className="relative mt-4 flex flex-1 flex-col">

              <h3 className="text-lg font-extrabold leading-snug tracking-[-0.035em] text-slate-900 transition-all duration-500 group-hover:text-white motion-safe:group-hover:translate-x-1">

                {item.title}

              </h3>

              <p className="mt-2 text-[13px] font-medium leading-[1.85] text-slate-700 transition-colors duration-500 group-hover:text-white">

                {item.description}

              </p>

              {/* ======================================== */}
              {/* BOTTOM ACCENT                            */}
              {/* ======================================== */}

              <div className="mt-auto pt-5">

                <div className="flex items-center gap-1">

                  <span
                    className={`h-[3px] w-8 rounded-full bg-gradient-to-r ${cardColor} transition-all duration-700 group-hover:w-16 group-hover:from-white group-hover:via-white group-hover:to-white`}
                  />

                  <span className="h-[3px] w-2 rounded-full bg-orange-400 transition-colors duration-500 group-hover:bg-white/70" />

                  <span className="h-[3px] w-1 rounded-full bg-orange-300 transition-colors duration-500 group-hover:bg-white/40" />

                </div>

              </div>

            </div>

            {/* ========================================== */}
            {/* HOVER LIGHT SWEEP                          */}
            {/* ========================================== */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 z-20 w-1/3 skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-[left] duration-1000 ease-out motion-safe:group-hover:left-[140%] motion-reduce:hidden"
            />

          </article>

        );

      })}

    </div>

    {/* ================================================== */}
    {/* BOTTOM STORY STATEMENT                             */}
    {/* ================================================== */}

    <div className="group relative mx-auto mt-10 max-w-5xl text-center sm:mt-12">

      {/* SMALL LABEL */}

      <div className="flex items-center justify-center gap-3 sm:gap-5">

        <span className="h-px w-8 shrink-0 bg-gradient-to-r from-transparent to-orange-400 sm:w-20" />

        <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-orange-600">

          The Journey Continues

        </span>

        <span className="h-px w-8 shrink-0 bg-gradient-to-l from-transparent to-orange-400 sm:w-20" />

      </div>

      {/* MAIN STATEMENT */}

      <p className="mt-4 text-lg font-extrabold leading-relaxed tracking-[-0.025em] text-slate-800 sm:text-xl lg:text-2xl">

        The milestones mark our journey.{" "}

        <span className={gradientText}>

          The story is still being written.

        </span>

      </p>

      {/* ANIMATED BOTTOM ACCENT */}

      <div className="mt-5 flex items-center justify-center gap-1.5">

        <span className="h-[3px] w-10 rounded-full bg-orange-600 transition-all duration-700 group-hover:w-20" />

        <span className="h-[3px] w-3 rounded-full bg-orange-400" />

        <span className="h-[3px] w-1.5 rounded-full bg-amber-400" />

      </div>

    </div>

  </div>

  {/* ====================================================== */}
  {/* SECTION ANIMATIONS                                     */}
  {/* ====================================================== */}

  <style>{`

    /* ================================================== */
    /* ORANGE BACKGROUND REVEAL                           */
    /* ================================================== */

    #story-in-numbers .em-number-fill {

      clip-path: circle(0% at 100% 0%);

      transition:
        clip-path 750ms cubic-bezier(0.22, 1, 0.36, 1);

    }

    #story-in-numbers .em-number-card:hover .em-number-fill {

      clip-path: circle(150% at 100% 0%);

    }

    /* ================================================== */
    /* RESPONSIVE MILESTONE TYPOGRAPHY                    */
    /* ================================================== */

    #story-in-numbers .em-number-value {

      font-size: clamp(42px, 4.2vw, 64px);

      font-weight: 800;

      line-height: 1.1;

      letter-spacing: -0.065em;

      overflow-wrap: anywhere;

      transform-origin: left center;

      transition:
        color 400ms ease,
        transform 600ms cubic-bezier(0.22, 1, 0.36, 1);

    }

    #story-in-numbers .em-number-card:hover .em-number-value {

      color: #ffffff;

      -webkit-text-fill-color: #ffffff;

      transform: scale(1.035);

    }

    /* ================================================== */
    /* MOBILE RESPONSIVE STYLES                           */
    /* ================================================== */

    @media (max-width: 639px) {

      #story-in-numbers .em-number-value {

        font-size: 52px;

      }

    }

    /* ================================================== */
    /* REDUCED MOTION SUPPORT                             */
    /* ================================================== */

    @media (prefers-reduced-motion: reduce) {

      #story-in-numbers *,
      #story-in-numbers *::before,
      #story-in-numbers *::after {

        animation: none !important;

        transition: none !important;

      }

      #story-in-numbers .em-number-card,
      #story-in-numbers .em-number-value {

        transform: none !important;

      }

    }

  `}</style>

</section>




{/* ====================================================== */}
{/* 10 — LOOKING AHEAD                                     */}
{/* ====================================================== */}

<section
  id="looking-ahead"
  className="relative isolate scroll-mt-24 overflow-hidden bg-white"
>

  <div className="grid lg:grid-cols-[1.05fr_0.95fr]">

    {/* ================================================== */}
    {/* LEFT SIDE — MAIN STORY CONTENT                     */}
    {/* ================================================== */}

    <div className="relative ml-auto flex w-full max-w-[760px] flex-col justify-center px-6 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-12 xl:pr-16">

      <SectionLabel>
        Looking Ahead
      </SectionLabel>

      <h2 className={sectionHeading}>

        The Road Does Not

        <span className={`block pb-2 ${gradientText}`}>

          End Here.

        </span>

      </h2>

      {/* HEADING ACCENT */}

      <div className="mt-3 flex items-center gap-1.5">

        <span className="h-[3px] w-12 rounded-full bg-orange-600" />

        <span className="h-[3px] w-3 rounded-full bg-orange-400" />

        <span className="h-[3px] w-1.5 rounded-full bg-amber-400" />

      </div>

      {/* ================================================== */}
      {/* INTRODUCTION                                       */}
      {/* ================================================== */}

      <p className="mt-5 text-lg font-semibold leading-[1.65] tracking-[-0.02em] text-slate-800 sm:text-xl">

        Our ambition is to build{" "}

        <span className="font-extrabold text-orange-600">

          EasyMaster IT Solutions

        </span>{" "}

        into a recognized and trusted technology brand.

      </p>

      {/* MAIN DESCRIPTION */}

      <p className="mt-3 text-sm leading-[1.8] text-slate-600 sm:text-base">

        While our journey began with graphic design,
        our future extends beyond it. We look forward
        to expanding our capabilities, exploring new
        technologies, and creating meaningful digital
        solutions.

      </p>

      <p className="mt-3 text-sm leading-[1.8] text-slate-600 sm:text-base">

        The experiences that brought us here will
        continue to guide us as we work toward the
        next chapter of EasyMaster.

      </p>

      {/* ================================================== */}
      {/* BOTTOM FUTURE STATEMENT                            */}
      {/* ================================================== */}

      <div className="group/statement relative mt-5 border-t border-orange-200 pt-4">

        {/* ANIMATED TOP BORDER */}

        <span
          aria-hidden="true"
          className="absolute -top-px left-0 h-px w-12 bg-orange-600 transition-all duration-1000 ease-out group-hover/statement:w-full"
        />

        <div className="flex items-center gap-3">

          {/* ICON */}

          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-orange-200 bg-orange-50 text-orange-600 transition-all duration-500 group-hover/statement:border-orange-600 group-hover/statement:bg-orange-600 group-hover/statement:text-white group-hover/statement:shadow-lg group-hover/statement:shadow-orange-500/20 sm:h-12 sm:w-12">

            <ArrowUpRight
              size={26}
              strokeWidth={1.8}
              className="transition-transform duration-500 motion-safe:group-hover/statement:-translate-y-1 motion-safe:group-hover/statement:translate-x-1"
            />

          </div>

          {/* STATEMENT */}

          <div className="em-ahead-statement-copy min-w-0 flex-1">

            <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-orange-600">

              Moving Forward

            </p>

            <p className="em-ahead-statement-line mt-1 text-xs font-extrabold leading-snug tracking-[-0.025em] text-slate-900 sm:text-sm">
              From one small beginning{" "}
              <span className={gradientText}>to a bigger future.</span>
            </p>

          </div>

        </div>

      </div>

    </div>

    {/* ================================================== */}
    {/* RIGHT SIDE — FULL WIDTH ORANGE FUTURE PANEL         */}
    {/* ================================================== */}

    <div className="em-ahead-panel group/panel relative isolate flex min-w-0 flex-col justify-center overflow-hidden px-6 py-8 text-white sm:px-10 sm:py-10 lg:py-10 lg:pl-[16%] lg:pr-12 xl:pr-16">

      {/* ================================================== */}
      {/* ANIMATED BACKGROUND DESIGN                         */}
      {/* ================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >

        {/* DARK OVERLAY */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#431407]/30 via-transparent to-[#7c2d12]/15" />

        {/* DOTTED PATTERN */}

        <div className="absolute inset-0 opacity-[0.15] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:11px_11px] transition-opacity duration-700 group-hover/panel:opacity-[0.23]" />

        {/* MOVING BACKGROUND GLOW */}

        <div className="em-ahead-glow absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full bg-amber-300/25 blur-[100px]" />

        {/* TOP RIGHT DECORATIVE RINGS */}

        <div className="absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full border-[30px] border-white/[0.07] transition-transform duration-1000 motion-safe:group-hover/panel:scale-125" />

        <div className="absolute -right-52 -top-52 h-[500px] w-[500px] rounded-full border-[15px] border-white/[0.06] transition-transform duration-1000 motion-safe:group-hover/panel:scale-110" />

        {/* BOTTOM LEFT DECORATIVE RING */}

        <div className="absolute -bottom-52 -left-52 h-[450px] w-[450px] rounded-full border-[35px] border-white/[0.06]" />

        {/* DIAGONAL BACKGROUND SHAPES */}

        <div className="absolute -right-24 -top-32 h-[900px] w-24 rotate-[35deg] bg-white/[0.05] transition-transform duration-1000 motion-safe:group-hover/panel:translate-x-8" />

        <div className="absolute right-24 -top-32 h-[900px] w-4 rotate-[35deg] bg-white/[0.07]" />

        {/* LARGE DECORATIVE FORWARD ARROW */}

        <ArrowUpRight
          strokeWidth={0.65}
          className="absolute -bottom-20 -right-20 h-[360px] w-[360px] text-white/[0.065] transition-all duration-1000 motion-safe:group-hover/panel:-translate-y-8 motion-safe:group-hover/panel:translate-x-4 group-hover/panel:text-white/[0.1] sm:h-[480px] sm:w-[480px]"
        />

        {/* CONTINUOUS LIGHT SWEEP */}

        <div className="em-ahead-light absolute -inset-y-1/2 -left-1/2 w-1/3 skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />

      </div>

      {/* ================================================== */}
      {/* RIGHT PANEL CONTENT                                */}
      {/* ================================================== */}

      <div className="relative z-10 w-full max-w-[620px]">
        {/* Pause / resume the complete animation loop */}
        <input
          id="em-ahead-motion"
          type="checkbox"
          className="sr-only em-ahead-motion-toggle"
        />

        {/* Both scenes share the same grid cell to prevent layout jumps. */}
        <div className="em-ahead-stage">
          {/* SCENE 01 — ANIMATED FUTURE PATH */}
          <div className="em-ahead-scene em-ahead-road-scene flex min-w-0 flex-col justify-center">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-6 bg-orange-200" />
              <p className="text-[10px] font-extrabold uppercase tracking-[0.23em] text-orange-100">
                The Next Chapter
              </p>
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 540 280"
              className="block h-auto max-h-[250px] w-full overflow-visible"
            >
              <defs>
                <linearGradient id="em-ahead-path-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fdba74" />
                  <stop offset="55%" stopColor="#ffedd5" />
                  <stop offset="100%" stopColor="#ffffff" />
                </linearGradient>
              </defs>

              {/* The grid stays subtle behind the glowing road. */}
              <g stroke="white" strokeOpacity="0.075" strokeDasharray="4 7">
                {[40, 80, 120, 160, 200, 240].map((y) => (
                  <line key={`h-${y}`} x1="0" y1={y} x2="540" y2={y} />
                ))}
                {[60, 120, 180, 240, 300, 360, 420, 480].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="280" />
                ))}
              </g>

              {/* All three strokes draw and erase together. */}
              {[
                { width: 20, opacity: 0.08 },
                { width: 10, opacity: 0.22 },
                { width: 4, opacity: 1 },
              ].map((stroke) => (
                <path
                  key={stroke.width}
                  className="em-ahead-road-stroke"
                  d="M34 220 C106 220 145 162 225 162 C300 162 327 164 370 105 C400 64 410 56 425 56"
                  fill="none"
                  stroke="url(#em-ahead-path-gradient)"
                  strokeWidth={stroke.width}
                  strokeOpacity={stroke.opacity}
                  strokeLinecap="round"
                  pathLength={1}
                />
              ))}

              {/* A glowing leading edge follows the drawing and erasing path. */}
              <path
                className="em-ahead-road-tip"
                d="M34 220 C106 220 145 162 225 162 C300 162 327 164 370 105 C400 64 410 56 425 56"
                fill="none"
                stroke="#fff7ed"
                strokeWidth="6"
                strokeLinecap="round"
                pathLength={1}
              />

              {/* Milestones appear as the path reaches each point. */}
              {[
                { x: 34, y: 220, label: "BEGINNING", labelY: 254, anchor: "start", className: "em-ahead-point-start" },
                { x: 225, y: 162, label: "PROGRESS", labelY: 133, anchor: "middle", className: "em-ahead-point-progress" },
                { x: 370, y: 105, label: "GROWTH", labelY: 140, anchor: "middle", className: "em-ahead-point-growth" },
              ].map((point) => (
                <g key={point.label} className={point.className}>
                  <circle className="em-ahead-point-pulse" cx={point.x} cy={point.y} r="16" fill="none" stroke="#ffedd5" strokeWidth="2" />
                  <circle cx={point.x} cy={point.y} r="16" fill="white" fillOpacity="0.12" stroke="white" strokeOpacity="0.38" />
                  <circle cx={point.x} cy={point.y} r="6" fill="#fff7ed" />
                  <text
                    x={point.x}
                    y={point.labelY}
                    textAnchor={point.anchor as "start" | "middle"}
                    fill="#ffedd5"
                    fontSize="12"
                    fontWeight="800"
                    letterSpacing="1.8"
                  >
                    {point.label}
                  </text>
                </g>
              ))}

              {/* Rocket destination — appears after the road is complete. */}
              <g transform="translate(465 56)">
                <g className="em-ahead-road-rocket">
                  <circle className="em-ahead-rocket-pulse" r="55" fill="none" stroke="#ffedd5" strokeWidth="1.5" />
                  <circle r="55" fill="none" stroke="white" strokeOpacity="0.12" />
                  <circle r="47" fill="none" stroke="white" strokeOpacity="0.22" />
                  <rect x="-40" y="-40" width="80" height="80" rx="23" fill="white" fillOpacity="0.15" stroke="white" strokeOpacity="0.55" strokeWidth="1.5" />
                  <Rocket className="em-ahead-rocket-icon" x={-20} y={-20} size={40} strokeWidth={1.6} color="white" />
                </g>
              </g>
            </svg>

            <div className="em-ahead-road-caption mt-3 sm:mt-4">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-orange-100">
                Our Future Direction
              </p>
              <h3 className="mt-2 text-4xl font-extrabold leading-[1.12] tracking-[-0.045em] text-white sm:text-[44px] xl:text-[50px]">
                A Bigger{" "}
                <span className="bg-gradient-to-r from-[#ffedd5] via-[#fde68a] to-white bg-clip-text text-transparent">
                  Vision.
                </span>
              </h3>
              <div className="mt-3 flex items-center gap-1.5">
                <span className="em-ahead-caption-accent h-[3px] w-12 origin-left rounded-full bg-white" />
                <span className="h-[3px] w-3 rounded-full bg-orange-200" />
                <span className="h-[3px] w-1.5 rounded-full bg-amber-200" />
              </div>
            </div>
          </div>

          {/* SCENE 02 — ORIGINAL FUTURE DIRECTION DESIGN */}
          <div className="em-ahead-scene em-ahead-directions-scene min-w-0 self-center">

            {/* ================================================== */}
            {/* PANEL HEADER                                       */}
            {/* ================================================== */}

            <div className="em-ahead-directions-header flex items-start justify-between gap-4">

              <div>

                <div className="flex items-center gap-2">

                  <span className="h-[2px] w-6 bg-orange-200" />

                  <p className="text-[10px] font-extrabold uppercase tracking-[0.23em] text-orange-100">

                    The Next Chapter

                  </p>

                </div>

                <h3 className="mt-2 text-3xl font-extrabold leading-[1.15] tracking-[-0.045em] text-white sm:text-4xl xl:text-[42px]">

                  A Bigger{" "}

                  <span className="bg-gradient-to-r from-[#ffedd5] via-[#fde68a] to-white bg-clip-text text-transparent">

                    Vision.

                  </span>

                </h3>

                <p className="mt-2 text-sm font-medium text-orange-50/90">

                  Beyond where we began.

                </p>

              </div>

              {/* ROCKET ICON */}

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/40 bg-white/15 text-white backdrop-blur-sm transition-all duration-700 group-hover/panel:border-white/70 group-hover/panel:bg-white group-hover/panel:text-orange-600 motion-safe:group-hover/panel:-rotate-6 motion-safe:group-hover/panel:scale-110 sm:h-14 sm:w-14">

                <Rocket
                  size={27}
                  strokeWidth={1.5}
                />

              </div>

            </div>

            {/* ================================================== */}
            {/* FUTURE DIRECTION — THREE STEPPED ROWS              */}
            {/* ================================================== */}

            <div className="mt-5 space-y-2.5 sm:mt-6">

              {[
                {
                  number: "01",
                  title: "Create.",
                  description: "Turning ideas into possibilities.",
                  offset: "sm:ml-0",
                  background: "bg-white/[0.09]",
                },
                {
                  number: "02",
                  title: "Evolve.",
                  description: "Embracing change and new technologies.",
                  offset: "sm:ml-5",
                  background: "bg-white/[0.14]",
                },
                {
                  number: "03",
                  title: "Move Forward.",
                  description: "Building towards a bigger future.",
                  offset: "sm:ml-10",
                  background: "bg-white/[0.19]",
                },
              ].map((item) => (

                <div
                  key={item.number}
                  className={`em-ahead-row group/row relative isolate overflow-hidden rounded-r-xl border border-l-[3px] border-white/25 border-l-orange-200 ${item.background} ${item.offset} px-4 py-2.5 backdrop-blur-sm transition-all duration-500 ease-out hover:border-white/60 hover:shadow-[0_15px_35px_-15px_rgba(67,20,7,0.35)] sm:px-5 sm:py-3`}
                >

                  {/* WHITE BACKGROUND REVEAL */}

                  <div
                    aria-hidden="true"
                    className="em-ahead-row-fill pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#fff7ed] via-white to-[#ffedd5]"
                  />

                  {/* Sequential spotlight and light sweep (independent of hover). */}
                  <div aria-hidden="true" className="em-ahead-row-spot pointer-events-none absolute inset-0 z-10 rounded-r-xl" />
                  <div aria-hidden="true" className="em-ahead-row-sheen pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                  {/* DECORATIVE BACKGROUND NUMBER */}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-9 right-12 -z-10 select-none text-[110px] font-extrabold leading-none tracking-[-0.09em] text-white/[0.07] transition-all duration-700 group-hover/row:text-orange-500/[0.07] motion-safe:group-hover/row:scale-110"
                  >

                    {item.number}

                  </span>

                  <div className="relative flex items-center justify-between gap-3">

                    {/* LEFT TEXT CONTENT */}

                    <div className="min-w-0">

                      {/* CHAPTER NUMBER */}

                      <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-orange-100 transition-colors duration-500 group-hover/row:text-orange-700">

                        Direction {item.number}

                      </p>

                      {/* LARGE TYPOGRAPHY */}

                      <h4 className="mt-1 text-2xl font-extrabold leading-tight tracking-[-0.045em] text-white transition-all duration-500 group-hover/row:text-orange-600 motion-safe:group-hover/row:translate-x-1 sm:text-[27px] xl:text-[30px]">

                        {item.title}

                      </h4>

                      {/* DESCRIPTION */}

                      <p className="mt-1 text-[11px] font-medium leading-relaxed text-orange-50 transition-colors duration-500 group-hover/row:text-slate-600 sm:text-xs">

                        {item.description}

                      </p>

                    </div>

                    {/* RIGHT ARROW */}

                    <div
                      aria-hidden="true"
                      className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white transition-all duration-500 group-hover/row:border-orange-600 group-hover/row:bg-orange-600 group-hover/row:text-white sm:h-12 sm:w-12"
                    >

                      <ArrowUpRight
                        size={24}
                        strokeWidth={1.8}
                        className="transition-transform duration-500 motion-safe:group-hover/row:-translate-y-0.5 motion-safe:group-hover/row:translate-x-0.5"
                      />

                    </div>

                  </div>

                  {/* BOTTOM ANIMATED LINE */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-orange-600 via-orange-400 to-amber-300 transition-transform duration-700 group-hover/row:scale-x-100"
                  />

                </div>

              ))}

            </div>

            {/* ================================================== */}
            {/* PANEL BOTTOM STATEMENT                             */}
            {/* ================================================== */}

            <div className="em-ahead-directions-footer mt-4 border-t border-white/30 pt-3">

              <div className="flex items-center justify-between gap-4">

                <div>

                  <p className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-orange-100">

                    Beyond the Beginning

                  </p>

                  <p className="mt-2 text-sm font-bold tracking-tight text-white sm:text-base">

                    The future is ours to build.

                  </p>

                </div>

                {/* ANIMATED ACCENT */}

                <div className="flex shrink-0 items-center gap-1.5">

                  <span className="h-[3px] w-7 rounded-full bg-white transition-all duration-700 group-hover/panel:w-12" />

                  <span className="h-[3px] w-3 rounded-full bg-orange-200" />

                  <span className="h-[3px] w-1.5 rounded-full bg-amber-200" />

                </div>

              </div>

            </div>

          </div>
        </div>

        {/* One accessible control pauses both scenes and the background. */}
        <label
          htmlFor="em-ahead-motion"
          className="em-ahead-motion-control ml-auto mt-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-black/10 text-white transition-colors hover:bg-black/25"
        >
          <span className="sr-only">Pause future animation</span>
          <span aria-hidden="true" className="em-ahead-pause-label inline-flex items-center justify-center">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><rect x="3" y="2" width="3" height="12" rx="1" /><rect x="10" y="2" width="3" height="12" rx="1" /></svg>
          </span>
          <span aria-hidden="true" className="em-ahead-resume-label items-center justify-center">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M4 2 14 8 4 14Z" /></svg>
          </span>
        </label>
      </div>

    </div>

  </div>

  {/* ====================================================== */}
  {/* SECTION ANIMATIONS AND RESPONSIVE STYLES               */}
  {/* ====================================================== */}

  <style>{`

    /* ================================================== */
    /* FULL WIDTH ORANGE PANEL                            */
    /* ================================================== */

    #looking-ahead .em-ahead-panel {

      background: linear-gradient(
        135deg,
        #9a3412,
        #c2410c,
        #ea580c,
        #f97316,
        #f59e0b,
        #c2410c
      );

      background-size: 300% 300%;

      animation:
        em-ahead-gradient 16s ease-in-out infinite;

    }

    @keyframes em-ahead-gradient {

      0%,
      100% {
        background-position: 0% 50%;
      }

      50% {
        background-position: 100% 50%;
      }

    }

    /* ================================================== */
    /* DESKTOP DIAGONAL SPLIT                             */
    /* ================================================== */

    @media (min-width: 1024px) {

      #looking-ahead .em-ahead-panel {

        clip-path: polygon(
          12% 0,
          100% 0,
          100% 100%,
          0 100%
        );

      }

    }

    /* ================================================== */
    /* MOVING BACKGROUND GLOW                             */
    /* ================================================== */

    #looking-ahead .em-ahead-glow {

      animation:
        em-ahead-glow-movement 12s ease-in-out infinite alternate;

    }

    @keyframes em-ahead-glow-movement {

      0% {
        transform: translate(0, 0) scale(1);
        opacity: 0.6;
      }

      50% {
        transform: translate(-100px, 80px) scale(1.2);
        opacity: 1;
      }

      100% {
        transform: translate(-160px, 30px) scale(0.95);
        opacity: 0.8;
      }

    }

    /* ================================================== */
    /* CONTINUOUS BACKGROUND LIGHT SWEEP                  */
    /* ================================================== */

    #looking-ahead .em-ahead-light {

      animation:
        em-ahead-light-sweep 10s ease-in-out infinite;

    }

    @keyframes em-ahead-light-sweep {

      0% {
        transform: translateX(0) skewX(-25deg);
        opacity: 0;
      }

      12% {
        opacity: 1;
      }

      48% {
        transform: translateX(600%) skewX(-25deg);
        opacity: 1;
      }

      60%,
      100% {
        transform: translateX(600%) skewX(-25deg);
        opacity: 0;
      }

    }

    /* ================================================== */
    /* FUTURE ROW — WHITE BACKGROUND REVEAL               */
    /* ================================================== */

    #looking-ahead .em-ahead-row-fill {

      clip-path: inset(0 100% 0 0);

      transition:
        clip-path 400ms cubic-bezier(0.22, 1, 0.36, 1);

    }

    #looking-ahead .em-ahead-row:hover
    .em-ahead-row-fill {

      clip-path: inset(0 0 0 0);

    }

    @media (hover: hover) and (pointer: fine) {

      #looking-ahead .em-ahead-row:hover {

        transform: translateX(5px);

      }

    }

    /* ================================================== */
    /* MOBILE RESPONSIVE STYLES                           */
    /* ================================================== */

    @media (max-width: 639px) {

      #looking-ahead .em-ahead-panel {

        clip-path: none;

      }

      #looking-ahead .em-ahead-row {

        transform: none;

      }

    }

    /* ================================================== */
    /* TWO-SCENE FUTURE LOOP — 24 SECONDS                  */
    /* ================================================== */

    /* Fit the complete statement on one line when space allows. */
    #looking-ahead .em-ahead-statement-copy {
      container-type: inline-size;
    }

    #looking-ahead .em-ahead-statement-line {
      font-size: clamp(10px, 4.1cqw, 18px);
    }

    #looking-ahead .em-ahead-stage {
      --em-ahead-cycle: 24s;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-items: center;
    }

    #looking-ahead .em-ahead-scene {
      grid-area: 1 / 1;
      min-width: 0;
    }

    #looking-ahead .em-ahead-road-scene {
      pointer-events: none;
      animation: em-ahead-road-scene-loop var(--em-ahead-cycle) linear infinite;
    }

    #looking-ahead .em-ahead-directions-scene {
      animation: em-ahead-directions-scene-loop var(--em-ahead-cycle) linear infinite;
    }

    @keyframes em-ahead-road-scene-loop {
      0%, 39% { opacity: 1; visibility: visible; }
      43%, 100% { opacity: 0; visibility: hidden; }
    }

    @keyframes em-ahead-directions-scene-loop {
      0%, 41% { opacity: 0; visibility: hidden; }
      45%, 96% { opacity: 1; visibility: visible; }
      100% { opacity: 0; visibility: hidden; }
    }

    /* Draw left-to-right, hold, then erase in the same direction. */
    #looking-ahead .em-ahead-road-stroke {
      stroke-dasharray: 1 1;
      stroke-dashoffset: 1;
      animation: em-ahead-road-loop var(--em-ahead-cycle) linear infinite;
    }

    @keyframes em-ahead-road-loop {
      0%, 2% { stroke-dashoffset: 1; }
      24%, 32% { stroke-dashoffset: 0; }
      41%, 100% { stroke-dashoffset: -1; }
    }

    /* Normalized dash follows the exact leading edge of the main path. */
    #looking-ahead .em-ahead-road-tip {
      stroke-dasharray: .075 2;
      stroke-dashoffset: .075;
      opacity: 0;
      filter: drop-shadow(0 0 4px #fff7ed) drop-shadow(0 0 8px #fdba74);
      animation:
        em-ahead-tip-position var(--em-ahead-cycle) linear infinite,
        em-ahead-tip-visibility var(--em-ahead-cycle) linear infinite;
    }

    @keyframes em-ahead-tip-position {
      0%, 2% { stroke-dashoffset: .075; }
      24%, 30% { stroke-dashoffset: -.925; }
      31%, 32% { stroke-dashoffset: .075; }
      41%, 100% { stroke-dashoffset: -.925; }
    }

    @keyframes em-ahead-tip-visibility {
      0%, 2% { opacity: 0; }
      3%, 23.5% { opacity: 1; }
      24.5%, 32% { opacity: 0; }
      33%, 40% { opacity: .85; }
      41%, 100% { opacity: 0; }
    }

    /* Milestone timing matches measured path lengths (45.5%, 82.8%). */
    #looking-ahead .em-ahead-point-start {
      animation: em-ahead-start-loop var(--em-ahead-cycle) linear infinite;
    }
    #looking-ahead .em-ahead-point-progress {
      animation: em-ahead-progress-loop var(--em-ahead-cycle) linear infinite;
    }
    #looking-ahead .em-ahead-point-growth {
      animation: em-ahead-growth-loop var(--em-ahead-cycle) linear infinite;
    }

    @keyframes em-ahead-start-loop {
      0%, 2% { opacity: 0; }
      3%, 32% { opacity: 1; }
      33.5%, 100% { opacity: 0; }
    }
    @keyframes em-ahead-progress-loop {
      0%, 12% { opacity: 0; }
      13%, 36.1% { opacity: 1; }
      37.5%, 100% { opacity: 0; }
    }
    @keyframes em-ahead-growth-loop {
      0%, 20.2% { opacity: 0; }
      21.2%, 39.45% { opacity: 1; }
      40.5%, 100% { opacity: 0; }
    }

    #looking-ahead .em-ahead-point-pulse,
    #looking-ahead .em-ahead-rocket-pulse {
      transform-box: fill-box;
      transform-origin: center;
      opacity: 0;
    }

    #looking-ahead .em-ahead-point-start .em-ahead-point-pulse {
      animation: em-ahead-pulse-start var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-pulse-start {
      0%, 2% { opacity: 0; transform: scale(.8); }
      3% { opacity: .85; transform: scale(1); }
      7%, 100% { opacity: 0; transform: scale(1.9); }
    }

    #looking-ahead .em-ahead-point-progress .em-ahead-point-pulse {
      animation: em-ahead-pulse-progress var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-pulse-progress {
      0%, 12% { opacity: 0; transform: scale(.8); }
      13% { opacity: .85; transform: scale(1); }
      17%, 100% { opacity: 0; transform: scale(1.9); }
    }

    #looking-ahead .em-ahead-point-growth .em-ahead-point-pulse {
      animation: em-ahead-pulse-growth var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-pulse-growth {
      0%, 20.2% { opacity: 0; transform: scale(.8); }
      21.2% { opacity: .85; transform: scale(1); }
      25.2%, 100% { opacity: 0; transform: scale(1.9); }
    }

    /* Rocket arrival, soft bounce, and destination pulse. */
    #looking-ahead .em-ahead-road-rocket {
      transform-box: fill-box;
      transform-origin: center;
      animation: em-ahead-rocket-loop var(--em-ahead-cycle) ease-in-out infinite;
    }
    @keyframes em-ahead-rocket-loop {
      0%, 23.8% { opacity: 0; transform: scale(.7); }
      25.5% { opacity: 1; transform: scale(1.07); }
      27%, 39.5% { opacity: 1; transform: scale(1); }
      41%, 100% { opacity: 0; transform: scale(.88); }
    }
    #looking-ahead .em-ahead-rocket-pulse {
      animation: em-ahead-rocket-pulse-loop var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-rocket-pulse-loop {
      0%, 24% { opacity: 0; transform: scale(.8); }
      25.5% { opacity: .8; transform: scale(1); }
      31%, 100% { opacity: 0; transform: scale(1.45); }
    }
    #looking-ahead .em-ahead-rocket-icon {
      animation: em-ahead-rocket-icon-loop var(--em-ahead-cycle) ease-in-out infinite;
    }
    @keyframes em-ahead-rocket-icon-loop {
      0%, 25.5%, 30%, 100% { transform: translate(0, 0); }
      27.5% { transform: translate(4px, -5px); }
    }

    #looking-ahead .em-ahead-road-caption {
      animation: em-ahead-caption-loop var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-caption-loop {
      0%, 2% { opacity: 0; translate: 0 14px; }
      8%, 39% { opacity: 1; translate: 0 0; }
      43%, 100% { opacity: 0; translate: 0 -10px; }
    }
    #looking-ahead .em-ahead-caption-accent {
      animation: em-ahead-caption-accent-loop var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-caption-accent-loop {
      0%, 24% { transform: scaleX(.35); }
      29%, 100% { transform: scaleX(1); }
    }

    /* Header, three stepped rows, and footer enter in sequence. */
    #looking-ahead .em-ahead-directions-header {
      animation: em-ahead-header-loop var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-header-loop {
      0%, 41% { opacity: 0; translate: 0 12px; }
      45%, 100% { opacity: 1; translate: 0 0; }
    }

    #looking-ahead .em-ahead-directions-scene .em-ahead-row:nth-child(1) {
      animation: em-ahead-row-1-loop var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-row-1-loop {
      0%, 44% { opacity: 0; translate: -26px 8px; }
      47% { opacity: 1; translate: 3px 0; }
      48%, 100% { opacity: 1; translate: 0 0; }
    }

    #looking-ahead .em-ahead-directions-scene .em-ahead-row:nth-child(2) {
      animation: em-ahead-row-2-loop var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-row-2-loop {
      0%, 48% { opacity: 0; translate: -26px 8px; }
      51% { opacity: 1; translate: 3px 0; }
      52%, 100% { opacity: 1; translate: 0 0; }
    }

    #looking-ahead .em-ahead-directions-scene .em-ahead-row:nth-child(3) {
      animation: em-ahead-row-3-loop var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-row-3-loop {
      0%, 52% { opacity: 0; translate: -26px 8px; }
      55% { opacity: 1; translate: 3px 0; }
      56%, 100% { opacity: 1; translate: 0 0; }
    }

    #looking-ahead .em-ahead-directions-footer {
      animation: em-ahead-footer-loop var(--em-ahead-cycle) ease-out infinite;
    }
    @keyframes em-ahead-footer-loop {
      0%, 55% { opacity: 0; translate: 0 10px; }
      59%, 100% { opacity: 1; translate: 0 0; }
    }

    /* Automatic spotlight: one card at a time, then a long hover window. */
    #looking-ahead .em-ahead-row-spot {
      opacity: 0;
      border: 1px solid rgba(255, 237, 213, .85);
      box-shadow: inset 0 0 25px rgba(255, 237, 213, .13);
    }
    #looking-ahead .em-ahead-row-sheen {
      opacity: 0;
      transform: translateX(0) skewX(-25deg);
    }
    #looking-ahead .em-ahead-row:hover .em-ahead-row-spot,
    #looking-ahead .em-ahead-row:hover .em-ahead-row-sheen {
      visibility: hidden;
    }

    #looking-ahead .em-ahead-row:nth-child(1) .em-ahead-row-spot {
      animation: em-ahead-spot-1 var(--em-ahead-cycle) ease-in-out infinite;
    }
    #looking-ahead .em-ahead-row:nth-child(1) .em-ahead-row-sheen {
      animation: em-ahead-sheen-1 var(--em-ahead-cycle) linear infinite;
    }
    @keyframes em-ahead-spot-1 {
      0%, 57% { opacity: 0; }
      58.3%, 60.7% { opacity: 1; }
      62%, 100% { opacity: 0; }
    }
    @keyframes em-ahead-sheen-1 {
      0%, 57% { opacity: 0; transform: translateX(0) skewX(-25deg); }
      57.6% { opacity: 1; }
      61.4% { opacity: 1; transform: translateX(600%) skewX(-25deg); }
      62%, 100% { opacity: 0; transform: translateX(600%) skewX(-25deg); }
    }

    #looking-ahead .em-ahead-row:nth-child(2) .em-ahead-row-spot {
      animation: em-ahead-spot-2 var(--em-ahead-cycle) ease-in-out infinite;
    }
    #looking-ahead .em-ahead-row:nth-child(2) .em-ahead-row-sheen {
      animation: em-ahead-sheen-2 var(--em-ahead-cycle) linear infinite;
    }
    @keyframes em-ahead-spot-2 {
      0%, 63% { opacity: 0; }
      64.3%, 66.7% { opacity: 1; }
      68%, 100% { opacity: 0; }
    }
    @keyframes em-ahead-sheen-2 {
      0%, 63% { opacity: 0; transform: translateX(0) skewX(-25deg); }
      63.6% { opacity: 1; }
      67.4% { opacity: 1; transform: translateX(600%) skewX(-25deg); }
      68%, 100% { opacity: 0; transform: translateX(600%) skewX(-25deg); }
    }

    #looking-ahead .em-ahead-row:nth-child(3) .em-ahead-row-spot {
      animation: em-ahead-spot-3 var(--em-ahead-cycle) ease-in-out infinite;
    }
    #looking-ahead .em-ahead-row:nth-child(3) .em-ahead-row-sheen {
      animation: em-ahead-sheen-3 var(--em-ahead-cycle) linear infinite;
    }
    @keyframes em-ahead-spot-3 {
      0%, 69% { opacity: 0; }
      70.3%, 72.7% { opacity: 1; }
      74%, 100% { opacity: 0; }
    }
    @keyframes em-ahead-sheen-3 {
      0%, 69% { opacity: 0; transform: translateX(0) skewX(-25deg); }
      69.6% { opacity: 1; }
      73.4% { opacity: 1; transform: translateX(600%) skewX(-25deg); }
      74%, 100% { opacity: 0; transform: translateX(600%) skewX(-25deg); }
    }

    /* Pause and resume without restarting the current scene. */
    #looking-ahead .em-ahead-resume-label { display: none; }
    #looking-ahead .em-ahead-motion-toggle:checked ~ .em-ahead-motion-control .em-ahead-pause-label { display: none; }
    #looking-ahead .em-ahead-motion-toggle:checked ~ .em-ahead-motion-control .em-ahead-resume-label { display: inline-flex; }
    #looking-ahead .em-ahead-motion-toggle:focus-visible ~ .em-ahead-motion-control {
      outline: 2px solid white;
      outline-offset: 4px;
    }
    #looking-ahead .em-ahead-motion-toggle:checked ~ .em-ahead-stage,
    #looking-ahead .em-ahead-motion-toggle:checked ~ .em-ahead-stage * {
      animation-play-state: paused !important;
    }
    #looking-ahead .em-ahead-panel:has(.em-ahead-motion-toggle:checked),
    #looking-ahead .em-ahead-panel:has(.em-ahead-motion-toggle:checked) .em-ahead-glow,
    #looking-ahead .em-ahead-panel:has(.em-ahead-motion-toggle:checked) .em-ahead-light {
      animation-play-state: paused !important;
    }

    /* ================================================== */
    /* REDUCED MOTION SUPPORT                             */
    /* ================================================== */

    @media (prefers-reduced-motion: reduce) {

      #looking-ahead *,
      #looking-ahead *::before,
      #looking-ahead *::after {

        animation: none !important;

        transition: none !important;

      }

      #looking-ahead .em-ahead-road-tip,
      #looking-ahead .em-ahead-point-pulse,
      #looking-ahead .em-ahead-rocket-pulse,
      #looking-ahead .em-ahead-row-spot,
      #looking-ahead .em-ahead-row-sheen,
      #looking-ahead .em-ahead-light {

        display: none;

      }

      #looking-ahead .em-ahead-stage {
        gap: 2rem;
      }

      #looking-ahead .em-ahead-scene {
        grid-area: auto;
        opacity: 1;
        visibility: visible;
      }

      #looking-ahead .em-ahead-road-stroke {
        stroke-dashoffset: 0;
      }

      #looking-ahead .em-ahead-motion-control,
      #looking-ahead .em-ahead-motion-toggle {
        display: none;
      }

      #looking-ahead .em-ahead-row {

        transform: none !important;

      }

    }

  `}</style>

</section>





{/* ============================================================ */}
{/* 11 — A NOTE OF GRATITUDE                                      */}
{/* ============================================================ */}

<section
  id="gratitude"
  className="relative isolate scroll-mt-24 overflow-hidden bg-white px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
>
  <div className={sectionContainer}>

    {/* ======================================================== */}
    {/* SECTION HEADER                                           */}
    {/* ======================================================== */}

    <div className="grid items-end gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">

      {/* LEFT — HEADING */}

      <div>
        <SectionLabel>A Note of Gratitude</SectionLabel>

        <h2 className={sectionHeading}>
          Every Journey Is
          <span className={`block pb-2 ${gradientText}`}>
            Shaped by People.
          </span>
        </h2>

        <div className="mt-3 flex items-center gap-1.5">
          <span className="h-[3px] w-12 rounded-full bg-orange-600" />
          <span className="h-[3px] w-3 rounded-full bg-orange-400" />
          <span className="h-[3px] w-1.5 rounded-full bg-amber-400" />
        </div>
      </div>

      {/* RIGHT — DESCRIPTION */}

      <div className="border-l-[3px] border-orange-500 pl-5 sm:pl-7">

        <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-600">
          We Didn't Get Here Alone
        </p>

        <p className="mt-3 text-base leading-[1.9] text-slate-600">
          From the first person who gave us an opportunity to
          everyone who encouraged, trusted, and supported us
          along the way — every contribution has been a
          meaningful part of our story.
        </p>

      </div>
    </div>

    {/* ======================================================== */}
    {/* CONNECTED GRATITUDE PANELS                               */}
    {/* ======================================================== */}

    <div className="relative mt-10 sm:mt-12 lg:mt-14">

      <div className="grid overflow-hidden rounded-[1.5rem] shadow-[0_20px_50px_-25px_rgba(154,52,18,0.35)] md:grid-cols-3">

        {[
          {
            number: "01",
            label: "For Every Opportunity",
            title: "Those Who Trusted Us.",
            description:
              "To those who believed in our abilities and gave us the opportunity to turn our ideas into meaningful work.",
            icon: Handshake,
            color:
              "from-[#9a3412] via-[#b64d22] to-[#c2410c]",
          },
          {
            number: "02",
            label: "For Every Encouragement",
            title: "Those Who Supported Us.",
            description:
              "To everyone whose encouragement helped us continue through uncertainty, challenges, and new beginnings.",
            icon: HeartHandshake,
            color:
              "from-[#c2410c] via-[#d94e10] to-[#ea580c]",
          },
          {
            number: "03",
            label: "For Every Shared Experience",
            title: "Those Who Grew With Us.",
            description:
              "To the people who shared experiences, ideas, and lessons that became part of our journey.",
            icon: Users,
            color:
              "from-[#ea580c] via-[#f97316] to-[#f59e0b]",
          },
        ].map((item, index) => {

          const Icon = item.icon;

          return (
            <article
              key={item.number}
              className={`
                em-gratitude-card
                group/card
                relative isolate
                flex flex-col
                overflow-hidden
                bg-gradient-to-br
                ${item.color}
                px-6 py-7
                text-white
                transition-all duration-500
                sm:px-8 sm:py-8
                ${
                  index !== 0
                    ? "border-t border-white/30 md:border-l md:border-t-0"
                    : ""
                }
              `}
            >

              {/* DARK OVERLAY */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-black/20 via-black/10 to-black/30 transition-opacity duration-500 group-hover/card:opacity-60"
              />

              {/* DOT PATTERN */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0 -z-10
                  opacity-[0.13]
                  [background-image:radial-gradient(circle,white_1px,transparent_1px)]
                  [background-size:11px_11px]
                  transition-opacity duration-500
                  group-hover/card:opacity-[0.22]
                "
              />

              {/* LARGE BACKGROUND NUMBER */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none absolute -right-2 -top-7 -z-10
                  select-none text-[145px] font-extrabold
                  leading-none tracking-[-0.08em]
                  text-white/[0.09]
                  transition-all duration-700
                  group-hover/card:text-white/[0.16]
                  motion-safe:group-hover/card:-translate-x-2
                  motion-safe:group-hover/card:scale-110
                "
              >
                {item.number}
              </span>

              {/* DECORATIVE RING */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute -bottom-32 -right-24 -z-10
                  h-64 w-64 rounded-full
                  border-[28px] border-white/[0.08]
                  transition-all duration-700
                  group-hover/card:border-white/[0.15]
                  motion-safe:group-hover/card:scale-125
                "
              />

              {/* HOVER LIGHT SWEEP */}

              <div
                aria-hidden="true"
                className="em-gratitude-shine pointer-events-none absolute inset-y-0 -left-1/2 z-20 w-1/3 skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />

              {/* ICON AND CONNECTING LINE */}

              <div className="relative flex items-center gap-4">

                <div
                  className="
                    em-gratitude-icon
                    relative flex h-16 w-16 shrink-0
                    items-center justify-center
                    rounded-[1.25rem]
                    border border-white/35
                    bg-white/15
                    backdrop-blur-sm
                    transition-all duration-500
                    group-hover/card:border-white/70
                    group-hover/card:bg-white
                    group-hover/card:text-orange-600
                    group-hover/card:shadow-xl
                    motion-safe:group-hover/card:-rotate-6
                    motion-safe:group-hover/card:scale-110
                  "
                >
                  <Icon size={30} strokeWidth={1.6} />
                </div>

                <div className="flex flex-1 items-center gap-2">

                  <div className="relative h-px flex-1 bg-white/25">

                    <div
                      className="
                        absolute inset-y-0 left-0
                        w-1/4 bg-white
                        transition-all duration-700
                        group-hover/card:w-full
                      "
                    />

                  </div>

                  <span className="h-2 w-2 rounded-full border border-white/70 bg-white/20 transition-all duration-500 group-hover/card:bg-white group-hover/card:shadow-[0_0_12px_rgba(255,255,255,0.8)]" />

                </div>
              </div>

              {/* CONTENT */}

              <div className="relative mt-7 flex flex-1 flex-col">

                <p className="text-[9px] font-extrabold uppercase tracking-[0.19em] text-orange-50">
                  {item.label}
                </p>

                <h3
                  className="
                    mt-3 text-2xl font-extrabold
                    leading-[1.2] tracking-[-0.035em]
                    text-white
                    transition-transform duration-500
                    motion-safe:group-hover/card:translate-x-1
                    lg:text-[27px]
                  "
                >
                  {item.title}
                </h3>

                <p className="mt-4 text-sm font-medium leading-7 text-white/95">
                  {item.description}
                </p>

                {/* BOTTOM ACCENT */}

                <div className="mt-auto pt-7">

                  <div className="flex items-center gap-1.5">

                    <span
                      className="
                        h-[3px] w-9 rounded-full bg-white
                        transition-all duration-700
                        group-hover/card:w-20
                      "
                    />

                    <span className="h-[3px] w-3 rounded-full bg-white/60" />

                    <span className="h-[3px] w-1.5 rounded-full bg-white/35" />

                  </div>

                </div>

              </div>

            </article>
          );
        })}

      </div>

    </div>

    {/* ======================================================== */}
    {/* THANK YOU STATEMENT                                      */}
    {/* ======================================================== */}

    <div className="group/thanks relative mx-auto mt-12 max-w-4xl text-center sm:mt-14 lg:mt-16">

      {/* LABEL WITH SIDE LINES */}

      <div className="flex items-center justify-center gap-3 sm:gap-5">

        <span className="h-px w-8 bg-gradient-to-r from-transparent to-orange-400 sm:w-20" />

        <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-orange-600">
          With Appreciation
        </p>

        <span className="h-px w-8 bg-gradient-to-l from-transparent to-orange-400 sm:w-20" />

      </div>

      {/* THANK YOU TYPOGRAPHY */}

      <div className="relative mt-5 inline-block pb-4">

        <span
          className={`
            em-gratitude-thanks
            inline-block
            text-[64px]
            font-medium italic
            leading-[1.15]
            tracking-[-0.055em]
            sm:text-[84px]
            lg:text-[100px]
            ${gradientText}
          `}
        >
          Thank You.
        </span>

        {/* HAND-DRAWN UNDERLINE */}

        <svg
          aria-hidden="true"
          viewBox="0 0 440 24"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-[4%] h-4 w-[92%] overflow-visible sm:h-5"
        >
          <path
            className="em-gratitude-underline"
            d="M 5 17 Q 170 -2 435 12"
            fill="none"
            stroke="#f97316"
            strokeWidth="3.5"
            strokeLinecap="round"
            pathLength="1"
          />

          <path
            className="em-gratitude-underline-secondary"
            d="M 115 21 Q 255 8 390 18"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength="1"
          />
        </svg>

      </div>

      {/* MAIN STATEMENT */}

      <h3 className="mt-4 text-2xl font-extrabold leading-snug tracking-[-0.035em] text-slate-900 sm:text-3xl">
        For Being Part of Our Story.
      </h3>

      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
        Every opportunity, every word of encouragement, and
        every shared experience has helped shape the journey
        of EasyMaster IT Solutions.
      </p>

      {/* CLOSING DETAIL */}

      <div className="mt-7 flex items-center justify-center gap-3">

        <span className="h-px w-8 bg-orange-200 sm:w-14" />

        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-700 sm:text-[10px]">
          Past · Present · Future
        </p>

        <span className="h-px w-8 bg-orange-200 sm:w-14" />

      </div>

    </div>

  </div>

  {/* ========================================================== */}
  {/* SECTION ANIMATIONS                                         */}
  {/* ========================================================== */}

  <style>{`

    /* HOVER LIGHT SWEEP */

    #gratitude .em-gratitude-shine {
      transition: left 1000ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    #gratitude .em-gratitude-card:hover .em-gratitude-shine {
      left: 130%;
    }

    /* THANK YOU FONT */

    #gratitude .em-gratitude-thanks {
      font-family:
        "Segoe Script",
        "Brush Script MT",
        "Apple Chancery",
        Georgia,
        cursive;
    }

    /* UNDERLINE DRAWING */

    #gratitude .em-gratitude-underline,
    #gratitude .em-gratitude-underline-secondary {
      stroke-dasharray: 1;
      stroke-dashoffset: 0;
    }

    #gratitude .em-gratitude-underline {
      animation:
        em-gratitude-draw
        1.6s
        cubic-bezier(0.22, 1, 0.36, 1)
        both;
    }

    #gratitude .em-gratitude-underline-secondary {
      animation:
        em-gratitude-draw
        1.2s
        ease-out
        0.5s
        both;
    }

    @keyframes em-gratitude-draw {
      from {
        stroke-dashoffset: 1;
      }

      to {
        stroke-dashoffset: 0;
      }
    }

    /* DRAW WHEN SECTION ENTERS THE VIEWPORT */

    @supports (animation-timeline: view()) {

      #gratitude .em-gratitude-underline {
        animation: em-gratitude-draw linear both;
        animation-timeline: view();
        animation-range: entry 0% entry 100%;
      }

      #gratitude .em-gratitude-underline-secondary {
        animation: em-gratitude-draw linear both;
        animation-timeline: view();
        animation-range: entry 30% entry 100%;
      }

    }

    /* REPLAY UNDERLINE ON HOVER */

    @media (hover: hover) and (pointer: fine) {

      #gratitude .group\\/thanks:hover .em-gratitude-underline {
        animation: em-gratitude-redraw 1.3s ease-out both;
        animation-timeline: auto;
      }

      #gratitude .group\\/thanks:hover .em-gratitude-underline-secondary {
        animation: em-gratitude-redraw 1s ease-out 0.3s both;
        animation-timeline: auto;
      }

    }

    @keyframes em-gratitude-redraw {
      from {
        stroke-dashoffset: 1;
      }

      to {
        stroke-dashoffset: 0;
      }
    }

    /* REDUCED MOTION */

    @media (prefers-reduced-motion: reduce) {

      #gratitude *,
      #gratitude *::before,
      #gratitude *::after {
        animation: none !important;
        transition: none !important;
      }

      #gratitude .em-gratitude-underline,
      #gratitude .em-gratitude-underline-secondary {
        stroke-dashoffset: 0;
      }

      #gratitude .em-gratitude-shine {
        display: none;
      }

    }

  `}</style>

</section>





      {/* ====================================================== */}
{/* 12 — FINAL CTA                                         */}
{/* ====================================================== */}

<section
  id="story-final-cta"
  className="em-story-final-cta relative isolate w-full overflow-hidden py-14 text-white sm:py-16 lg:py-20"
>

  {/* ==================================================== */}
  {/* ANIMATED BACKGROUND                                  */}
  {/* ==================================================== */}

  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden"
  >

    {/* Dark Overlay */}

    <div className="absolute inset-0 bg-gradient-to-r from-[#431407]/60 via-[#431407]/30 to-[#431407]/20" />

    {/* Animated Circles */}

    <div className="em-final-circle-one absolute -right-24 -top-40 h-[420px] w-[420px] rounded-full border-[55px] border-white/[0.09]" />

    <div className="em-final-circle-two absolute -bottom-56 left-[25%] h-[460px] w-[460px] rounded-full border-[60px] border-white/[0.08]" />

    <div className="em-final-circle-three absolute -right-10 bottom-[-100px] h-64 w-64 rounded-full border-[25px] border-white/[0.07]" />

    {/* Moving Glow */}

    <div className="em-final-glow absolute -right-24 top-0 h-[400px] w-[400px] rounded-full bg-amber-300/20 blur-[110px]" />

    {/* Dot Pattern */}

    <div
      className="
        absolute inset-0
        opacity-[0.11]
        [background-image:radial-gradient(circle,white_1px,transparent_1px)]
        [background-size:13px_13px]
      "
    />

    {/* Moving Light Sweep */}

    <div
      className="
        em-final-light
        absolute -inset-y-1/2 -left-1/2
        w-1/3 skew-x-[-25deg]
        bg-gradient-to-r
        from-transparent via-white/[0.07] to-transparent
      "
    />

    {/* Top Border */}

    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-200/70 to-transparent" />

  </div>

  {/* ==================================================== */}
  {/* MAIN CONTENT                                         */}
  {/* ==================================================== */}

  <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

    <div className="grid items-center gap-9 lg:grid-cols-[1fr_auto] lg:gap-16">

      {/* ================================================== */}
      {/* LEFT — CTA CONTENT                                 */}
      {/* ================================================== */}

      <div className="max-w-4xl">

        {/* Section Label */}

        <div className="flex items-center gap-3">

          <span className="h-px w-9 bg-orange-200" />

          <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-orange-100">
            The Journey Continues
          </p>

        </div>

        {/* Main Heading */}

        <h2
          className="
            mt-5
            text-4xl font-extrabold
            leading-[1.08]
            tracking-[-0.045em]
            sm:text-5xl
            lg:text-[60px]
          "
        >
          Every Story Leads

          <span
            className="
              block pb-2
              bg-gradient-to-r
              from-white via-[#fed7aa] to-[#fde68a]
              bg-clip-text text-transparent
            "
          >
            To What Comes Next.
          </span>

        </h2>

        {/* Accent Lines */}

        <div className="mt-3 flex items-center gap-1.5">

          <span className="h-[3px] w-14 rounded-full bg-white" />

          <span className="h-[3px] w-3 rounded-full bg-orange-200" />

          <span className="h-[3px] w-1.5 rounded-full bg-amber-200" />

        </div>

        {/* Description */}

        <p className="mt-6 max-w-2xl text-sm leading-[1.9] text-orange-50 sm:text-base">
          Discover the foundation behind our journey,
          explore the people behind our work, and learn
          more about the vision that continues to move
          EasyMaster forward.
        </p>

      </div>

      {/* ================================================== */}
      {/* RIGHT — CTA BUTTONS                                */}
      {/* ================================================== */}

      <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-[285px] lg:flex-col">

        {/* MEET OUR TEAM */}

        <Link
          href="/company/team"
          className="
            em-final-button
            group relative isolate
            flex flex-1 items-center justify-between
            gap-5 overflow-hidden
            rounded-full
            border border-white
            bg-white
            py-2.5 pl-6 pr-2.5
            text-sm font-extrabold text-orange-800
            shadow-[0_12px_35px_-12px_rgba(67,20,7,0.4)]
            transition-all duration-500
            hover:border-orange-100
            hover:text-white
            hover:shadow-[0_15px_40px_-10px_rgba(67,20,7,0.5)]
            motion-safe:hover:-translate-y-1
            focus-visible:outline focus-visible:outline-2
            focus-visible:outline-offset-4 focus-visible:outline-white
          "
        >

          {/* Hover Background */}

          <span
            aria-hidden="true"
            className="
              absolute inset-0 -z-10
              origin-left scale-x-0
              bg-gradient-to-r
              from-[#9a3412] via-[#c2410c] to-[#ea580c]
              transition-transform duration-500
              ease-out group-hover:scale-x-100
              group-focus-visible:scale-x-100
            "
          />

          <span className="relative">
            Meet Our Team
          </span>

          {/* Icon Circle */}

          <span
            className="
              relative flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-full
              bg-orange-100 text-orange-700
              transition-all duration-500
              group-hover:bg-white
              motion-safe:group-hover:rotate-[-8deg]
              motion-safe:group-hover:scale-105
            "
          >
            <Users size={19} strokeWidth={1.8} />
          </span>

        </Link>

        {/* EXPLORE OUR FOUNDATION */}

        <Link
          href="/company/mission-vision"
          className="
            em-final-button
            group relative isolate
            flex flex-1 items-center justify-between
            gap-5 overflow-hidden
            rounded-full
            border border-white/50
            bg-white/10
            py-2.5 pl-6 pr-2.5
            text-sm font-extrabold text-white
            backdrop-blur-sm
            transition-all duration-500
            hover:border-white
            hover:text-orange-800
            hover:shadow-[0_15px_40px_-10px_rgba(67,20,7,0.4)]
            motion-safe:hover:-translate-y-1
            focus-visible:outline focus-visible:outline-2
            focus-visible:outline-offset-4 focus-visible:outline-white
          "
        >

          {/* Hover Background */}

          <span
            aria-hidden="true"
            className="
              absolute inset-0 -z-10
              origin-left scale-x-0
              bg-white
              transition-transform duration-500
              ease-out group-hover:scale-x-100
              group-focus-visible:scale-x-100
            "
          />

          <span className="relative">
            Explore Our Foundation
          </span>

          {/* Icon Circle */}

          <span
            className="
              relative flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-full
              border border-white/35
              bg-white/15 text-white
              transition-all duration-500
              group-hover:border-orange-200
              group-hover:bg-orange-100
              group-hover:text-orange-700
              group-focus-visible:bg-orange-100
              group-focus-visible:text-orange-700
            "
          >
            <Compass
              size={20}
              strokeWidth={1.8}
              className="transition-transform duration-700 motion-safe:group-hover:rotate-45"
            />
          </span>

        </Link>

      </div>

    </div>

    {/* ==================================================== */}
    {/* BOTTOM CLOSING DETAIL                                */}
    {/* ==================================================== */}

    <div className="group/closing mt-10 flex items-center gap-4 sm:mt-12 lg:mt-14">

      <div className="relative h-px flex-1 overflow-hidden bg-white/25">

        <span
          className="
            absolute inset-y-0 right-0
            w-0 bg-white/80
            transition-all duration-1000
            group-hover/closing:w-full
          "
        />

      </div>

      <p
        className="
          text-center text-[9px]
          font-bold uppercase
          tracking-[0.16em]
          text-orange-100
          sm:text-[10px]
          sm:tracking-[0.22em]
        "
      >
        Creativity · Determination · Progress
      </p>

      <div className="relative h-px flex-1 overflow-hidden bg-white/25">

        <span
          className="
            absolute inset-y-0 left-0
            w-0 bg-white/80
            transition-all duration-1000
            group-hover/closing:w-full
          "
        />

      </div>

    </div>

  </div>

  {/* ====================================================== */}
  {/* ANIMATION STYLES                                       */}
  {/* ====================================================== */}

  <style>{`

    /* ANIMATED ORANGE GRADIENT */

    #story-final-cta {
      background-image: linear-gradient(
        120deg,
        #9a3412,
        #c2410c,
        #ea580c,
        #f97316,
        #d97706,
        #c2410c
      );

      background-size: 400% 400%;

      animation:
        em-final-gradient
        16s
        ease-in-out
        infinite;
    }

    @keyframes em-final-gradient {
      0%, 100% {
        background-position: 0% 50%;
      }

      50% {
        background-position: 100% 50%;
      }
    }


    /* FLOATING CIRCLES */

    #story-final-cta .em-final-circle-one {
      animation: em-final-circle-one 14s ease-in-out infinite;
    }

    @keyframes em-final-circle-one {
      0%, 100% {
        transform: translate(0, 0) scale(1);
      }

      50% {
        transform: translate(-35px, 35px) scale(1.12);
      }
    }

    #story-final-cta .em-final-circle-two {
      animation: em-final-circle-two 18s ease-in-out infinite;
    }

    @keyframes em-final-circle-two {
      0%, 100% {
        transform: translate(0, 0) scale(1);
      }

      50% {
        transform: translate(45px, -25px) scale(0.92);
      }
    }

    #story-final-cta .em-final-circle-three {
      animation: em-final-circle-three 12s ease-in-out infinite;
    }

    @keyframes em-final-circle-three {
      0%, 100% {
        transform: translateY(0) scale(1);
      }

      50% {
        transform: translateY(-25px) scale(1.1);
      }
    }


    /* MOVING GLOW */

    #story-final-cta .em-final-glow {
      animation: em-final-glow 12s ease-in-out infinite alternate;
    }

    @keyframes em-final-glow {
      from {
        transform: translate(0, 0);
        opacity: 0.5;
      }

      to {
        transform: translate(-220px, 70px);
        opacity: 1;
      }
    }


    /* BACKGROUND LIGHT SWEEP */

    #story-final-cta .em-final-light {
      animation: em-final-light 10s ease-in-out infinite;
    }

    @keyframes em-final-light {
      0% {
        transform: translateX(0) skewX(-25deg);
        opacity: 0;
      }

      10% {
        opacity: 1;
      }

      45% {
        opacity: 1;
      }

      65%, 100% {
        transform: translateX(600%) skewX(-25deg);
        opacity: 0;
      }
    }


    /* KEYBOARD FOCUS */

    #story-final-cta .em-final-button:first-child:focus-visible {
      color: white;
    }

    #story-final-cta .em-final-button:last-child:focus-visible {
      color: #9a3412;
    }


    /* REDUCED MOTION */

    @media (prefers-reduced-motion: reduce) {

      #story-final-cta,
      #story-final-cta *,
      #story-final-cta *::before,
      #story-final-cta *::after {
        animation: none !important;
        transition: none !important;
      }

      #story-final-cta .em-final-light {
        display: none;
      }

    }

  `}</style>

</section>

      {/* ====================================================== */}
      {/* PAGE ANIMATIONS                                        */}
      {/* ====================================================== */}

      <style>{`
        @keyframes emStoryGradient {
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

        @keyframes emStoryCircleOne {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }

          50% {
            transform: translate(-30px, 28px) scale(1.08);
          }
        }

        @keyframes emStoryCircleTwo {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }

          50% {
            transform: translate(38px, -25px) scale(0.94);
          }
        }

        .em-story-cta {
          animation: emStoryGradient 18s ease-in-out infinite;
        }

        .em-story-circle-one {
          animation: emStoryCircleOne 18s ease-in-out infinite;
        }

        .em-story-circle-two {
          animation: emStoryCircleTwo 20s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .em-story-cta,
          .em-story-circle-one,
          .em-story-circle-two {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
