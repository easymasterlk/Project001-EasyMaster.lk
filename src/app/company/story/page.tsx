// // // // // import Link from "next/link";
// // // // // import {
// // // // //   ArrowRight,
// // // // //   BookOpen,
// // // // //   Code2,
// // // // //   Compass,
// // // // //   Layers3,
// // // // //   Lightbulb,
// // // // //   MoveUpRight,
// // // // //   RefreshCw,
// // // // //   Sparkles,
// // // // //   Target,
// // // // //   Users,
// // // // // } from "lucide-react";

// // // // // /* ============================================================ */
// // // // // /* DATA                                                         */
// // // // // /* ============================================================ */

// // // // // const earlyJourney = [
// // // // //   {
// // // // //     number: "01",
// // // // //     title: "Learning",
// // // // //     description:
// // // // //       "Exploring new technologies, tools, and approaches helped strengthen our technical foundation.",
// // // // //     icon: BookOpen,
// // // // //   },
// // // // //   {
// // // // //     number: "02",
// // // // //     title: "Experimenting",
// // // // //     description:
// // // // //       "Ideas became prototypes, prototypes became projects, and each result showed us something we could improve.",
// // // // //     icon: Lightbulb,
// // // // //   },
// // // // //   {
// // // // //     number: "03",
// // // // //     title: "Collaborating",
// // // // //     description:
// // // // //       "Working with different people and perspectives taught us that strong solutions rarely come from technology alone.",
// // // // //     icon: Users,
// // // // //   },
// // // // //   {
// // // // //     number: "04",
// // // // //     title: "Improving",
// // // // //     description:
// // // // //       "Feedback, mistakes, challenges, and experience gradually shaped a more thoughtful way of working.",
// // // // //     icon: RefreshCw,
// // // // //   },
// // // // // ];

// // // // // const journeySteps = [
// // // // //   {
// // // // //     number: "01",
// // // // //     label: "The First Step",
// // // // //     title: "An Idea Begins to Take Shape",
// // // // //     description:
// // // // //       "The idea behind EasyMaster began through learning, experimentation, and the desire to turn digital ideas into working solutions.",
// // // // //   },
// // // // //   {
// // // // //     number: "02",
// // // // //     label: "Building Experience",
// // // // //     title: "Learning Through Real Work",
// // // // //     description:
// // // // //       "New projects created opportunities to strengthen our skills across software development, design, problem-solving, and collaboration.",
// // // // //   },
// // // // //   {
// // // // //     number: "03",
// // // // //     label: "Expanding Our Thinking",
// // // // //     title: "Looking Beyond Functionality",
// // // // //     description:
// // // // //       "Our focus began moving beyond simply building features toward creating solutions with stronger usability, purpose, and long-term value.",
// // // // //   },
// // // // //   {
// // // // //     number: "04",
// // // // //     label: "Growing Together",
// // // // //     title: "Collaboration Becomes Part of the Journey",
// // // // //     description:
// // // // //       "Different skills, ideas, and perspectives became increasingly important in shaping better decisions and stronger outcomes.",
// // // // //   },
// // // // //   {
// // // // //     number: "05",
// // // // //     label: "Today",
// // // // //     title: "Continuing Forward",
// // // // //     description:
// // // // //       "EasyMaster continues to learn, build, and evolve while exploring new ways technology can create meaningful digital experiences.",
// // // // //   },
// // // // // ];

// // // // // const lessons = [
// // // // //   {
// // // // //     number: "01",
// // // // //     title: "Start With Understanding",
// // // // //     description:
// // // // //       "Good solutions begin by understanding the real need before deciding what to build.",
// // // // //     icon: Target,
// // // // //   },
// // // // //   {
// // // // //     number: "02",
// // // // //     title: "Keep Things Clear",
// // // // //     description:
// // // // //       "Complex technology becomes more valuable when the experience around it remains understandable and practical.",
// // // // //     icon: Layers3,
// // // // //   },
// // // // //   {
// // // // //     number: "03",
// // // // //     title: "Build Together",
// // // // //     description:
// // // // //       "Open communication and collaboration often lead to stronger ideas and better decisions.",
// // // // //     icon: Users,
// // // // //   },
// // // // //   {
// // // // //     number: "04",
// // // // //     title: "Never Stop Improving",
// // // // //     description:
// // // // //       "Every finished project creates new knowledge that can make the next one better.",
// // // // //     icon: RefreshCw,
// // // // //   },
// // // // // ];

// // // // // /* ============================================================ */
// // // // // /* PAGE                                                         */
// // // // // /* ============================================================ */

// // // // // export default function OurStoryPage() {
// // // // //   return (
// // // // //     <main className="overflow-hidden bg-white text-slate-950">
// // // // //       {/* ====================================================== */}
// // // // //       {/* 01 — HERO                                              */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative overflow-hidden px-6 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-24 lg:pt-40">
// // // // //         {/* background */}
// // // // //         <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-orange-50 via-white to-white" />

// // // // //         <div className="pointer-events-none absolute -right-32 -top-20 h-[430px] w-[430px] rounded-full border-[70px] border-orange-100/70" />
// // // // //         <div className="pointer-events-none absolute -left-40 top-1/2 h-[340px] w-[340px] rounded-full border-[55px] border-amber-100/50" />

// // // // //         <div className="relative mx-auto max-w-7xl">
// // // // //           <div className="grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
// // // // //             <div>
// // // // //               <div className="mb-6 inline-flex items-center gap-3">
// // // // //                 <span className="h-[3px] w-10 rounded-full bg-orange-500" />

// // // // //                 <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-500">
// // // // //                   Our Story
// // // // //                 </p>
// // // // //               </div>

// // // // //               <h1 className="max-w-5xl text-5xl font-extrabold leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[82px]">
// // // // //                 Every Journey Starts
// // // // //                 <span className="block text-orange-500">
// // // // //                   With a Reason to Begin.
// // // // //                 </span>
// // // // //               </h1>

// // // // //               <p className="mt-8 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
// // // // //                 EasyMaster began with a simple belief: technology should make
// // // // //                 ideas easier to realize, challenges easier to solve, and
// // // // //                 digital experiences more meaningful.
// // // // //               </p>
// // // // //             </div>

// // // // //             <div className="lg:pb-2">
// // // // //               <div className="border-l-2 border-orange-500 pl-6">
// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   What started as a willingness to learn, experiment, and build
// // // // //                   has continued to grow into a journey shaped by creativity,
// // // // //                   collaboration, and purposeful technology.
// // // // //                 </p>
// // // // //               </div>

// // // // //               <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
// // // // //                 From an idea to an evolving digital journey.
// // // // //               </p>
// // // // //             </div>
// // // // //           </div>

// // // // //           <div className="mt-16 h-px w-full bg-gradient-to-r from-orange-500 via-orange-200 to-transparent" />
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 02 — THE BEGINNING                                     */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="mx-auto max-w-7xl">
// // // // //           <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
// // // // //             {/* LEFT */}
// // // // //             <div>
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
// // // // //                 Where It Started
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 It Started With
// // // // //                 <span className="block text-orange-500">Curiosity.</span>
// // // // //               </h2>

// // // // //               <div className="mt-7 flex items-center gap-3">
// // // // //                 <div className="h-[3px] w-14 rounded-full bg-orange-500" />
// // // // //                 <div className="h-px w-24 bg-orange-200" />
// // // // //               </div>
// // // // //             </div>

// // // // //             {/* RIGHT */}
// // // // //             <div className="grid gap-8 sm:grid-cols-2">
// // // // //               <div>
// // // // //                 <span className="text-[72px] font-black leading-none tracking-[-0.08em] text-orange-500/10">
// // // // //                   01
// // // // //                 </span>

// // // // //                 <p className="mt-4 text-base leading-8 text-slate-600">
// // // // //                   EasyMaster was not built around the idea of simply creating
// // // // //                   software. It grew from curiosity — the desire to understand
// // // // //                   how technology works, how digital products are built, and how
// // // // //                   those skills can be used to solve real problems.
// // // // //                 </p>
// // // // //               </div>

// // // // //               <div className="pt-8 sm:pt-20">
// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   Early experiences gave us opportunities to experiment, learn
// // // // //                   through challenges, and turn small ideas into working
// // // // //                   solutions. Each project became another opportunity to improve
// // // // //                   the way we think, design, communicate, and build.
// // // // //                 </p>

// // // // //                 <div className="mt-7 border-l-[3px] border-orange-500 bg-orange-50 px-5 py-5">
// // // // //                   <p className="text-sm font-semibold leading-7 text-slate-800">
// // // // //                     The beginning was never about having everything figured
// // // // //                     out. It was about being willing to start, learn, and keep
// // // // //                     moving forward.
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 03 — WHY WE BEGAN                                      */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative bg-slate-950 px-6 py-16 text-white sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-orange-500/10 to-transparent" />

// // // // //         <div className="relative mx-auto max-w-7xl">
// // // // //           <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
// // // // //             <div>
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl lg:text-[34px]">
// // // // //                 Why We Began
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl lg:text-[58px]">
// // // // //                 Technology Should Feel
// // // // //                 <span className="block text-orange-400">
// // // // //                   Useful. Clear. Human.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300">
// // // // //                 Technology can be powerful, but its real value comes from how
// // // // //                 well it serves people. That idea became an important part of
// // // // //                 the way EasyMaster approaches digital work.
// // // // //               </p>

// // // // //               <p className="mt-4 max-w-2xl text-base leading-8 text-slate-400">
// // // // //                 Instead of focusing only on features or technical complexity,
// // // // //                 we aim to understand the purpose behind a project — the problem
// // // // //                 it should solve, the people it should support, and the
// // // // //                 experience it should create.
// // // // //               </p>
// // // // //             </div>

// // // // //             <div className="relative border-y border-white/15 py-10">
// // // // //               <Sparkles
// // // // //                 size={34}
// // // // //                 strokeWidth={1.5}
// // // // //                 className="text-orange-400"
// // // // //               />

// // // // //               <blockquote className="mt-7 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-white sm:text-4xl">
// // // // //                 “Build technology around purpose, not technology for its own
// // // // //                 sake.”
// // // // //               </blockquote>

// // // // //               <div className="mt-8 h-[3px] w-20 bg-orange-500" />
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 04 — EARLY JOURNEY                                     */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="mx-auto max-w-7xl">
// // // // //           <div className="max-w-3xl">
// // // // //             <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
// // // // //               The Early Journey
// // // // //             </p>

// // // // //             <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //               Every Project Became
// // // // //               <span className="block text-orange-500">A New Lesson.</span>
// // // // //             </h2>

// // // // //             <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
// // // // //               Our early journey was shaped by experimentation, collaboration,
// // // // //               and continuous learning.
// // // // //             </p>
// // // // //           </div>

// // // // //           <div className="mt-12 grid gap-px overflow-hidden border border-orange-100 bg-orange-100 sm:grid-cols-2 lg:grid-cols-4">
// // // // //             {earlyJourney.map((item) => {
// // // // //               const Icon = item.icon;

// // // // //               return (
// // // // //                 <div
// // // // //                   key={item.title}
// // // // //                   className="group relative min-h-[320px] bg-white p-7 transition-colors duration-500 hover:bg-orange-50"
// // // // //                 >
// // // // //                   <div className="flex items-start justify-between">
// // // // //                     <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white transition-transform duration-300 group-hover:scale-110">
// // // // //                       <Icon size={20} strokeWidth={1.8} />
// // // // //                     </div>

// // // // //                     <span className="text-sm font-black text-orange-300">
// // // // //                       {item.number}
// // // // //                     </span>
// // // // //                   </div>

// // // // //                   <div className="mt-16">
// // // // //                     <h3 className="text-2xl font-extrabold tracking-[-0.035em] text-slate-950">
// // // // //                       {item.title}
// // // // //                     </h3>

// // // // //                     <p className="mt-4 text-sm leading-7 text-slate-600">
// // // // //                       {item.description}
// // // // //                     </p>
// // // // //                   </div>

// // // // //                   <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-orange-500 transition-all duration-500 group-hover:w-full" />
// // // // //                 </div>
// // // // //               );
// // // // //             })}
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 05 — JOURNEY / MILESTONES                              */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative overflow-hidden bg-orange-50/60 px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="mx-auto max-w-7xl">
// // // // //           <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
// // // // //             {/* LEFT */}
// // // // //             <div className="lg:sticky lg:top-28 lg:self-start">
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
// // // // //                 Our Journey
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 Built Step
// // // // //                 <span className="block text-orange-500">by Step.</span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
// // // // //                 EasyMaster continues to evolve through the experiences,
// // // // //                 projects, challenges, and opportunities that shape our
// // // // //                 direction.
// // // // //               </p>

// // // // //               <div className="mt-7 flex items-center gap-3">
// // // // //                 <div className="h-[3px] w-14 bg-orange-500" />
// // // // //                 <div className="h-px w-24 bg-orange-200" />
// // // // //               </div>
// // // // //             </div>

// // // // //             {/* RIGHT */}
// // // // //             <div>
// // // // //               {journeySteps.map((step, index) => (
// // // // //                 <div
// // // // //                   key={step.number}
// // // // //                   className="group relative grid gap-5 border-b border-orange-200 py-8 first:pt-0 sm:grid-cols-[86px_1fr]"
// // // // //                 >
// // // // //                   <div>
// // // // //                     <span className="text-[44px] font-black tracking-[-0.07em] text-orange-500/25 transition-colors duration-300 group-hover:text-orange-500">
// // // // //                       {step.number}
// // // // //                     </span>
// // // // //                   </div>

// // // // //                   <div className="relative">
// // // // //                     <p className="text-[10px] font-black uppercase tracking-[0.22em] text-orange-500">
// // // // //                       {step.label}
// // // // //                     </p>

// // // // //                     <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.035em] text-slate-950">
// // // // //                       {step.title}
// // // // //                     </h3>

// // // // //                     <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
// // // // //                       {step.description}
// // // // //                     </p>

// // // // //                     <div className="mt-5 h-[2px] w-8 bg-orange-300 transition-all duration-500 group-hover:w-20 group-hover:bg-orange-500" />
// // // // //                   </div>

// // // // //                   {index !== journeySteps.length - 1 && (
// // // // //                     <div className="absolute bottom-[-1px] right-0 h-px w-0 bg-orange-500 transition-all duration-700 group-hover:w-full" />
// // // // //                   )}
// // // // //                 </div>
// // // // //               ))}
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 06 — TURNING POINT                                     */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="mx-auto max-w-7xl">
// // // // //           <div className="grid overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
// // // // //             {/* LEFT ORANGE */}
// // // // //             <div className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-orange-500 to-amber-400 p-8 text-white sm:p-10 lg:p-14">
// // // // //               <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-[35px] border-white/10" />

// // // // //               <Compass size={36} strokeWidth={1.5} />

// // // // //               <p className="mt-16 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
// // // // //                 A Growing Direction
// // // // //               </p>

// // // // //               <h2 className="mt-4 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl">
// // // // //                 We Stopped Seeing Projects
// // // // //                 <span className="block text-white/75">
// // // // //                   As Just Projects.
// // // // //                 </span>
// // // // //               </h2>
// // // // //             </div>

// // // // //             {/* RIGHT */}
// // // // //             <div className="border border-l-0 border-orange-100 bg-white p-8 sm:p-10 lg:p-14">
// // // // //               <p className="text-base leading-8 text-slate-600">
// // // // //                 As our experience grew, so did our perspective. A project was
// // // // //                 no longer simply a collection of screens, features, or lines
// // // // //                 of code.
// // // // //               </p>

// // // // //               <p className="mt-5 text-base leading-8 text-slate-600">
// // // // //                 We began looking more closely at the complete experience — why
// // // // //                 something should exist, who it is for, how people will interact
// // // // //                 with it, and how it can continue to improve after its first
// // // // //                 release.
// // // // //               </p>

// // // // //               <p className="mt-5 text-base leading-8 text-slate-600">
// // // // //                 That shift helped shape the direction EasyMaster follows today:
// // // // //                 combining technology, design, communication, and
// // // // //                 problem-solving around meaningful outcomes.
// // // // //               </p>

// // // // //               <div className="mt-10 flex items-center gap-4">
// // // // //                 <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-orange-600">
// // // // //                   <MoveUpRight size={19} />
// // // // //                 </div>

// // // // //                 <p className="max-w-sm text-sm font-bold leading-6 text-slate-900">
// // // // //                   From building features to building meaningful digital
// // // // //                   experiences.
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 07 — WHAT SHAPED US                                    */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="mx-auto max-w-7xl">
// // // // //           <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
// // // // //             <div>
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
// // // // //                 What Shaped Us
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 Our Story Is Also
// // // // //                 <span className="block text-orange-500">
// // // // //                   A Story of Learning.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
// // // // //                 The lessons we gained along the way continue to influence how
// // // // //                 we approach new work today.
// // // // //               </p>
// // // // //             </div>

// // // // //             <div className="grid gap-4 sm:grid-cols-2">
// // // // //               {lessons.map((lesson, index) => {
// // // // //                 const Icon = lesson.icon;

// // // // //                 const shades = [
// // // // //                   "bg-[#fff1e8]",
// // // // //                   "bg-[#fff5eb]",
// // // // //                   "bg-[#fff8ef]",
// // // // //                   "bg-[#fff9e9]",
// // // // //                 ];

// // // // //                 return (
// // // // //                   <div
// // // // //                     key={lesson.title}
// // // // //                     className={`group relative overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1 ${
// // // // //                       shades[index]
// // // // //                     }`}
// // // // //                     style={{
// // // // //                       clipPath:
// // // // //                         index % 2 === 0
// // // // //                           ? "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)"
// // // // //                           : "polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)",
// // // // //                     }}
// // // // //                   >
// // // // //                     <div className="flex items-center justify-between">
// // // // //                       <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-white">
// // // // //                         <Icon size={18} strokeWidth={1.8} />
// // // // //                       </div>

// // // // //                       <span className="text-3xl font-black tracking-[-0.06em] text-orange-500/15">
// // // // //                         {lesson.number}
// // // // //                       </span>
// // // // //                     </div>

// // // // //                     <h3 className="mt-8 text-xl font-extrabold tracking-[-0.03em] text-slate-950">
// // // // //                       {lesson.title}
// // // // //                     </h3>

// // // // //                     <p className="mt-3 text-sm leading-7 text-slate-600">
// // // // //                       {lesson.description}
// // // // //                     </p>

// // // // //                     <div className="mt-6 h-[3px] w-8 bg-orange-400 transition-all duration-500 group-hover:w-16" />
// // // // //                   </div>
// // // // //                 );
// // // // //               })}
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 08 — EASYMASTER TODAY                                  */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="bg-slate-950 px-6 py-16 text-white sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="mx-auto max-w-7xl">
// // // // //           <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
// // // // //             <div>
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl lg:text-[34px]">
// // // // //                 EasyMaster Today
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 Still Learning.
// // // // //                 <span className="block text-orange-400">Still Building.</span>
// // // // //                 Still Growing.
// // // // //               </h2>
// // // // //             </div>

// // // // //             <div>
// // // // //               <p className="text-base leading-8 text-slate-300">
// // // // //                 Today, EasyMaster represents an evolving approach to digital
// // // // //                 problem-solving. We bring together technology, design,
// // // // //                 creativity, and continuous learning to explore practical ways
// // // // //                 of turning ideas into useful digital solutions.
// // // // //               </p>

// // // // //               <p className="mt-4 text-base leading-8 text-slate-400">
// // // // //                 Our journey has given us stronger foundations, but we still
// // // // //                 approach new work with curiosity. Every client, collaboration,
// // // // //                 challenge, and project brings something new to understand.
// // // // //               </p>

// // // // //               <div className="mt-8 border-l-[3px] border-orange-500 pl-5">
// // // // //                 <p className="text-lg font-bold leading-8 text-white">
// // // // //                   Growth, for us, is not simply becoming bigger. It is becoming
// // // // //                   better at the work we choose to do.
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 09 — NEXT CHAPTER                                      */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="pointer-events-none absolute right-0 top-1/2 h-[430px] w-[430px] -translate-y-1/2 rounded-full bg-orange-100/50 blur-[120px]" />

// // // // //         <div className="relative mx-auto max-w-7xl">
// // // // //           <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
// // // // //             <div>
// // // // //               <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white">
// // // // //                 <ArrowRight size={22} />
// // // // //               </div>

// // // // //               <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
// // // // //                 What Comes Next
// // // // //               </p>
// // // // //             </div>

// // // // //             <div>
// // // // //               <h2 className="text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[64px]">
// // // // //                 The Story Is
// // // // //                 <span className="block text-orange-500">
// // // // //                   Still Being Written.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <div className="mt-8 grid gap-8 sm:grid-cols-2">
// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   We see the future of EasyMaster as an opportunity to keep
// // // // //                   expanding what we can create, the problems we can help solve,
// // // // //                   and the people we can work with.
// // // // //                 </p>

// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   That means continuing to strengthen our skills, explore
// // // // //                   emerging technologies, improve our processes, and build
// // // // //                   relationships based on trust and shared progress.
// // // // //                 </p>
// // // // //               </div>

// // // // //               <p className="mt-8 max-w-3xl border-t border-orange-200 pt-7 text-lg font-bold leading-8 text-slate-900">
// // // // //                 The next chapter begins with what we choose to build today.
// // // // //               </p>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* FINAL CTA                                              */}
// // // // //       {/* ====================================================== */}

// // // // //       <section
// // // // //         className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden px-6 py-20 text-white sm:px-8 lg:px-12 lg:py-24"
// // // // //         style={{
// // // // //           backgroundImage:
// // // // //             "linear-gradient(120deg, #c2410c, #ea580c, #f97316, #fb923c, #f59e0b)",
// // // // //         }}
// // // // //       >
// // // // //         <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[48px] border-white/10" />
// // // // //         <div className="pointer-events-none absolute -bottom-40 left-[20%] h-96 w-96 rounded-full border-[55px] border-white/10" />

// // // // //         <div className="relative mx-auto max-w-7xl">
// // // // //           <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
// // // // //             <div className="max-w-4xl">
// // // // //               <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
// // // // //                 The Journey Continues
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">
// // // // //                 Our Story Has Brought Us Here.
// // // // //                 <span className="block text-white/75">
// // // // //                   The Next Chapter Starts Now.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-2xl text-base leading-8 text-white/85">
// // // // //                 Explore the people behind EasyMaster, discover what guides our
// // // // //                 work, or start a conversation about something we can build
// // // // //                 together.
// // // // //               </p>
// // // // //             </div>

// // // // //             <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
// // // // //               <Link
// // // // //                 href="/company/team"
// // // // //                 className="group inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-orange-600 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50"
// // // // //               >
// // // // //                 Meet Our Team
// // // // //                 <ArrowRight
// // // // //                   size={17}
// // // // //                   className="transition-transform duration-300 group-hover:translate-x-1"
// // // // //                 />
// // // // //               </Link>

// // // // //               <Link
// // // // //                 href="/company/about"
// // // // //                 className="inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
// // // // //               >
// // // // //                 Explore Our Culture
// // // // //                 <Compass size={17} />
// // // // //               </Link>
// // // // //             </div>
// // // // //           </div>

// // // // //           <div className="mt-14 flex items-center gap-4">
// // // // //             <div className="h-px flex-1 bg-white/25" />

// // // // //             <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
// // // // //               Learn • Build • Grow • Continue
// // // // //             </p>

// // // // //             <div className="h-px flex-1 bg-white/25" />
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>
// // // // //     </main>
// // // // //   );
// // // // // }






// // // // // import Link from "next/link";
// // // // // import {
// // // // //   ArrowRight,
// // // // //   BookOpen,
// // // // //   Code2,
// // // // //   Compass,
// // // // //   Flag,
// // // // //   Layers3,
// // // // //   Lightbulb,
// // // // //   MoveUpRight,
// // // // //   Rocket,
// // // // //   Sparkles,
// // // // //   Target,
// // // // //   Users,
// // // // // } from "lucide-react";

// // // // // /* ============================================================ */
// // // // // /* JOURNEY DATA                                                 */
// // // // // /* ============================================================ */

// // // // // const milestones = [
// // // // //   {
// // // // //     year: "2022",
// // // // //     title: "Where It Started",
// // // // //     description:
// // // // //       "The first step began with curiosity, experimentation, and the determination to turn ideas into working digital solutions.",
// // // // //     icon: Lightbulb,
// // // // //     side: "right",
// // // // //     tone: "from-[#c2410c] via-[#ea580c] to-[#f97316]",
// // // // //   },
// // // // //   {
// // // // //     year: "2023",
// // // // //     title: "Growing Through Creativity",
// // // // //     description:
// // // // //       "Creative thinking became an important part of how we explored problems, shaped ideas, and approached new opportunities.",
// // // // //     icon: Sparkles,
// // // // //     side: "left",
// // // // //     tone: "from-[#ea580c] via-[#f97316] to-[#fb923c]",
// // // // //   },
// // // // //   {
// // // // //     year: "2024",
// // // // //     title: "Entering the Digital World",
// // // // //     description:
// // // // //       "Our experience expanded through digital projects that strengthened our understanding of technology, design, and user experience.",
// // // // //     icon: Code2,
// // // // //     side: "right",
// // // // //     tone: "from-[#f97316] via-[#fb923c] to-[#f59e0b]",
// // // // //   },
// // // // //   {
// // // // //     year: "2025",
// // // // //     title: "Expanding Our Capabilities",
// // // // //     description:
// // // // //       "New challenges pushed us to strengthen our skills, improve our processes, and think beyond individual project requirements.",
// // // // //     icon: Layers3,
// // // // //     side: "left",
// // // // //     tone: "from-[#fb923c] via-[#f59e0b] to-[#fbbf24]",
// // // // //   },
// // // // //   {
// // // // //     year: "2026",
// // // // //     title: "The Beginning of Something Bigger",
// // // // //     description:
// // // // //       "The journey continues with a clearer direction, stronger foundations, and a growing vision for what EasyMaster can become.",
// // // // //     icon: Rocket,
// // // // //     side: "right",
// // // // //     tone: "from-[#f97316] via-[#f59e0b] to-[#fbbf24]",
// // // // //   },
// // // // // ];

// // // // // /* ============================================================ */
// // // // // /* PAGE                                                         */
// // // // // /* ============================================================ */

// // // // // export default function OurStoryPage() {
// // // // //   return (
// // // // //     <main className="overflow-hidden bg-white text-slate-950">

// // // // //       {/* ====================================================== */}
// // // // //       {/* 01 — HERO                                              */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative overflow-hidden px-6 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-24 lg:pt-40">
// // // // //         <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-orange-50 via-white to-white" />

// // // // //         <div className="pointer-events-none absolute -right-32 top-10 h-[430px] w-[430px] rounded-full border-[70px] border-orange-100/60" />

// // // // //         <div className="pointer-events-none absolute -left-52 top-[55%] h-[380px] w-[380px] rounded-full bg-orange-100/40 blur-[100px]" />

// // // // //         <div className="relative mx-auto max-w-7xl">
// // // // //           <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

// // // // //             {/* LEFT */}
// // // // //             <div>
// // // // //               <div className="flex items-center gap-3">
// // // // //                 <span className="h-[3px] w-10 bg-orange-500" />

// // // // //                 <p className="text-xs font-black uppercase tracking-[0.24em] text-orange-500">
// // // // //                   Our Story
// // // // //                 </p>
// // // // //               </div>

// // // // //               <h1 className="mt-6 max-w-5xl text-5xl font-extrabold leading-[0.96] tracking-[-0.055em] sm:text-6xl lg:text-[82px]">
// // // // //                 Built Through
// // // // //                 <span className="block text-orange-500">
// // // // //                   Every Step Forward.
// // // // //                 </span>
// // // // //               </h1>

// // // // //               <p className="mt-8 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
// // // // //                 EasyMaster&apos;s story is a journey of learning, creativity,
// // // // //                 experimentation, and continuous progress — shaped one project,
// // // // //                 one challenge, and one experience at a time.
// // // // //               </p>
// // // // //             </div>

// // // // //             {/* RIGHT */}
// // // // //             <div className="relative lg:pb-2">
// // // // //               <div
// // // // //                 className="
// // // // //                   relative
// // // // //                   overflow-hidden
// // // // //                   bg-slate-950
// // // // //                   px-7
// // // // //                   py-8
// // // // //                   text-white
// // // // //                   sm:px-8
// // // // //                 "
// // // // //                 style={{
// // // // //                   clipPath:
// // // // //                     "polygon(0 0, calc(100% - 42px) 0, 100% 42px, 100% 100%, 0 100%)",
// // // // //                 }}
// // // // //               >
// // // // //                 <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-400">
// // // // //                   The Journey
// // // // //                 </p>

// // // // //                 <div className="mt-6 flex items-end justify-between gap-6">
// // // // //                   <div>
// // // // //                     <p className="text-5xl font-black tracking-[-0.06em]">
// // // // //                       2022
// // // // //                     </p>

// // // // //                     <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
// // // // //                       Starting Point
// // // // //                     </p>
// // // // //                   </div>

// // // // //                   <ArrowRight
// // // // //                     size={32}
// // // // //                     strokeWidth={1.4}
// // // // //                     className="mb-3 text-orange-400"
// // // // //                   />

// // // // //                   <div className="text-right">
// // // // //                     <p className="text-5xl font-black tracking-[-0.06em] text-orange-400">
// // // // //                       Now
// // // // //                     </p>

// // // // //                     <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
// // // // //                       Still Moving
// // // // //                     </p>
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div className="mt-8 h-[3px] w-full bg-slate-800">
// // // // //                   <div className="h-full w-[82%] bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400" />
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>

// // // // //           <div className="mt-16 flex items-center gap-4">
// // // // //             <div className="h-px flex-1 bg-orange-200" />

// // // // //             <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-500">
// // // // //               Build • Learn • Grow
// // // // //             </p>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 02 — WHERE IT BEGAN                                    */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="mx-auto max-w-7xl">
// // // // //           <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

// // // // //             {/* LEFT */}
// // // // //             <div>
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // // // //                 Where It Began
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 Every Big Journey
// // // // //                 <span className="block text-orange-500">
// // // // //                   Begins Small.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <div className="mt-7 flex items-center gap-3">
// // // // //                 <div className="h-[3px] w-14 bg-orange-500" />
// // // // //                 <div className="h-px w-24 bg-orange-200" />
// // // // //               </div>
// // // // //             </div>

// // // // //             {/* RIGHT */}
// // // // //             <div className="relative border-t-2 border-slate-950 pt-8">
// // // // //               <span className="pointer-events-none absolute -top-5 right-0 text-[120px] font-black leading-none tracking-[-0.08em] text-orange-500/[0.06]">
// // // // //                 01
// // // // //               </span>

// // // // //               <div className="relative grid gap-8 sm:grid-cols-2">
// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   EasyMaster began with curiosity and a willingness to explore
// // // // //                   what could be created through technology. The early stage was
// // // // //                   less about having every answer and more about being willing
// // // // //                   to learn by building.
// // // // //                 </p>

// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   Small experiments gradually became meaningful projects.
// // // // //                   Challenges became lessons, and each experience helped shape
// // // // //                   a clearer understanding of how technology, design, and
// // // // //                   problem-solving could work together.
// // // // //                 </p>
// // // // //               </div>

// // // // //               <div className="mt-8 border-l-[3px] border-orange-500 bg-orange-50 px-6 py-5">
// // // // //                 <p className="text-sm font-bold leading-7 text-slate-800">
// // // // //                   The first step was not about knowing exactly where the road
// // // // //                   would lead. It was simply about being willing to start.
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 03 — THE ROAD / JOURNEY                                */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative overflow-hidden bg-[#fafafa] px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
// // // // //         <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[500px] -translate-x-1/2 bg-orange-100/30 blur-[150px]" />

// // // // //         <div className="relative mx-auto max-w-7xl">

// // // // //           {/* HEADER */}
// // // // //           <div className="mx-auto max-w-3xl text-center">
// // // // //             <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // // // //               The Road So Far
// // // // //             </p>

// // // // //             <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[60px]">
// // // // //               One Journey.
// // // // //               <span className="block text-orange-500">
// // // // //                 Many Turning Points.
// // // // //               </span>
// // // // //             </h2>

// // // // //             <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
// // // // //               Each stage added something new to the journey — new skills,
// // // // //               stronger thinking, wider possibilities, and a clearer direction.
// // // // //             </p>
// // // // //           </div>

// // // // //           {/* ================================================== */}
// // // // //           {/* DESKTOP ROAD                                       */}
// // // // //           {/* ================================================== */}

// // // // //           <div className="relative mt-20 hidden min-h-[1180px] lg:block">

// // // // //             {/* ROAD SVG */}
// // // // //             <svg
// // // // //               viewBox="0 0 1000 1180"
// // // // //               className="pointer-events-none absolute left-1/2 top-0 h-full w-[760px] -translate-x-1/2"
// // // // //               fill="none"
// // // // //               preserveAspectRatio="none"
// // // // //             >
// // // // //               {/* ROAD */}
// // // // //               <path
// // // // //                 d="
// // // // //                   M500 1130
// // // // //                   L500 1030
// // // // //                   C500 950 620 950 650 950
// // // // //                   L760 950
// // // // //                   C850 950 850 790 760 790
// // // // //                   L320 790
// // // // //                   C220 790 220 620 320 620
// // // // //                   L720 620
// // // // //                   C820 620 820 450 720 450
// // // // //                   L310 450
// // // // //                   C210 450 210 270 310 270
// // // // //                   L670 270
// // // // //                   C760 270 760 160 760 120
// // // // //                   L760 65
// // // // //                 "
// // // // //                 stroke="#3f3f46"
// // // // //                 strokeWidth="68"
// // // // //                 strokeLinecap="round"
// // // // //                 strokeLinejoin="round"
// // // // //               />

// // // // //               {/* ROAD CENTER LINE */}
// // // // //               <path
// // // // //                 d="
// // // // //                   M500 1130
// // // // //                   L500 1030
// // // // //                   C500 950 620 950 650 950
// // // // //                   L760 950
// // // // //                   C850 950 850 790 760 790
// // // // //                   L320 790
// // // // //                   C220 790 220 620 320 620
// // // // //                   L720 620
// // // // //                   C820 620 820 450 720 450
// // // // //                   L310 450
// // // // //                   C210 450 210 270 310 270
// // // // //                   L670 270
// // // // //                   C760 270 760 160 760 120
// // // // //                   L760 65
// // // // //                 "
// // // // //                 stroke="white"
// // // // //                 strokeWidth="4"
// // // // //                 strokeLinecap="round"
// // // // //                 strokeLinejoin="round"
// // // // //                 strokeDasharray="22 22"
// // // // //               />
// // // // //             </svg>

// // // // //             {/* START FLAG */}
// // // // //             <div className="absolute bottom-[1%] left-[42%] z-20 flex items-center gap-3">
// // // // //               <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white shadow-lg">
// // // // //                 <Flag size={20} />
// // // // //               </div>

// // // // //               <div>
// // // // //                 <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-500">
// // // // //                   Start
// // // // //                 </p>
// // // // //                 <p className="text-sm font-bold text-slate-950">2022</p>
// // // // //               </div>
// // // // //             </div>

// // // // //             {/* ================================================= */}
// // // // //             {/* 2022                                              */}
// // // // //             {/* ================================================= */}

// // // // //             <div className="absolute bottom-[9%] right-[2%] w-[420px]">
// // // // //               <RoadCard milestone={milestones[0]} />
// // // // //             </div>

// // // // //             {/* ================================================= */}
// // // // //             {/* 2023                                              */}
// // // // //             {/* ================================================= */}

// // // // //             <div className="absolute bottom-[26%] left-[1%] w-[420px]">
// // // // //               <RoadCard milestone={milestones[1]} />
// // // // //             </div>

// // // // //             {/* ================================================= */}
// // // // //             {/* 2024                                              */}
// // // // //             {/* ================================================= */}

// // // // //             <div className="absolute bottom-[43%] right-[1%] w-[420px]">
// // // // //               <RoadCard milestone={milestones[2]} />
// // // // //             </div>

// // // // //             {/* ================================================= */}
// // // // //             {/* 2025                                              */}
// // // // //             {/* ================================================= */}

// // // // //             <div className="absolute bottom-[61%] left-[1%] w-[420px]">
// // // // //               <RoadCard milestone={milestones[3]} />
// // // // //             </div>

// // // // //             {/* ================================================= */}
// // // // //             {/* 2026                                              */}
// // // // //             {/* ================================================= */}

// // // // //             <div className="absolute bottom-[78%] right-[2%] w-[420px]">
// // // // //               <RoadCard milestone={milestones[4]} />
// // // // //             </div>

// // // // //             {/* FUTURE */}
// // // // //             <div className="absolute right-[7%] top-[-1%] z-20">
// // // // //               <div className="flex items-center gap-4">
// // // // //                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_18px_40px_-20px_rgba(249,115,22,0.7)]">
// // // // //                   <Flag size={26} />
// // // // //                 </div>

// // // // //                 <div>
// // // // //                   <p className="text-[10px] font-black uppercase tracking-[0.22em] text-orange-500">
// // // // //                     Next
// // // // //                   </p>

// // // // //                   <p className="text-3xl font-black tracking-[-0.04em] text-slate-950">
// // // // //                     Future
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>

// // // // //           {/* ================================================== */}
// // // // //           {/* MOBILE JOURNEY                                     */}
// // // // //           {/* ================================================== */}

// // // // //           <div className="relative mt-14 space-y-5 lg:hidden">
// // // // //             <div className="absolute bottom-0 left-[25px] top-0 w-[3px] bg-orange-100" />

// // // // //             {milestones.map((milestone) => {
// // // // //               const Icon = milestone.icon;

// // // // //               return (
// // // // //                 <div
// // // // //                   key={milestone.year}
// // // // //                   className="relative grid grid-cols-[52px_1fr] gap-4"
// // // // //                 >
// // // // //                   <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-orange-500 text-white">
// // // // //                     <Icon size={19} />
// // // // //                   </div>

// // // // //                   <div className="border border-orange-100 bg-white p-5">
// // // // //                     <p className="text-3xl font-black tracking-[-0.05em] text-orange-500">
// // // // //                       {milestone.year}
// // // // //                     </p>

// // // // //                     <h3 className="mt-2 text-xl font-extrabold tracking-[-0.03em]">
// // // // //                       {milestone.title}
// // // // //                     </h3>

// // // // //                     <p className="mt-3 text-sm leading-7 text-slate-600">
// // // // //                       {milestone.description}
// // // // //                     </p>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               );
// // // // //             })}

// // // // //             <div className="relative grid grid-cols-[52px_1fr] gap-4">
// // // // //               <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-slate-950 text-white">
// // // // //                 <Flag size={19} />
// // // // //               </div>

// // // // //               <div className="bg-slate-950 p-5 text-white">
// // // // //                 <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
// // // // //                   Future
// // // // //                 </p>

// // // // //                 <p className="mt-2 text-2xl font-extrabold">
// // // // //                   Build. Learn. Grow.
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 04 — WHAT CHANGED ALONG THE WAY                        */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="mx-auto max-w-7xl">
// // // // //           <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">

// // // // //             {/* LEFT */}
// // // // //             <div>
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // // // //                 More Than Milestones
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 The Journey Changed
// // // // //                 <span className="block text-orange-500">
// // // // //                   How We Think.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
// // // // //                 Progress was not only about doing more. It changed the way we
// // // // //                 approached problems, collaboration, design, and technology.
// // // // //               </p>
// // // // //             </div>

// // // // //             {/* RIGHT */}
// // // // //             <div className="border-y-2 border-slate-950">
// // // // //               {[
// // // // //                 {
// // // // //                   number: "01",
// // // // //                   title: "From Features to Purpose",
// // // // //                   text: "We learned to look beyond what a product can do and focus more closely on why it should exist.",
// // // // //                   icon: Target,
// // // // //                 },
// // // // //                 {
// // // // //                   number: "02",
// // // // //                   title: "From Individual Ideas to Collaboration",
// // // // //                   text: "Different perspectives helped us make stronger decisions and create more thoughtful outcomes.",
// // // // //                   icon: Users,
// // // // //                 },
// // // // //                 {
// // // // //                   number: "03",
// // // // //                   title: "From Completion to Improvement",
// // // // //                   text: "Finishing a project became another starting point for learning, feedback, and refinement.",
// // // // //                   icon: BookOpen,
// // // // //                 },
// // // // //               ].map((item) => {
// // // // //                 const Icon = item.icon;

// // // // //                 return (
// // // // //                   <div
// // // // //                     key={item.number}
// // // // //                     className="group grid gap-5 border-b border-orange-200 py-8 last:border-b-0 sm:grid-cols-[60px_1fr_auto] sm:items-center"
// // // // //                   >
// // // // //                     <div className="flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 text-orange-500 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
// // // // //                       <Icon size={18} />
// // // // //                     </div>

// // // // //                     <div>
// // // // //                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-400">
// // // // //                         Shift {item.number}
// // // // //                       </p>

// // // // //                       <h3 className="mt-1 text-xl font-extrabold tracking-[-0.03em]">
// // // // //                         {item.title}
// // // // //                       </h3>

// // // // //                       <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
// // // // //                         {item.text}
// // // // //                       </p>
// // // // //                     </div>

// // // // //                     <span className="hidden text-5xl font-black tracking-[-0.07em] text-orange-500/[0.08] sm:block">
// // // // //                       {item.number}
// // // // //                     </span>
// // // // //                   </div>
// // // // //                 );
// // // // //               })}
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 05 — STORY STATEMENT                                   */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative overflow-hidden bg-slate-950 px-6 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
// // // // //         <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border-[55px] border-orange-500/10" />

// // // // //         <div className="mx-auto max-w-7xl">
// // // // //           <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
// // // // //             <div>
// // // // //               <Compass
// // // // //                 size={42}
// // // // //                 strokeWidth={1.3}
// // // // //                 className="text-orange-400"
// // // // //               />

// // // // //               <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
// // // // //                 What the Journey Taught Us
// // // // //               </p>
// // // // //             </div>

// // // // //             <div>
// // // // //               <p className="text-3xl font-extrabold leading-[1.25] tracking-[-0.04em] text-white sm:text-4xl lg:text-[48px]">
// // // // //                 “Growth is not simply about how far we move. It is about{" "}
// // // // //                 <span className="text-orange-400">
// // // // //                   what we learn along the way
// // // // //                 </span>{" "}
// // // // //                 and how that learning changes what we build next.”
// // // // //               </p>

// // // // //               <div className="mt-9 h-[3px] w-20 bg-orange-500" />
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 06 — EASYMASTER TODAY                                  */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // // // //         <div className="mx-auto max-w-7xl">
// // // // //           <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">

// // // // //             {/* LEFT */}
// // // // //             <div>
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // // // //                 EasyMaster Today
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 Stronger Foundations.
// // // // //                 <span className="block text-orange-500">
// // // // //                   Bigger Possibilities.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">
// // // // //                 Today, EasyMaster brings together technology, design,
// // // // //                 creativity, and continuous learning to approach digital
// // // // //                 challenges with greater clarity and purpose.
// // // // //               </p>

// // // // //               <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
// // // // //                 The experience behind us has strengthened the foundation, but
// // // // //                 the mindset remains the same: stay curious, keep learning, and
// // // // //                 continue improving.
// // // // //               </p>
// // // // //             </div>

// // // // //             {/* RIGHT */}
// // // // //             <div
// // // // //               className="relative overflow-hidden bg-orange-50 p-8 sm:p-10"
// // // // //               style={{
// // // // //                 clipPath:
// // // // //                   "polygon(0 0, calc(100% - 38px) 0, 100% 38px, 100% 100%, 0 100%)",
// // // // //               }}
// // // // //             >
// // // // //               <span className="absolute -bottom-6 right-3 text-[130px] font-black leading-none tracking-[-0.08em] text-orange-500/[0.06]">
// // // // //                 NOW
// // // // //               </span>

// // // // //               <Rocket
// // // // //                 size={32}
// // // // //                 strokeWidth={1.5}
// // // // //                 className="text-orange-500"
// // // // //               />

// // // // //               <p className="mt-8 text-[10px] font-black uppercase tracking-[0.22em] text-orange-500">
// // // // //                 Current Direction
// // // // //               </p>

// // // // //               <p className="relative z-10 mt-3 text-3xl font-extrabold leading-tight tracking-[-0.04em]">
// // // // //                 Learn More.
// // // // //                 <br />
// // // // //                 Build Better.
// // // // //                 <br />
// // // // //                 Go Further.
// // // // //               </p>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 07 — FUTURE                                            */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative overflow-hidden px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
// // // // //         <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-amber-50" />

// // // // //         <div className="relative mx-auto max-w-7xl">
// // // // //           <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

// // // // //             {/* LEFT */}
// // // // //             <div>
// // // // //               <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_18px_35px_-20px_rgba(249,115,22,0.7)]">
// // // // //                 <Flag size={25} />
// // // // //               </div>

// // // // //               <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
// // // // //                 Future
// // // // //               </p>
// // // // //             </div>

// // // // //             {/* RIGHT */}
// // // // //             <div>
// // // // //               <h2 className="text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">
// // // // //                 The Road Does Not
// // // // //                 <span className="block text-orange-500">
// // // // //                   End Here.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <div className="mt-8 grid gap-8 sm:grid-cols-2">
// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   The future is an opportunity to continue expanding what we
// // // // //                   can create, the challenges we can solve, and the people we
// // // // //                   can build alongside.
// // // // //                 </p>

// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   New technology will continue to change the road ahead. Our
// // // // //                   goal is to keep learning, adapting, and moving forward with a
// // // // //                   clear sense of purpose.
// // // // //                 </p>
// // // // //               </div>

// // // // //               <div className="mt-9 flex items-center gap-4 border-t border-orange-200 pt-7">
// // // // //                 <MoveUpRight size={21} className="text-orange-500" />

// // // // //                 <p className="text-lg font-bold text-slate-900">
// // // // //                   Build. Learn. Grow. Then keep going.
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* FINAL CTA                                              */}
// // // // //       {/* ====================================================== */}

// // // // //       <section
// // // // //         className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-20 text-white lg:py-24"
// // // // //         style={{
// // // // //           backgroundImage:
// // // // //             "linear-gradient(120deg, #c2410c, #ea580c, #f97316, #fb923c, #f59e0b, #c2410c)",
// // // // //           backgroundSize: "500% 500%",
// // // // //           animation: "storyGradient 18s ease-in-out infinite",
// // // // //         }}
// // // // //       >
// // // // //         <div className="story-circle-one pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[48px] border-white/10" />

// // // // //         <div className="story-circle-two pointer-events-none absolute -bottom-40 left-[18%] h-96 w-96 rounded-full border-[55px] border-white/10" />

// // // // //         <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
// // // // //           <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
// // // // //             <div className="max-w-4xl">
// // // // //               <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
// // // // //                 The Journey Continues
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">
// // // // //                 Every Story Leads
// // // // //                 <span className="block text-white/75">
// // // // //                   To What Comes Next.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-2xl text-base leading-8 text-white/85">
// // // // //                 Discover the people behind the journey, explore what guides our
// // // // //                 work, or start a conversation about the next idea we can build
// // // // //                 together.
// // // // //               </p>
// // // // //             </div>

// // // // //             <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
// // // // //               <Link
// // // // //                 href="/company/team"
// // // // //                 className="group inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-orange-600 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50"
// // // // //               >
// // // // //                 Meet Our Team

// // // // //                 <ArrowRight
// // // // //                   size={17}
// // // // //                   className="transition-transform duration-300 group-hover:translate-x-1"
// // // // //                 />
// // // // //               </Link>

// // // // //               <Link
// // // // //                 href="/company/about"
// // // // //                 className="inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
// // // // //               >
// // // // //                 Explore Our Culture
// // // // //                 <Compass size={17} />
// // // // //               </Link>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>

// // // // //         <style>{`
// // // // //           @keyframes storyGradient {
// // // // //             0% {
// // // // //               background-position: 0% 50%;
// // // // //             }

// // // // //             50% {
// // // // //               background-position: 100% 50%;
// // // // //             }

// // // // //             100% {
// // // // //               background-position: 0% 50%;
// // // // //             }
// // // // //           }

// // // // //           @keyframes storyCircleOne {
// // // // //             0% {
// // // // //               transform: translate(0, 0) scale(1);
// // // // //             }

// // // // //             50% {
// // // // //               transform: translate(-30px, 28px) scale(1.08);
// // // // //             }

// // // // //             100% {
// // // // //               transform: translate(0, 0) scale(1);
// // // // //             }
// // // // //           }

// // // // //           @keyframes storyCircleTwo {
// // // // //             0% {
// // // // //               transform: translate(0, 0) scale(1);
// // // // //             }

// // // // //             50% {
// // // // //               transform: translate(38px, -25px) scale(0.94);
// // // // //             }

// // // // //             100% {
// // // // //               transform: translate(0, 0) scale(1);
// // // // //             }
// // // // //           }

// // // // //           .story-circle-one {
// // // // //             animation: storyCircleOne 18s ease-in-out infinite;
// // // // //           }

// // // // //           .story-circle-two {
// // // // //             animation: storyCircleTwo 22s ease-in-out infinite;
// // // // //           }

// // // // //           @media (prefers-reduced-motion: reduce) {
// // // // //             .story-circle-one,
// // // // //             .story-circle-two {
// // // // //               animation: none;
// // // // //             }
// // // // //           }
// // // // //         `}</style>
// // // // //       </section>
// // // // //     </main>
// // // // //   );
// // // // // }

// // // // // /* ============================================================ */
// // // // // /* ROAD CARD                                                    */
// // // // // /* ============================================================ */

// // // // // function RoadCard({
// // // // //   milestone,
// // // // // }: {
// // // // //   milestone: (typeof milestones)[number];
// // // // // }) {
// // // // //   const Icon = milestone.icon;

// // // // //   return (
// // // // //     <div className="group relative">
// // // // //       <div
// // // // //         className={`
// // // // //           relative
// // // // //           overflow-hidden
// // // // //           bg-gradient-to-r
// // // // //           ${milestone.tone}
// // // // //           p-[1px]
// // // // //           shadow-[0_22px_45px_-30px_rgba(234,88,12,0.5)]
// // // // //           transition-all
// // // // //           duration-500

// // // // //           group-hover:-translate-y-1
// // // // //         `}
// // // // //         style={{
// // // // //           clipPath:
// // // // //             milestone.side === "right"
// // // // //               ? "polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)"
// // // // //               : "polygon(34px 0, 100% 0, 100% 100%, 0 100%, 0 34px)",
// // // // //         }}
// // // // //       >
// // // // //         <div
// // // // //           className="
// // // // //             grid
// // // // //             min-h-[150px]
// // // // //             grid-cols-[110px_1fr]
// // // // //             overflow-hidden
// // // // //             bg-white
// // // // //           "
// // // // //           style={{
// // // // //             clipPath:
// // // // //               milestone.side === "right"
// // // // //                 ? "polygon(0 0, calc(100% - 33px) 0, 100% 33px, 100% 100%, 0 100%)"
// // // // //                 : "polygon(33px 0, 100% 0, 100% 100%, 0 100%, 0 33px)",
// // // // //           }}
// // // // //         >
// // // // //           {/* YEAR */}
// // // // //           <div
// // // // //             className={`
// // // // //               flex
// // // // //               flex-col
// // // // //               items-center
// // // // //               justify-center
// // // // //               bg-gradient-to-br
// // // // //               ${milestone.tone}
// // // // //               px-4
// // // // //               text-white
// // // // //             `}
// // // // //           >
// // // // //             <Icon size={22} strokeWidth={1.7} />

// // // // //             <span className="mt-3 text-[32px] font-black tracking-[-0.06em]">
// // // // //               {milestone.year}
// // // // //             </span>
// // // // //           </div>

// // // // //           {/* CONTENT */}
// // // // //           <div className="relative flex flex-col justify-center px-6 py-5">
// // // // //             <h3 className="text-xl font-extrabold leading-tight tracking-[-0.035em] text-slate-950">
// // // // //               {milestone.title}
// // // // //             </h3>

// // // // //             <p className="mt-2 text-sm leading-6 text-slate-600">
// // // // //               {milestone.description}
// // // // //             </p>

// // // // //             <div className="mt-4 h-[3px] w-8 bg-orange-400 transition-all duration-500 group-hover:w-16" />
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }





// // // // // import Link from "next/link";
// // // // // import {
// // // // //   ArrowRight,
// // // // //   BookOpen,
// // // // //   CheckCircle2,
// // // // //   Code2,
// // // // //   Compass,
// // // // //   Flag,
// // // // //   Handshake,
// // // // //   Lightbulb,
// // // // //   MoveUpRight,
// // // // //   Rocket,
// // // // //   Sparkles,
// // // // //   Target,
// // // // //   Users,
// // // // //   RefreshCw,
// // // // //   MessageCircle,
// // // // //   Layers3,
// // // // // } from "lucide-react";

// // // // // /* ============================================================ */
// // // // // /* STORY DATA                                                    */
// // // // // /* ============================================================ */

// // // // // const milestones = [
// // // // //   {
// // // // //     year: "2022",
// // // // //     title: "Where It Started",
// // // // //     description:
// // // // //       "The journey began with curiosity, new ideas, and the willingness to explore what could be achieved through technology.",
// // // // //     icon: Lightbulb,
// // // // //     gradient: "from-[#c2410c] via-[#ea580c] to-[#f97316]",
// // // // //   },
// // // // //   {
// // // // //     year: "2023",
// // // // //     title: "Growing Through Creativity",
// // // // //     description:
// // // // //       "Creative thinking became an important part of how we explored problems, developed ideas, and approached new opportunities.",
// // // // //     icon: Sparkles,
// // // // //     gradient: "from-[#ea580c] via-[#f97316] to-[#fb923c]",
// // // // //   },
// // // // //   {
// // // // //     year: "2024",
// // // // //     title: "Entering the Digital World",
// // // // //     description:
// // // // //       "Our experience expanded through digital work, strengthening our understanding of technology, design, and user experience.",
// // // // //     icon: Code2,
// // // // //     gradient: "from-[#f97316] via-[#fb923c] to-[#f59e0b]",
// // // // //   },
// // // // //   {
// // // // //     year: "2025",
// // // // //     title: "Expanding Our Capabilities",
// // // // //     description:
// // // // //       "New opportunities encouraged us to strengthen our skills, improve our processes, and explore more possibilities.",
// // // // //     icon: Layers3,
// // // // //     gradient: "from-[#fb923c] via-[#f59e0b] to-[#fbbf24]",
// // // // //   },
// // // // //   {
// // // // //     year: "2026",
// // // // //     title: "The Beginning of Something Bigger",
// // // // //     description:
// // // // //       "With a stronger foundation and clearer direction, we continue building towards new possibilities and future growth.",
// // // // //     icon: Rocket,
// // // // //     gradient: "from-[#f97316] via-[#f59e0b] to-[#fbbf24]",
// // // // //   },
// // // // // ] as const;

// // // // // const challenges = [
// // // // //   {
// // // // //     number: "01",
// // // // //     title: "Learning Through Challenges",
// // // // //     description:
// // // // //       "Not every challenge comes with a clear answer. We believe in asking better questions, exploring possibilities, and learning through experience.",
// // // // //     icon: Lightbulb,
// // // // //   },
// // // // //   {
// // // // //     number: "02",
// // // // //     title: "Adapting to Change",
// // // // //     description:
// // // // //       "Technology and expectations continue to evolve. Staying curious and open to change helps us rethink our approach and discover better ways forward.",
// // // // //     icon: RefreshCw,
// // // // //   },
// // // // //   {
// // // // //     number: "03",
// // // // //     title: "Turning Feedback Into Progress",
// // // // //     description:
// // // // //       "Every observation creates an opportunity to improve. We value feedback because it helps us make our work clearer, more useful, and more effective.",
// // // // //     icon: MessageCircle,
// // // // //   },
// // // // // ];

// // // // // const evolution = [
// // // // //   {
// // // // //     number: "01",
// // // // //     before: "Starting With Ideas",
// // // // //     after: "Understanding Real Needs",
// // // // //     description:
// // // // //       "Moving beyond the initial idea to understand the problem and the people behind it.",
// // // // //   },
// // // // //   {
// // // // //     number: "02",
// // // // //     before: "Focusing on Features",
// // // // //     after: "Building With Purpose",
// // // // //     description:
// // // // //       "Looking beyond functionality to create practical and meaningful digital experiences.",
// // // // //   },
// // // // //   {
// // // // //     number: "03",
// // // // //     before: "Working Through Experience",
// // // // //     after: "Growing Through Collaboration",
// // // // //     description:
// // // // //       "Recognising the value of shared knowledge, communication, and different perspectives.",
// // // // //   },
// // // // //   {
// // // // //     number: "04",
// // // // //     before: "Completing the Work",
// // // // //     after: "Continuously Improving",
// // // // //     description:
// // // // //       "Seeing every completed project as another opportunity to learn and move forward.",
// // // // //   },
// // // // // ];

// // // // // /* ============================================================ */
// // // // // /* MAIN PAGE                                                     */
// // // // // /* ============================================================ */

// // // // // export default function OurStoryPage() {
// // // // //   return (
// // // // //     <main className="overflow-hidden bg-white text-slate-950">

// // // // //       {/* ====================================================== */}
// // // // //       {/* 01 — HERO                                               */}
// // // // //       {/* ====================================================== */}

// // // // //       <section className="relative overflow-hidden px-6 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-24 lg:pt-40">

// // // // //         {/* BACKGROUND */}
// // // // //         <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-orange-50 via-white to-white" />

// // // // //         <div className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full border-[75px] border-orange-100/50" />

// // // // //         <div className="pointer-events-none absolute -left-48 bottom-0 h-[380px] w-[380px] rounded-full bg-amber-100/40 blur-[120px]" />

// // // // //         <div className="relative mx-auto max-w-7xl">

// // // // //           <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

// // // // //             {/* LEFT CONTENT */}
// // // // //             <div>
// // // // //               <div className="flex items-center gap-4">
// // // // //                 <div className="h-[3px] w-12 rounded-full bg-orange-500" />

// // // // //                 <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
// // // // //                   Our Story
// // // // //                 </p>
// // // // //               </div>

// // // // //               <h1 className="mt-7 text-5xl font-extrabold leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[82px]">
// // // // //                 Built Through
// // // // //                 <span className="block text-orange-500">
// // // // //                   Every Step Forward.
// // // // //                 </span>
// // // // //               </h1>

// // // // //               <p className="mt-8 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
// // // // //                 Every journey has a beginning, a direction, and countless
// // // // //                 experiences along the way. Discover the story of EasyMaster —
// // // // //                 shaped by curiosity, creativity, learning, and the determination
// // // // //                 to keep moving forward.
// // // // //               </p>

// // // // //               <a
// // // // //                 href="#our-journey"
// // // // //                 className="group mt-9 inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white shadow-[0_14px_30px_-15px_rgba(234,88,12,0.7)] transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600"
// // // // //               >
// // // // //                 Explore Our Journey

// // // // //                 <ArrowRight
// // // // //                   size={17}
// // // // //                   className="transition-transform duration-300 group-hover:translate-x-1"
// // // // //                 />
// // // // //               </a>
// // // // //             </div>

// // // // //             {/* RIGHT — JOURNEY VISUAL */}
// // // // //             <div className="relative">

// // // // //               <div
// // // // //                 className="relative overflow-hidden bg-slate-950 px-7 py-9 text-white sm:px-9 sm:py-11"
// // // // //                 style={{
// // // // //                   clipPath:
// // // // //                     "polygon(0 0, calc(100% - 42px) 0, 100% 42px, 100% 100%, 0 100%)",
// // // // //                 }}
// // // // //               >
// // // // //                 <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border-[35px] border-orange-500/10" />

// // // // //                 <div className="relative">
// // // // //                   <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-400">
// // // // //                     The Journey
// // // // //                   </p>

// // // // //                   <div className="mt-9 flex items-end justify-between gap-4">
// // // // //                     <div>
// // // // //                       <p className="text-5xl font-black tracking-[-0.07em] sm:text-6xl">
// // // // //                         2022
// // // // //                       </p>

// // // // //                       <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
// // // // //                         The Beginning
// // // // //                       </p>
// // // // //                     </div>

// // // // //                     <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white">
// // // // //                       <ArrowRight size={23} />
// // // // //                     </div>

// // // // //                     <div className="text-right">
// // // // //                       <p className="text-5xl font-black tracking-[-0.07em] text-orange-400 sm:text-6xl">
// // // // //                         2026
// // // // //                       </p>

// // // // //                       <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
// // // // //                         Moving Forward
// // // // //                       </p>
// // // // //                     </div>
// // // // //                   </div>

// // // // //                   <div className="mt-9 h-[4px] overflow-hidden rounded-full bg-white/10">
// // // // //                     <div className="h-full w-full rounded-full bg-gradient-to-r from-orange-600 via-orange-400 to-amber-300" />
// // // // //                   </div>

// // // // //                   <div className="mt-5 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
// // // // //                     <span>Build</span>
// // // // //                     <span>Learn</span>
// // // // //                     <span>Grow</span>
// // // // //                     <span>Repeat</span>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>

// // // // //               <div className="absolute -bottom-5 -left-5 flex h-16 w-16 items-center justify-center rounded-full border-[6px] border-white bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg">
// // // // //                 <Flag size={23} />
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>

// // // // //           {/* BOTTOM LINE */}
// // // // //           <div className="mt-20 flex items-center gap-4">
// // // // //             <div className="h-px flex-1 bg-orange-200" />

// // // // //             <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-500">
// // // // //               Build • Learn • Grow
// // // // //             </p>

// // // // //             <div className="h-px flex-1 bg-orange-200" />
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 02 — WHERE IT ALL BEGAN                                */}
// // // // //       {/* ====================================================== */}

// // // // //       <section
// // // // //         id="beginning"
// // // // //         className="scroll-mt-24 px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
// // // // //       >
// // // // //         <div className="mx-auto max-w-7xl">

// // // // //           <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

// // // // //             {/* LEFT */}
// // // // //             <div>
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // // // //                 Where It All Began
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 Every Big Journey
// // // // //                 <span className="block text-orange-500">
// // // // //                   Begins Small.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <div className="mt-8 flex items-center gap-3">
// // // // //                 <div className="h-[3px] w-14 rounded-full bg-orange-500" />
// // // // //                 <div className="h-px w-24 bg-orange-200" />
// // // // //               </div>
// // // // //             </div>

// // // // //             {/* RIGHT */}
// // // // //             <div className="relative border-t-2 border-slate-950 pt-8">

// // // // //               <span className="pointer-events-none absolute -right-1 -top-8 text-[110px] font-black leading-none tracking-[-0.08em] text-orange-500/[0.06] sm:text-[140px]">
// // // // //                 01
// // // // //               </span>

// // // // //               <div className="relative grid gap-8 sm:grid-cols-2">
// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   EasyMaster&apos;s journey began with an interest in technology
// // // // //                   and the possibilities it creates. The first steps were about
// // // // //                   exploring ideas, developing knowledge, and discovering how
// // // // //                   digital solutions could address everyday needs.
// // // // //                 </p>

// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   Every new experience brought a lesson. Small ideas created
// // // // //                   opportunities to experiment, while challenges encouraged
// // // // //                   better thinking. Gradually, these experiences helped shape
// // // // //                   the direction we continue to follow.
// // // // //                 </p>
// // // // //               </div>

// // // // //               {/* QUOTE STRIP */}
// // // // //               <div className="mt-9 border-l-[4px] border-orange-500 bg-orange-50 px-6 py-6">
// // // // //                 <p className="text-lg font-bold leading-8 tracking-[-0.02em] text-slate-800">
// // // // //                   Every meaningful journey starts with an idea — and the
// // // // //                   courage to take the first step.
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>

// // // // //           {/* BOTTOM VISUAL */}
// // // // //           <div className="mt-16 grid gap-3 sm:grid-cols-3">

// // // // //             <div className="relative overflow-hidden bg-[#fff1e8] px-6 py-7">
// // // // //               <Lightbulb size={27} className="text-orange-600" />

// // // // //               <p className="mt-6 text-xl font-extrabold tracking-[-0.03em]">
// // // // //                 Curiosity
// // // // //               </p>

// // // // //               <p className="mt-2 text-sm leading-6 text-slate-600">
// // // // //                 Exploring new ideas and possibilities.
// // // // //               </p>

// // // // //               <span className="absolute -bottom-5 right-3 text-7xl font-black text-orange-500/[0.06]">
// // // // //                 01
// // // // //               </span>
// // // // //             </div>

// // // // //             <div className="relative overflow-hidden bg-[#fff5eb] px-6 py-7">
// // // // //               <Target size={27} className="text-orange-600" />

// // // // //               <p className="mt-6 text-xl font-extrabold tracking-[-0.03em]">
// // // // //                 Purpose
// // // // //               </p>

// // // // //               <p className="mt-2 text-sm leading-6 text-slate-600">
// // // // //                 Finding meaningful reasons behind every idea.
// // // // //               </p>

// // // // //               <span className="absolute -bottom-5 right-3 text-7xl font-black text-orange-500/[0.06]">
// // // // //                 02
// // // // //               </span>
// // // // //             </div>

// // // // //             <div className="relative overflow-hidden bg-[#fff8ef] px-6 py-7">
// // // // //               <Rocket size={27} className="text-orange-600" />

// // // // //               <p className="mt-6 text-xl font-extrabold tracking-[-0.03em]">
// // // // //                 Action
// // // // //               </p>

// // // // //               <p className="mt-2 text-sm leading-6 text-slate-600">
// // // // //                 Turning possibilities into practical progress.
// // // // //               </p>

// // // // //               <span className="absolute -bottom-5 right-3 text-7xl font-black text-orange-500/[0.06]">
// // // // //                 03
// // // // //               </span>
// // // // //             </div>

// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 03 — OUR JOURNEY TIMELINE                              */}
// // // // //       {/* ====================================================== */}

// // // // //       <section
// // // // //         id="our-journey"
// // // // //         className="relative scroll-mt-24 overflow-hidden bg-[#fafafa] px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
// // // // //       >
// // // // //         <div className="pointer-events-none absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-orange-100/40 blur-[130px]" />

// // // // //         <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-amber-100/40 blur-[130px]" />

// // // // //         <div className="relative mx-auto max-w-7xl">

// // // // //           {/* HEADING */}
// // // // //           <div className="mx-auto max-w-3xl text-center">
// // // // //             <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // // // //               Our Journey
// // // // //             </p>

// // // // //             <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[60px]">
// // // // //               One Journey.
// // // // //               <span className="block text-orange-500">
// // // // //                 Many Turning Points.
// // // // //               </span>
// // // // //             </h2>

// // // // //             <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
// // // // //               Every stage has contributed to our growth. Explore the
// // // // //               milestones that represent our journey from the beginning to
// // // // //               the possibilities ahead.
// // // // //             </p>
// // // // //           </div>

// // // // //           {/* DESKTOP ROAD TIMELINE */}
// // // // //           <div className="relative mx-auto mt-20 hidden max-w-6xl lg:block">

// // // // //             {/* WINDING ROAD */}
// // // // //             <svg
// // // // //               viewBox="0 0 360 1100"
// // // // //               className="pointer-events-none absolute left-1/2 top-0 h-full w-[300px] -translate-x-1/2"
// // // // //               fill="none"
// // // // //               preserveAspectRatio="none"
// // // // //             >
// // // // //               <path
// // // // //                 d="
// // // // //                   M180 1090
// // // // //                   L180 1010
// // // // //                   C180 950 270 950 270 880
// // // // //                   L270 830
// // // // //                   C270 760 90 760 90 690
// // // // //                   L90 640
// // // // //                   C90 570 270 570 270 500
// // // // //                   L270 450
// // // // //                   C270 380 90 380 90 310
// // // // //                   L90 260
// // // // //                   C90 190 180 190 180 120
// // // // //                   L180 15
// // // // //                 "
// // // // //                 stroke="#3f3f46"
// // // // //                 strokeWidth="58"
// // // // //                 strokeLinecap="round"
// // // // //                 strokeLinejoin="round"
// // // // //               />

// // // // //               <path
// // // // //                 d="
// // // // //                   M180 1090
// // // // //                   L180 1010
// // // // //                   C180 950 270 950 270 880
// // // // //                   L270 830
// // // // //                   C270 760 90 760 90 690
// // // // //                   L90 640
// // // // //                   C90 570 270 570 270 500
// // // // //                   L270 450
// // // // //                   C270 380 90 380 90 310
// // // // //                   L90 260
// // // // //                   C90 190 180 190 180 120
// // // // //                   L180 15
// // // // //                 "
// // // // //                 stroke="white"
// // // // //                 strokeWidth="4"
// // // // //                 strokeLinecap="round"
// // // // //                 strokeDasharray="20 22"
// // // // //               />
// // // // //             </svg>

// // // // //             {/* MILESTONES */}
// // // // //             <div className="relative">
// // // // //               {milestones.map((item, index) => {
// // // // //                 const Icon = item.icon;

// // // // //                 return (
// // // // //                   <div
// // // // //                     key={item.year}
// // // // //                     className="relative grid min-h-[220px] grid-cols-[1fr_110px_1fr] items-center"
// // // // //                   >
// // // // //                     {/* LEFT CARD */}
// // // // //                     {index % 2 !== 0 && (
// // // // //                       <div className="col-start-1 row-start-1 pr-4">
// // // // //                         <RoadCard item={item} index={index} />
// // // // //                       </div>
// // // // //                     )}

// // // // //                     {/* CENTER MARKER */}
// // // // //                     <div className="z-20 col-start-2 row-start-1 flex justify-center">
// // // // //                       <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full border-[6px] border-white bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_10px_30px_-12px_rgba(234,88,12,0.8)] transition-transform duration-300 hover:scale-110">
// // // // //                         <Icon size={22} />
// // // // //                       </div>
// // // // //                     </div>

// // // // //                     {/* RIGHT CARD */}
// // // // //                     {index % 2 === 0 && (
// // // // //                       <div className="col-start-3 row-start-1 pl-4">
// // // // //                         <RoadCard item={item} index={index} />
// // // // //                       </div>
// // // // //                     )}
// // // // //                   </div>
// // // // //                 );
// // // // //               })}
// // // // //             </div>

// // // // //             {/* FUTURE MARKER */}
// // // // //             <div className="relative z-20 mt-2 flex justify-center">
// // // // //               <div className="flex items-center gap-4 rounded-full border border-orange-200 bg-white px-7 py-4 shadow-[0_15px_40px_-25px_rgba(234,88,12,0.4)]">
// // // // //                 <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-orange-400">
// // // // //                   <Flag size={20} />
// // // // //                 </div>

// // // // //                 <div>
// // // // //                   <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-orange-500">
// // // // //                     The Journey Continues
// // // // //                   </p>

// // // // //                   <p className="text-xl font-black tracking-[-0.03em] text-slate-950">
// // // // //                     Future
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>

// // // // //           {/* MOBILE TIMELINE */}
// // // // //           <div className="relative mt-14 space-y-5 lg:hidden">

// // // // //             <div className="absolute bottom-8 left-[25px] top-7 w-[3px] bg-gradient-to-b from-orange-500 via-orange-300 to-amber-300" />

// // // // //             {milestones.map((item, index) => {
// // // // //               const Icon = item.icon;

// // // // //               return (
// // // // //                 <div
// // // // //                   key={item.year}
// // // // //                   className="relative grid grid-cols-[52px_1fr] gap-4"
// // // // //                 >
// // // // //                   <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border-4 border-[#fafafa] bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-md">
// // // // //                     <Icon size={19} />
// // // // //                   </div>

// // // // //                   <div className="relative overflow-hidden border border-orange-100 bg-white p-5 shadow-[0_12px_30px_-25px_rgba(234,88,12,0.4)]">
// // // // //                     <div className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${item.gradient}`} />

// // // // //                     <p className="text-3xl font-black tracking-[-0.06em] text-orange-500">
// // // // //                       {item.year}
// // // // //                     </p>

// // // // //                     <h3 className="mt-2 text-xl font-extrabold tracking-[-0.03em] text-slate-950">
// // // // //                       {item.title}
// // // // //                     </h3>

// // // // //                     <p className="mt-3 text-sm leading-7 text-slate-600">
// // // // //                       {item.description}
// // // // //                     </p>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               );
// // // // //             })}

// // // // //             <div className="relative grid grid-cols-[52px_1fr] gap-4">
// // // // //               <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border-4 border-[#fafafa] bg-slate-950 text-orange-400">
// // // // //                 <Flag size={19} />
// // // // //               </div>

// // // // //               <div className="bg-slate-950 p-5 text-white">
// // // // //                 <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
// // // // //                   Next Chapter
// // // // //                 </p>

// // // // //                 <p className="mt-2 text-2xl font-extrabold">
// // // // //                   The Future Starts Here.
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>

// // // // //           <div className="mt-12 flex items-center justify-center gap-3">
// // // // //             <div className="h-px w-12 bg-orange-200" />

// // // // //             <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-500">
// // // // //               Every Step Moves Us Forward
// // // // //             </p>

// // // // //             <div className="h-px w-12 bg-orange-200" />
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 04 — CHALLENGES THAT SHAPED US                         */}
// // // // //       {/* ====================================================== */}

// // // // //       <section
// // // // //         id="challenges"
// // // // //         className="scroll-mt-24 px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
// // // // //       >
// // // // //         <div className="mx-auto max-w-7xl">

// // // // //           <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

// // // // //             {/* LEFT */}
// // // // //             <div className="lg:sticky lg:top-28">
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // // // //                 Challenges That Shaped Us
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 Not Every Step
// // // // //                 <span className="block text-orange-500">
// // // // //                   Was Easy.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
// // // // //                 Growth comes with questions, unexpected situations, and
// // // // //                 opportunities to think differently. The lessons we gain
// // // // //                 along the way help shape how we move forward.
// // // // //               </p>

// // // // //               <div className="mt-8 flex items-center gap-3">
// // // // //                 <div className="h-[3px] w-14 rounded-full bg-orange-500" />
// // // // //                 <div className="h-px w-24 bg-orange-200" />
// // // // //               </div>
// // // // //             </div>

// // // // //             {/* RIGHT — STORY ROWS */}
// // // // //             <div className="border-y-2 border-slate-950">

// // // // //               {challenges.map((item) => {
// // // // //                 const Icon = item.icon;

// // // // //                 return (
// // // // //                   <div
// // // // //                     key={item.number}
// // // // //                     className="group grid gap-5 border-b border-orange-200 py-8 last:border-b-0 sm:grid-cols-[58px_1fr_auto] sm:items-center"
// // // // //                   >
// // // // //                     <div className="flex h-12 w-12 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-600 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
// // // // //                       <Icon size={20} />
// // // // //                     </div>

// // // // //                     <div>
// // // // //                       <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-500">
// // // // //                         Lesson {item.number}
// // // // //                       </p>

// // // // //                       <h3 className="mt-2 text-xl font-extrabold tracking-[-0.03em] text-slate-950 transition-colors duration-300 group-hover:text-orange-600 sm:text-2xl">
// // // // //                         {item.title}
// // // // //                       </h3>

// // // // //                       <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
// // // // //                         {item.description}
// // // // //                       </p>
// // // // //                     </div>

// // // // //                     <span className="hidden text-5xl font-black tracking-[-0.07em] text-orange-500/[0.08] sm:block">
// // // // //                       {item.number}
// // // // //                     </span>
// // // // //                   </div>
// // // // //                 );
// // // // //               })}
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 05 — HOW WE HAVE EVOLVED                               */}
// // // // //       {/* ====================================================== */}

// // // // //       <section
// // // // //         id="evolution"
// // // // //         className="relative scroll-mt-24 overflow-hidden bg-[#fffaf5] px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
// // // // //       >
// // // // //         <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-orange-100/60 blur-[110px]" />

// // // // //         <div className="relative mx-auto max-w-7xl">

// // // // //           {/* HEADING */}
// // // // //           <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.8fr]">
// // // // //             <div>
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // // // //                 How We Have Evolved
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 The Journey Changed
// // // // //                 <span className="block text-orange-500">
// // // // //                   How We Think.
// // // // //                 </span>
// // // // //               </h2>
// // // // //             </div>

// // // // //             <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end">
// // // // //               Progress is not only about doing more. It is also about
// // // // //               improving the way we think, communicate, create, and approach
// // // // //               the challenges ahead.
// // // // //             </p>
// // // // //           </div>

// // // // //           {/* THEN / NOW COMPARISON */}
// // // // //           <div className="mt-14 overflow-hidden border border-orange-200 bg-white">

// // // // //             {/* TABLE HEADER */}
// // // // //             <div className="grid grid-cols-[1fr_44px_1fr] bg-slate-950 px-5 py-5 text-white sm:grid-cols-[1fr_70px_1fr] sm:px-9">
// // // // //               <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 sm:text-sm">
// // // // //                 The Beginning
// // // // //               </p>

// // // // //               <div />

// // // // //               <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400 sm:text-sm">
// // // // //                 Today
// // // // //               </p>
// // // // //             </div>

// // // // //             {/* ROWS */}
// // // // //             {evolution.map((item) => (
// // // // //               <div
// // // // //                 key={item.number}
// // // // //                 className="grid grid-cols-[1fr_44px_1fr] items-center gap-2 border-b border-orange-100 px-5 py-7 last:border-b-0 sm:grid-cols-[1fr_70px_1fr] sm:gap-4 sm:px-9"
// // // // //               >
// // // // //                 <div>
// // // // //                   <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400 sm:text-[10px]">
// // // // //                     {item.number} / Then
// // // // //                   </p>

// // // // //                   <p className="mt-2 text-base font-bold leading-6 text-slate-500 sm:text-xl">
// // // // //                     {item.before}
// // // // //                   </p>
// // // // //                 </div>

// // // // //                 <div className="flex justify-center">
// // // // //                   <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600 sm:h-10 sm:w-10">
// // // // //                     <ArrowRight size={17} />
// // // // //                   </div>
// // // // //                 </div>

// // // // //                 <div>
// // // // //                   <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-orange-500 sm:text-[10px]">
// // // // //                     {item.number} / Now
// // // // //                   </p>

// // // // //                   <p className="mt-2 text-base font-extrabold leading-6 text-slate-950 sm:text-xl">
// // // // //                     {item.after}
// // // // //                   </p>
// // // // //                 </div>

// // // // //                 <p className="col-span-3 mt-2 text-xs leading-6 text-slate-500 sm:col-start-3 sm:col-span-1 sm:mt-0">
// // // // //                   {item.description}
// // // // //                 </p>
// // // // //               </div>
// // // // //             ))}
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 06 — THE PEOPLE BEHIND THE JOURNEY                      */}
// // // // //       {/* ====================================================== */}

// // // // //       <section
// // // // //         id="people"
// // // // //         className="relative scroll-mt-24 overflow-hidden bg-slate-950 px-6 py-20 text-white sm:px-8 lg:px-12 lg:py-24"
// // // // //       >
// // // // //         {/* BACKGROUND DETAILS */}
// // // // //         <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border-[55px] border-orange-500/10" />

// // // // //         <div className="pointer-events-none absolute -bottom-40 -left-28 h-96 w-96 rounded-full bg-orange-500/10 blur-[100px]" />

// // // // //         <div className="relative mx-auto max-w-7xl">

// // // // //           <div className="grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

// // // // //             {/* LEFT */}
// // // // //             <div>
// // // // //               <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white">
// // // // //                 <Users size={27} />
// // // // //               </div>

// // // // //               <p className="mt-8 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // // // //                 The People Behind the Journey
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 Every Journey
// // // // //                 <span className="block text-orange-400">
// // // // //                   Is Built by People.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-md text-base leading-8 text-white/65">
// // // // //                 Behind every idea are people who think, question, share
// // // // //                 knowledge, and work together. The journey is shaped not only
// // // // //                 by technology but also by the people who bring ideas to life.
// // // // //               </p>

// // // // //               <Link
// // // // //                 href="/company/team"
// // // // //                 className="group mt-8 inline-flex items-center gap-3 border-b border-orange-400 pb-2 text-sm font-bold text-orange-400 transition-colors duration-300 hover:text-white"
// // // // //               >
// // // // //                 Get to Know Our Team

// // // // //                 <ArrowRight
// // // // //                   size={17}
// // // // //                   className="transition-transform duration-300 group-hover:translate-x-1"
// // // // //                 />
// // // // //               </Link>
// // // // //             </div>

// // // // //             {/* RIGHT — PEOPLE PRINCIPLES */}
// // // // //             <div className="border-y border-white/15">

// // // // //               <div className="group flex items-center gap-6 border-b border-white/15 py-8">
// // // // //                 <span className="text-5xl font-black tracking-[-0.07em] text-orange-500/30 transition-colors duration-300 group-hover:text-orange-400">
// // // // //                   01
// // // // //                 </span>

// // // // //                 <div className="flex-1">
// // // // //                   <div className="flex items-center gap-3">
// // // // //                     <MessageCircle size={19} className="text-orange-400" />

// // // // //                     <h3 className="text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">
// // // // //                       Share Ideas
// // // // //                     </h3>
// // // // //                   </div>

// // // // //                   <p className="mt-3 max-w-lg text-sm leading-7 text-white/55">
// // // // //                     Different perspectives create opportunities to discover
// // // // //                     new approaches and better possibilities.
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>

// // // // //               <div className="group flex items-center gap-6 border-b border-white/15 py-8">
// // // // //                 <span className="text-5xl font-black tracking-[-0.07em] text-orange-500/30 transition-colors duration-300 group-hover:text-orange-400">
// // // // //                   02
// // // // //                 </span>

// // // // //                 <div className="flex-1">
// // // // //                   <div className="flex items-center gap-3">
// // // // //                     <Handshake size={19} className="text-orange-400" />

// // // // //                     <h3 className="text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">
// // // // //                       Work Together
// // // // //                     </h3>
// // // // //                   </div>

// // // // //                   <p className="mt-3 max-w-lg text-sm leading-7 text-white/55">
// // // // //                     Collaboration helps bring knowledge, creativity, and
// // // // //                     different strengths together.
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>

// // // // //               <div className="group flex items-center gap-6 py-8">
// // // // //                 <span className="text-5xl font-black tracking-[-0.07em] text-orange-500/30 transition-colors duration-300 group-hover:text-orange-400">
// // // // //                   03
// // // // //                 </span>

// // // // //                 <div className="flex-1">
// // // // //                   <div className="flex items-center gap-3">
// // // // //                     <BookOpen size={19} className="text-orange-400" />

// // // // //                     <h3 className="text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">
// // // // //                       Grow Together
// // // // //                     </h3>
// // // // //                   </div>

// // // // //                   <p className="mt-3 max-w-lg text-sm leading-7 text-white/55">
// // // // //                     Learning from shared experiences creates a stronger
// // // // //                     foundation for future progress.
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>

// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 07 — EASYMASTER TODAY                                  */}
// // // // //       {/* ====================================================== */}

// // // // //       <section
// // // // //         id="today"
// // // // //         className="scroll-mt-24 px-6 py-16 sm:px-8 lg:px-12 lg:py-20"
// // // // //       >
// // // // //         <div className="mx-auto max-w-7xl">

// // // // //           <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">

// // // // //             {/* LEFT CONTENT */}
// // // // //             <div>
// // // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // // // //                 EasyMaster Today
// // // // //               </p>

// // // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // // // //                 Stronger Foundations.
// // // // //                 <span className="block text-orange-500">
// // // // //                   Bigger Possibilities.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">
// // // // //                 Today, EasyMaster brings together technology, creativity,
// // // // //                 design, and practical problem-solving to approach digital
// // // // //                 challenges with purpose.
// // // // //               </p>

// // // // //               <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
// // // // //                 The experience gained along the way continues to shape how
// // // // //                 we approach ideas, develop solutions, and think about the
// // // // //                 opportunities ahead.
// // // // //               </p>

// // // // //               <Link
// // // // //                 href="/company/about"
// // // // //                 className="group mt-8 inline-flex items-center gap-3 text-sm font-bold text-orange-600 transition-colors duration-300 hover:text-orange-700"
// // // // //               >
// // // // //                 Explore Our Company

// // // // //                 <ArrowRight
// // // // //                   size={17}
// // // // //                   className="transition-transform duration-300 group-hover:translate-x-1"
// // // // //                 />
// // // // //               </Link>
// // // // //             </div>

// // // // //             {/* RIGHT VISUAL PANEL */}
// // // // //             <div
// // // // //               className="relative overflow-hidden bg-gradient-to-br from-[#fff1e8] via-[#fff5eb] to-[#fff9e9] px-7 py-10 sm:px-10 sm:py-12"
// // // // //               style={{
// // // // //                 clipPath:
// // // // //                   "polygon(0 0, calc(100% - 42px) 0, 100% 42px, 100% 100%, 0 100%)",
// // // // //               }}
// // // // //             >
// // // // //               <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border-[30px] border-orange-200/50" />

// // // // //               <span className="pointer-events-none absolute -bottom-4 right-3 text-[120px] font-black leading-none tracking-[-0.08em] text-orange-500/[0.07] sm:text-[150px]">
// // // // //                 NOW
// // // // //               </span>

// // // // //               <div className="relative">
// // // // //                 <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg">
// // // // //                   <Rocket size={25} />
// // // // //                 </div>

// // // // //                 <p className="mt-9 text-[10px] font-black uppercase tracking-[0.22em] text-orange-600">
// // // // //                   Our Current Direction
// // // // //                 </p>

// // // // //                 <h3 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl">
// // // // //                   Learn More.
// // // // //                   <span className="block text-orange-600">
// // // // //                     Build Better.
// // // // //                   </span>
// // // // //                   Go Further.
// // // // //                 </h3>

// // // // //                 <div className="mt-9 flex items-center gap-3">
// // // // //                   <div className="h-[3px] w-14 rounded-full bg-orange-500" />
// // // // //                   <div className="h-px w-20 bg-orange-300" />
// // // // //                 </div>

// // // // //                 <p className="mt-5 max-w-sm text-sm font-medium leading-7 text-slate-600">
// // // // //                   A stronger foundation for the ideas and opportunities
// // // // //                   that lie ahead.
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>

// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 08 — LOOKING AHEAD                                     */}
// // // // //       {/* ====================================================== */}

// // // // //       <section
// // // // //         id="future"
// // // // //         className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#fff4eb] via-[#fffaf5] to-[#fff7e8] px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
// // // // //       >
// // // // //         <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border-[55px] border-orange-200/30" />

// // // // //         <div className="pointer-events-none absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-orange-200/30 blur-[130px]" />

// // // // //         <div className="relative mx-auto max-w-7xl">

// // // // //           <div className="grid items-start gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">

// // // // //             {/* LEFT */}
// // // // //             <div>
// // // // //               <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_18px_35px_-20px_rgba(249,115,22,0.8)]">
// // // // //                 <Flag size={26} />
// // // // //               </div>

// // // // //               <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
// // // // //                 Looking Ahead
// // // // //               </p>

// // // // //               <p className="mt-3 text-sm leading-7 text-slate-500">
// // // // //                 The next chapter of our journey.
// // // // //               </p>
// // // // //             </div>

// // // // //             {/* RIGHT */}
// // // // //             <div>
// // // // //               <h2 className="text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">
// // // // //                 The Road Does Not
// // // // //                 <span className="block text-orange-500">
// // // // //                   End Here.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <div className="mt-8 grid gap-8 sm:grid-cols-2">
// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   The future brings opportunities to explore new technologies,
// // // // //                   develop fresh ideas, and discover better ways to solve
// // // // //                   problems.
// // // // //                 </p>

// // // // //                 <p className="text-base leading-8 text-slate-600">
// // // // //                   We look forward to learning from what comes next, adapting
// // // // //                   to change, and continuing to build meaningful digital
// // // // //                   experiences.
// // // // //                 </p>
// // // // //               </div>

// // // // //               {/* FUTURE DIRECTIONS */}
// // // // //               <div className="mt-12 grid gap-3 sm:grid-cols-3">

// // // // //                 <div className="border-t-[3px] border-orange-500 pt-5">
// // // // //                   <Sparkles size={23} className="text-orange-500" />

// // // // //                   <h3 className="mt-4 text-base font-extrabold text-slate-950">
// // // // //                     Explore
// // // // //                   </h3>

// // // // //                   <p className="mt-2 text-sm leading-6 text-slate-500">
// // // // //                     Discover ideas and new possibilities.
// // // // //                   </p>
// // // // //                 </div>

// // // // //                 <div className="border-t-[3px] border-orange-400 pt-5">
// // // // //                   <Code2 size={23} className="text-orange-500" />

// // // // //                   <h3 className="mt-4 text-base font-extrabold text-slate-950">
// // // // //                     Create
// // // // //                   </h3>

// // // // //                   <p className="mt-2 text-sm leading-6 text-slate-500">
// // // // //                     Turn opportunities into useful solutions.
// // // // //                   </p>
// // // // //                 </div>

// // // // //                 <div className="border-t-[3px] border-amber-400 pt-5">
// // // // //                   <MoveUpRight size={23} className="text-orange-500" />

// // // // //                   <h3 className="mt-4 text-base font-extrabold text-slate-950">
// // // // //                     Progress
// // // // //                   </h3>

// // // // //                   <p className="mt-2 text-sm leading-6 text-slate-500">
// // // // //                     Keep learning and moving forward.
// // // // //                   </p>
// // // // //                 </div>

// // // // //               </div>

// // // // //               <div className="mt-12 flex items-center gap-4 border-t border-orange-200 pt-7">
// // // // //                 <ArrowRight size={22} className="text-orange-500" />

// // // // //                 <p className="text-lg font-extrabold tracking-[-0.02em] text-slate-950">
// // // // //                   Build. Learn. Grow. Then keep going.
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* 09 — FINAL CTA                                         */}
// // // // //       {/* ====================================================== */}

// // // // //       <section
// // // // //         className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-20 text-white lg:py-28"
// // // // //         style={{
// // // // //           backgroundImage:
// // // // //             "linear-gradient(120deg, #c2410c, #ea580c, #f97316, #fb923c, #f59e0b, #c2410c)",
// // // // //           backgroundSize: "500% 500%",
// // // // //           animation: "storyGradient 18s ease-in-out infinite",
// // // // //         }}
// // // // //       >

// // // // //         {/* ANIMATED CIRCLES */}
// // // // //         <div className="story-circle-one pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[48px] border-white/10" />

// // // // //         <div className="story-circle-two pointer-events-none absolute -bottom-40 left-[18%] h-96 w-96 rounded-full border-[55px] border-white/10" />

// // // // //         <div className="story-circle-three pointer-events-none absolute -left-24 top-1/3 h-52 w-52 rounded-full border-[30px] border-white/[0.07]" />

// // // // //         {/* CONTENT */}
// // // // //         <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

// // // // //           <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">

// // // // //             {/* LEFT */}
// // // // //             <div className="max-w-4xl">
// // // // //               <div className="flex items-center gap-3">
// // // // //                 <div className="h-[3px] w-10 rounded-full bg-white/80" />

// // // // //                 <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/80">
// // // // //                   The Journey Continues
// // // // //                 </p>
// // // // //               </div>

// // // // //               <h2 className="mt-6 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">
// // // // //                 Every Story Leads
// // // // //                 <span className="block text-white/75">
// // // // //                   To What Comes Next.
// // // // //                 </span>
// // // // //               </h2>

// // // // //               <p className="mt-7 max-w-2xl text-base leading-8 text-white/85">
// // // // //                 Our journey is still unfolding. Discover the people behind
// // // // //                 it, explore what guides our work, and find out how we can
// // // // //                 create something meaningful together.
// // // // //               </p>
// // // // //             </div>

// // // // //             {/* RIGHT BUTTONS */}
// // // // //             <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">

// // // // //               <Link
// // // // //                 href="/company/team"
// // // // //                 className="group inline-flex min-w-[215px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-orange-600 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50 hover:shadow-xl"
// // // // //               >
// // // // //                 Meet Our Team

// // // // //                 <ArrowRight
// // // // //                   size={17}
// // // // //                   className="transition-transform duration-300 group-hover:translate-x-1"
// // // // //                 />
// // // // //               </Link>

// // // // //               <Link
// // // // //                 href="/company/about"
// // // // //                 className="inline-flex min-w-[215px] items-center justify-center gap-3 rounded-full border border-white/50 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
// // // // //               >
// // // // //                 Explore Our Culture

// // // // //                 <Compass size={17} />
// // // // //               </Link>

// // // // //             </div>
// // // // //           </div>

// // // // //           {/* BOTTOM TEXT */}
// // // // //           <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-7">
// // // // //             <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
// // // // //               EasyMaster IT Solutions
// // // // //             </p>

// // // // //             <p className="text-xs font-semibold tracking-[0.08em] text-white/80">
// // // // //               Build • Learn • Grow
// // // // //             </p>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ====================================================== */}
// // // // //       {/* GLOBAL PAGE ANIMATIONS                                 */}
// // // // //       {/* ====================================================== */}

// // // // //       <style>{`
// // // // //         @keyframes storyGradient {
// // // // //           0% {
// // // // //             background-position: 0% 50%;
// // // // //           }

// // // // //           50% {
// // // // //             background-position: 100% 50%;
// // // // //           }

// // // // //           100% {
// // // // //             background-position: 0% 50%;
// // // // //           }
// // // // //         }

// // // // //         @keyframes storyCircleOne {
// // // // //           0% {
// // // // //             transform: translate(0, 0) scale(1);
// // // // //           }

// // // // //           50% {
// // // // //             transform: translate(-30px, 28px) scale(1.08);
// // // // //           }

// // // // //           100% {
// // // // //             transform: translate(0, 0) scale(1);
// // // // //           }
// // // // //         }

// // // // //         @keyframes storyCircleTwo {
// // // // //           0% {
// // // // //             transform: translate(0, 0) scale(1);
// // // // //           }

// // // // //           50% {
// // // // //             transform: translate(38px, -25px) scale(0.94);
// // // // //           }

// // // // //           100% {
// // // // //             transform: translate(0, 0) scale(1);
// // // // //           }
// // // // //         }

// // // // //         @keyframes storyCircleThree {
// // // // //           0% {
// // // // //             transform: translate(0, 0);
// // // // //           }

// // // // //           50% {
// // // // //             transform: translate(25px, -20px);
// // // // //           }

// // // // //           100% {
// // // // //             transform: translate(0, 0);
// // // // //           }
// // // // //         }

// // // // //         .story-circle-one {
// // // // //           animation: storyCircleOne 18s ease-in-out infinite;
// // // // //         }

// // // // //         .story-circle-two {
// // // // //           animation: storyCircleTwo 22s ease-in-out infinite;
// // // // //         }

// // // // //         .story-circle-three {
// // // // //           animation: storyCircleThree 16s ease-in-out infinite;
// // // // //         }

// // // // //         @media (prefers-reduced-motion: reduce) {
// // // // //           .story-circle-one,
// // // // //           .story-circle-two,
// // // // //           .story-circle-three {
// // // // //             animation: none;
// // // // //           }
// // // // //         }
// // // // //       `}</style>
// // // // //     </main>
// // // // //   );
// // // // // }

// // // // // /* ============================================================ */
// // // // // /* ROAD TIMELINE CARD                                           */
// // // // // /* ============================================================ */

// // // // // function RoadCard({
// // // // //   item,
// // // // //   index,
// // // // // }: {
// // // // //   item: (typeof milestones)[number];
// // // // //   index: number;
// // // // // }) {
// // // // //   const Icon = item.icon;

// // // // //   return (
// // // // //     <div className="group relative transition-all duration-500 hover:-translate-y-1">

// // // // //       {/* OUTER GRADIENT BORDER */}
// // // // //       <div
// // // // //         className={`relative overflow-hidden bg-gradient-to-r ${item.gradient} p-[1.5px] shadow-[0_20px_45px_-30px_rgba(234,88,12,0.55)]`}
// // // // //         style={{
// // // // //           clipPath:
// // // // //             index % 2 === 0
// // // // //               ? "polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 0 100%)"
// // // // //               : "polygon(32px 0, 100% 0, 100% 100%, 0 100%, 0 32px)",
// // // // //         }}
// // // // //       >

// // // // //         {/* INNER CARD */}
// // // // //         <div
// // // // //           className="relative grid min-h-[154px] grid-cols-[100px_1fr] overflow-hidden bg-white"
// // // // //           style={{
// // // // //             clipPath:
// // // // //               index % 2 === 0
// // // // //                 ? "polygon(0 0, calc(100% - 31px) 0, 100% 31px, 100% 100%, 0 100%)"
// // // // //                 : "polygon(31px 0, 100% 0, 100% 100%, 0 100%, 0 31px)",
// // // // //           }}
// // // // //         >

// // // // //           {/* YEAR BLOCK */}
// // // // //           <div className={`flex flex-col items-center justify-center bg-gradient-to-br ${item.gradient} px-3 text-white`}>
// // // // //             <Icon size={22} strokeWidth={1.8} />

// // // // //             <span className="mt-3 text-[30px] font-black tracking-[-0.06em]">
// // // // //               {item.year}
// // // // //             </span>
// // // // //           </div>

// // // // //           {/* TEXT */}
// // // // //           <div className="relative flex flex-col justify-center px-5 py-5 sm:px-6">

// // // // //             <h3 className="text-lg font-extrabold leading-tight tracking-[-0.035em] text-slate-950 transition-colors duration-300 group-hover:text-orange-600 sm:text-xl">
// // // // //               {item.title}
// // // // //             </h3>

// // // // //             <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
// // // // //               {item.description}
// // // // //             </p>

// // // // //             <div className="mt-4 h-[3px] w-8 rounded-full bg-orange-400 transition-all duration-500 group-hover:w-16" />

// // // // //             <span className="pointer-events-none absolute -bottom-4 right-3 text-6xl font-black leading-none tracking-[-0.08em] text-orange-500/[0.05]">
// // // // //               {item.year}
// // // // //             </span>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }






// // // // import Link from "next/link";
// // // // import { Plus_Jakarta_Sans } from "next/font/google";
// // // // import {
// // // //   ArrowDown,
// // // //   ArrowRight,
// // // //   BookOpen,
// // // //   Code2,
// // // //   Compass,
// // // //   Flag,
// // // //   Layers3,
// // // //   Lightbulb,
// // // //   MoveUpRight,
// // // //   Rocket,
// // // //   Sparkles,
// // // //   Target,
// // // //   Users,
// // // //   Handshake,
// // // //   MessageCircle,
// // // // } from "lucide-react";

// // // // const plusJakarta = Plus_Jakarta_Sans({
// // // //   subsets: ["latin"],
// // // //   weight: ["400", "500", "600", "700", "800"],
// // // // });

// // // // /* ============================================================ */
// // // // /* JOURNEY DATA                                                 */
// // // // /* ============================================================ */

// // // // const milestones = [
// // // //   {
// // // //     year: "2022",
// // // //     title: "Where It Started",
// // // //     description:
// // // //       "The first step began with curiosity, experimentation, and the determination to turn ideas into working digital solutions.",
// // // //     icon: Lightbulb,
// // // //     side: "right",
// // // //     tone: "from-[#c2410c] via-[#ea580c] to-[#f97316]",
// // // //   },
// // // //   {
// // // //     year: "2023",
// // // //     title: "Growing Through Creativity",
// // // //     description:
// // // //       "Creative thinking became an important part of how we explored problems, shaped ideas, and approached new opportunities.",
// // // //     icon: Sparkles,
// // // //     side: "left",
// // // //     tone: "from-[#ea580c] via-[#f97316] to-[#fb923c]",
// // // //   },
// // // //   {
// // // //     year: "2024",
// // // //     title: "Entering the Digital World",
// // // //     description:
// // // //       "Our experience expanded through digital projects that strengthened our understanding of technology, design, and user experience.",
// // // //     icon: Code2,
// // // //     side: "right",
// // // //     tone: "from-[#f97316] via-[#fb923c] to-[#f59e0b]",
// // // //   },
// // // //   {
// // // //     year: "2025",
// // // //     title: "Expanding Our Capabilities",
// // // //     description:
// // // //       "New challenges pushed us to strengthen our skills, improve our processes, and think beyond individual project requirements.",
// // // //     icon: Layers3,
// // // //     side: "left",
// // // //     tone: "from-[#fb923c] via-[#f59e0b] to-[#fbbf24]",
// // // //   },
// // // //   {
// // // //     year: "2026",
// // // //     title: "The Beginning of Something Bigger",
// // // //     description:
// // // //       "The journey continues with a clearer direction, stronger foundations, and a growing vision for what EasyMaster can become.",
// // // //     icon: Rocket,
// // // //     side: "right",
// // // //     tone: "from-[#f97316] via-[#f59e0b] to-[#fbbf24]",
// // // //   },
// // // // ];

// // // // /* ============================================================ */
// // // // /* PAGE                                                         */
// // // // /* ============================================================ */

// // // // export default function OurStoryPage() {
// // // //   return (
// // // //     <main
// // // //       className={`${plusJakarta.className} overflow-hidden bg-white text-slate-950`}
// // // //     >

// // // //       {/* ====================================================== */}
// // // //       {/* 01 — HERO                                              */}
// // // //       {/* ====================================================== */}

// // // //       <section className="relative isolate overflow-hidden bg-orange-50/70">

// // // //         <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-orange-200/40 blur-3xl" />

// // // //         <div className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-amber-100/70 blur-3xl" />

// // // //         <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-36">

// // // //           {/* LEFT CONTENT */}

// // // //           <div>

// // // //             <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-orange-200 bg-white/70 px-4 py-2">

// // // //               <span className="h-2 w-2 rounded-full bg-orange-500" />

// // // //               <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-600">
// // // //                 Our Story
// // // //               </span>

// // // //             </div>

// // // //             <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl">
// // // //               Built Through
// // // //               <span className="block text-orange-500">
// // // //                 Every Step Forward.
// // // //               </span>
// // // //             </h1>

// // // //             <p className="mt-8 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
// // // //               EasyMaster&apos;s story is a journey of learning, creativity,
// // // //               experimentation, and continuous progress — shaped one project,
// // // //               one challenge, and one experience at a time.
// // // //             </p>

// // // //             <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
// // // //               Every experience has contributed to who we are today and
// // // //               continues to influence the possibilities we explore for
// // // //               tomorrow.
// // // //             </p>

// // // //             <div className="mt-9 flex flex-wrap gap-3">

// // // //               <a
// // // //                 href="#our-journey"
// // // //                 className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600"
// // // //               >
// // // //                 Explore Our Journey

// // // //                 <ArrowDown
// // // //                   size={17}
// // // //                   className="transition-transform duration-300 group-hover:translate-y-1"
// // // //                 />
// // // //               </a>

// // // //               <Link
// // // //                 href="/company/about"
// // // //                 className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-6 py-3.5 text-sm font-bold text-slate-700 transition-all duration-300 hover:border-orange-300 hover:text-orange-600"
// // // //               >
// // // //                 Our Foundation
// // // //                 <ArrowRight size={16} />
// // // //               </Link>

// // // //             </div>
// // // //           </div>

// // // //           {/* RIGHT — HERO VISUAL */}

// // // //           <div className="relative mx-auto w-full max-w-lg">

// // // //             <div className="absolute inset-5 rotate-6 rounded-[2.5rem] bg-orange-200/60" />

// // // //             <div className="relative overflow-hidden rounded-[2.5rem] border border-orange-100 bg-white p-7 shadow-[0_30px_80px_-35px_rgba(234,88,12,0.35)] sm:p-9">

// // // //               <div className="flex items-center justify-between">

// // // //                 <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
// // // //                   The Journey
// // // //                 </span>

// // // //                 <Sparkles size={20} className="text-orange-500" />

// // // //               </div>

// // // //               {/* JOURNEY CIRCLE */}

// // // //               <div className="mt-10 flex items-center justify-center">

// // // //                 <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-orange-200 bg-orange-50">

// // // //                   <div className="absolute inset-4 rounded-full border border-dashed border-orange-300" />

// // // //                   <div className="flex h-28 w-28 items-center justify-center rounded-full bg-orange-500 text-white shadow-xl shadow-orange-500/25">
// // // //                     <Compass size={48} strokeWidth={1.4} />
// // // //                   </div>

// // // //                   <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-600 shadow-sm">
// // // //                     Begin
// // // //                   </span>

// // // //                   <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-600 shadow-sm">
// // // //                     Progress
// // // //                   </span>

// // // //                   <span className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-600 shadow-sm">
// // // //                     Learn
// // // //                   </span>

// // // //                   <span className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-600 shadow-sm">
// // // //                     Grow
// // // //                   </span>

// // // //                 </div>
// // // //               </div>

// // // //               {/* YEAR INDICATOR */}

// // // //               <div className="mt-10 flex items-end justify-between gap-4">

// // // //                 <div>
// // // //                   <p className="text-4xl font-black tracking-[-0.06em] text-slate-950">
// // // //                     2022
// // // //                   </p>

// // // //                   <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
// // // //                     Starting Point
// // // //                   </p>
// // // //                 </div>

// // // //                 <ArrowRight
// // // //                   size={25}
// // // //                   className="mb-3 text-orange-500"
// // // //                 />

// // // //                 <div className="text-right">
// // // //                   <p className="text-4xl font-black tracking-[-0.06em] text-orange-500">
// // // //                     Now
// // // //                   </p>

// // // //                   <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
// // // //                     Still Moving
// // // //                   </p>
// // // //                 </div>

// // // //               </div>

// // // //               <div className="mt-6 h-[3px] w-full bg-orange-100">
// // // //                 <div className="h-full w-[82%] bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400" />
// // // //               </div>

// // // //               <div className="mt-6 border-t border-slate-100 pt-6">

// // // //                 <p className="text-center text-lg font-bold tracking-tight text-slate-900">
// // // //                   Built Through Experience.
// // // //                   <span className="text-orange-500">
// // // //                     {" "}Driven by Possibility.
// // // //                   </span>
// // // //                 </p>

// // // //                 <p className="mt-2 text-center text-sm leading-6 text-slate-500">
// // // //                   Every step creates an opportunity to move forward.
// // // //                 </p>

// // // //               </div>

// // // //             </div>
// // // //           </div>

// // // //         </div>

// // // //       </section>

// // // //       {/* ====================================================== */}
// // // //       {/* 02 — WHERE IT BEGAN                                    */}
// // // //       {/* ====================================================== */}

// // // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">

// // // //         <div className="mx-auto max-w-7xl">

// // // //           <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

// // // //             {/* LEFT */}

// // // //             <div>

// // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
// // // //                 Where It Began
// // // //               </p>

// // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[58px]">
// // // //                 Every Big Journey
// // // //                 <span className="block text-orange-500">
// // // //                   Begins Small.
// // // //                 </span>
// // // //               </h2>

// // // //               <div className="mt-7 flex items-center gap-3">
// // // //                 <div className="h-[3px] w-14 rounded-full bg-orange-500" />
// // // //                 <div className="h-px w-24 bg-orange-200" />
// // // //               </div>

// // // //             </div>

// // // //             {/* RIGHT */}

// // // //             <div className="relative border-t-2 border-slate-950 pt-8">

// // // //               <span className="pointer-events-none absolute -top-5 right-0 text-[120px] font-black leading-none tracking-[-0.08em] text-orange-500/[0.06]">
// // // //                 01
// // // //               </span>

// // // //               <div className="relative grid gap-8 sm:grid-cols-2">

// // // //                 <p className="text-base leading-8 text-slate-600">
// // // //                   EasyMaster began with curiosity and a willingness to explore
// // // //                   what could be created through technology. The early stage was
// // // //                   less about having every answer and more about being willing
// // // //                   to learn by building.
// // // //                 </p>

// // // //                 <p className="text-base leading-8 text-slate-600">
// // // //                   Small experiments gradually became meaningful projects.
// // // //                   Challenges became lessons, and each experience helped shape
// // // //                   a clearer understanding of how technology, design, and
// // // //                   problem-solving could work together.
// // // //                 </p>

// // // //               </div>

// // // //               <div className="mt-8 border-l-[3px] border-orange-500 bg-orange-50 px-6 py-5">

// // // //                 <p className="text-sm font-bold leading-7 text-slate-800">
// // // //                   The first step was not about knowing exactly where the road
// // // //                   would lead. It was simply about being willing to start.
// // // //                 </p>

// // // //               </div>

// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //       </section>

// // // //       {/* ====================================================== */}
// // // //       {/* 03 — THE ROAD / JOURNEY                                */}
// // // //       {/* ====================================================== */}

// // // //       <section
// // // //         id="our-journey"
// // // //         className="relative scroll-mt-24 overflow-hidden bg-[#fafafa] px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
// // // //       >

// // // //         <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[500px] -translate-x-1/2 bg-orange-100/30 blur-[150px]" />

// // // //         <div className="relative mx-auto max-w-7xl">

// // // //           {/* HEADER */}

// // // //           <div className="mx-auto max-w-3xl text-center">

// // // //             <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
// // // //               The Road So Far
// // // //             </p>

// // // //             <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[60px]">
// // // //               One Journey.
// // // //               <span className="block text-orange-500">
// // // //                 Many Turning Points.
// // // //               </span>
// // // //             </h2>

// // // //             <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
// // // //               Each stage added something new to the journey — new skills,
// // // //               stronger thinking, wider possibilities, and a clearer direction.
// // // //             </p>

// // // //           </div>

// // // //           {/* DESKTOP ROAD */}

// // // //           <div className="relative mt-20 hidden min-h-[1180px] lg:block">

// // // //             <svg
// // // //               viewBox="0 0 1000 1180"
// // // //               className="pointer-events-none absolute left-1/2 top-0 h-full w-[760px] -translate-x-1/2"
// // // //               fill="none"
// // // //               preserveAspectRatio="none"
// // // //             >

// // // //               <path
// // // //                 d="
// // // //                   M500 1130
// // // //                   L500 1030
// // // //                   C500 950 620 950 650 950
// // // //                   L760 950
// // // //                   C850 950 850 790 760 790
// // // //                   L320 790
// // // //                   C220 790 220 620 320 620
// // // //                   L720 620
// // // //                   C820 620 820 450 720 450
// // // //                   L310 450
// // // //                   C210 450 210 270 310 270
// // // //                   L670 270
// // // //                   C760 270 760 160 760 120
// // // //                   L760 65
// // // //                 "
// // // //                 stroke="#3f3f46"
// // // //                 strokeWidth="68"
// // // //                 strokeLinecap="round"
// // // //                 strokeLinejoin="round"
// // // //               />

// // // //               <path
// // // //                 d="
// // // //                   M500 1130
// // // //                   L500 1030
// // // //                   C500 950 620 950 650 950
// // // //                   L760 950
// // // //                   C850 950 850 790 760 790
// // // //                   L320 790
// // // //                   C220 790 220 620 320 620
// // // //                   L720 620
// // // //                   C820 620 820 450 720 450
// // // //                   L310 450
// // // //                   C210 450 210 270 310 270
// // // //                   L670 270
// // // //                   C760 270 760 160 760 120
// // // //                   L760 65
// // // //                 "
// // // //                 stroke="white"
// // // //                 strokeWidth="4"
// // // //                 strokeLinecap="round"
// // // //                 strokeLinejoin="round"
// // // //                 strokeDasharray="22 22"
// // // //               />

// // // //             </svg>

// // // //             {/* START */}

// // // //             <div className="absolute bottom-[1%] left-[42%] z-20 flex items-center gap-3">

// // // //               <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white shadow-lg">
// // // //                 <Flag size={20} />
// // // //               </div>

// // // //               <div>
// // // //                 <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-500">
// // // //                   Start
// // // //                 </p>

// // // //                 <p className="text-sm font-bold text-slate-950">
// // // //                   2022
// // // //                 </p>
// // // //               </div>

// // // //             </div>

// // // //             {/* MILESTONES */}

// // // //             <div className="absolute bottom-[9%] right-[2%] w-[420px]">
// // // //               <RoadCard milestone={milestones[0]} />
// // // //             </div>

// // // //             <div className="absolute bottom-[26%] left-[1%] w-[420px]">
// // // //               <RoadCard milestone={milestones[1]} />
// // // //             </div>

// // // //             <div className="absolute bottom-[43%] right-[1%] w-[420px]">
// // // //               <RoadCard milestone={milestones[2]} />
// // // //             </div>

// // // //             <div className="absolute bottom-[61%] left-[1%] w-[420px]">
// // // //               <RoadCard milestone={milestones[3]} />
// // // //             </div>

// // // //             <div className="absolute bottom-[78%] right-[2%] w-[420px]">
// // // //               <RoadCard milestone={milestones[4]} />
// // // //             </div>

// // // //             {/* FUTURE */}

// // // //             <div className="absolute right-[7%] top-[-1%] z-20">

// // // //               <div className="flex items-center gap-4">

// // // //                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_18px_40px_-20px_rgba(249,115,22,0.7)]">
// // // //                   <Flag size={26} />
// // // //                 </div>

// // // //                 <div>
// // // //                   <p className="text-[10px] font-black uppercase tracking-[0.22em] text-orange-500">
// // // //                     Next
// // // //                   </p>

// // // //                   <p className="text-3xl font-black tracking-[-0.04em] text-slate-950">
// // // //                     Future
// // // //                   </p>
// // // //                 </div>

// // // //               </div>
// // // //             </div>

// // // //           </div>

// // // //           {/* MOBILE JOURNEY */}

// // // //           <div className="relative mt-14 space-y-5 lg:hidden">

// // // //             <div className="absolute bottom-0 left-[25px] top-0 w-[3px] bg-orange-100" />

// // // //             {milestones.map((milestone) => {
// // // //               const Icon = milestone.icon;

// // // //               return (
// // // //                 <div
// // // //                   key={milestone.year}
// // // //                   className="relative grid grid-cols-[52px_1fr] gap-4"
// // // //                 >

// // // //                   <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-orange-500 text-white">
// // // //                     <Icon size={19} />
// // // //                   </div>

// // // //                   <div className="relative overflow-hidden border border-orange-100 bg-white p-5 shadow-[0_15px_35px_-30px_rgba(234,88,12,0.5)]">

// // // //                     <div className={`absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r ${milestone.tone}`} />

// // // //                     <p className="text-3xl font-black tracking-[-0.05em] text-orange-500">
// // // //                       {milestone.year}
// // // //                     </p>

// // // //                     <h3 className="mt-2 text-xl font-extrabold tracking-[-0.03em] text-slate-950">
// // // //                       {milestone.title}
// // // //                     </h3>

// // // //                     <p className="mt-3 text-sm leading-7 text-slate-600">
// // // //                       {milestone.description}
// // // //                     </p>

// // // //                   </div>
// // // //                 </div>
// // // //               );
// // // //             })}

// // // //             <div className="relative grid grid-cols-[52px_1fr] gap-4">

// // // //               <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-slate-950 text-white">
// // // //                 <Flag size={19} />
// // // //               </div>

// // // //               <div className="bg-slate-950 p-5 text-white">
// // // //                 <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
// // // //                   Future
// // // //                 </p>

// // // //                 <p className="mt-2 text-2xl font-extrabold">
// // // //                   Build. Learn. Grow.
// // // //                 </p>
// // // //               </div>

// // // //             </div>
// // // //           </div>

// // // //           <div className="mt-14 flex items-center justify-center gap-4">

// // // //             <div className="h-px w-12 bg-orange-200" />

// // // //             <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-500">
// // // //               Every Step Moves Us Forward
// // // //             </p>

// // // //             <div className="h-px w-12 bg-orange-200" />

// // // //           </div>

// // // //         </div>
// // // //       </section>

// // // //       {/* ====================================================== */}
// // // //       {/* 04 — WHAT CHANGED ALONG THE WAY                        */}
// // // //       {/* ====================================================== */}

// // // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">

// // // //         <div className="mx-auto max-w-7xl">

// // // //           <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">

// // // //             {/* LEFT */}

// // // //             <div>

// // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
// // // //                 More Than Milestones
// // // //               </p>

// // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[58px]">
// // // //                 The Journey Changed
// // // //                 <span className="block text-orange-500">
// // // //                   How We Think.
// // // //                 </span>
// // // //               </h2>

// // // //               <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
// // // //                 Progress was not only about doing more. It changed the way we
// // // //                 approached problems, collaboration, design, and technology.
// // // //               </p>

// // // //               <div className="mt-7 flex items-center gap-3">
// // // //                 <div className="h-[3px] w-14 rounded-full bg-orange-500" />
// // // //                 <div className="h-px w-24 bg-orange-200" />
// // // //               </div>

// // // //             </div>

// // // //             {/* RIGHT */}

// // // //             <div className="border-y-2 border-slate-950">

// // // //               {[
// // // //                 {
// // // //                   number: "01",
// // // //                   title: "From Features to Purpose",
// // // //                   text: "We learned to look beyond what a product can do and focus more closely on why it should exist.",
// // // //                   icon: Target,
// // // //                 },
// // // //                 {
// // // //                   number: "02",
// // // //                   title: "From Individual Ideas to Collaboration",
// // // //                   text: "Different perspectives helped us make stronger decisions and create more thoughtful outcomes.",
// // // //                   icon: Users,
// // // //                 },
// // // //                 {
// // // //                   number: "03",
// // // //                   title: "From Completion to Improvement",
// // // //                   text: "Finishing a project became another starting point for learning, feedback, and refinement.",
// // // //                   icon: BookOpen,
// // // //                 },
// // // //               ].map((item) => {

// // // //                 const Icon = item.icon;

// // // //                 return (
// // // //                   <div
// // // //                     key={item.number}
// // // //                     className="group grid gap-5 border-b border-orange-200 py-8 last:border-b-0 sm:grid-cols-[60px_1fr_auto] sm:items-center"
// // // //                   >

// // // //                     <div className="flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 text-orange-500 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
// // // //                       <Icon size={18} />
// // // //                     </div>

// // // //                     <div>

// // // //                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-400">
// // // //                         Shift {item.number}
// // // //                       </p>

// // // //                       <h3 className="mt-1 text-xl font-extrabold tracking-[-0.03em] text-slate-950 transition-colors duration-300 group-hover:text-orange-600">
// // // //                         {item.title}
// // // //                       </h3>

// // // //                       <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
// // // //                         {item.text}
// // // //                       </p>

// // // //                     </div>

// // // //                     <span className="hidden text-5xl font-black tracking-[-0.07em] text-orange-500/[0.08] sm:block">
// // // //                       {item.number}
// // // //                     </span>

// // // //                   </div>
// // // //                 );
// // // //               })}

// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //       </section>

// // // //       {/* ====================================================== */}
// // // //       {/* 05 — STORY STATEMENT                                   */}
// // // //       {/* ====================================================== */}

// // // //       <section className="relative overflow-hidden bg-slate-950 px-6 py-20 text-white sm:px-8 lg:px-12 lg:py-24">

// // // //         <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border-[55px] border-orange-500/10" />

// // // //         <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-orange-500/10 blur-[110px]" />

// // // //         <div className="relative mx-auto max-w-7xl">

// // // //           <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">

// // // //             <div>

// // // //               <Compass
// // // //                 size={42}
// // // //                 strokeWidth={1.3}
// // // //                 className="text-orange-400"
// // // //               />

// // // //               <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
// // // //                 What the Journey Taught Us
// // // //               </p>

// // // //             </div>

// // // //             <div>

// // // //               <p className="text-3xl font-extrabold leading-[1.25] tracking-[-0.04em] text-white sm:text-4xl lg:text-[48px]">
// // // //                 Growth is not simply about how far we move. It is about{" "}
// // // //                 <span className="text-orange-400">
// // // //                   what we learn along the way
// // // //                 </span>{" "}
// // // //                 and how that learning changes what we build next.
// // // //               </p>

// // // //               <div className="mt-9 h-[3px] w-20 bg-orange-500" />

// // // //             </div>

// // // //           </div>
// // // //         </div>

// // // //       </section>

// // // //       {/* ====================================================== */}
// // // //       {/* 06 — EASYMASTER TODAY                                  */}
// // // //       {/* ====================================================== */}

// // // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">

// // // //         <div className="mx-auto max-w-7xl">

// // // //           <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">

// // // //             {/* LEFT */}

// // // //             <div>

// // // //               <p className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-[34px]">
// // // //                 EasyMaster Today
// // // //               </p>

// // // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[58px]">
// // // //                 Stronger Foundations.
// // // //                 <span className="block text-orange-500">
// // // //                   Bigger Possibilities.
// // // //                 </span>
// // // //               </h2>

// // // //               <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">
// // // //                 Today, EasyMaster brings together technology, design,
// // // //                 creativity, and continuous learning to approach digital
// // // //                 challenges with greater clarity and purpose.
// // // //               </p>

// // // //               <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
// // // //                 The experience behind us has strengthened the foundation, but
// // // //                 the mindset remains the same: stay curious, keep learning, and
// // // //                 continue improving.
// // // //               </p>

// // // //               <Link
// // // //                 href="/company/about"
// // // //                 className="group mt-8 inline-flex items-center gap-3 text-sm font-bold text-orange-600 transition-colors duration-300 hover:text-orange-700"
// // // //               >
// // // //                 Explore Our Foundation

// // // //                 <ArrowRight
// // // //                   size={17}
// // // //                   className="transition-transform duration-300 group-hover:translate-x-1"
// // // //                 />
// // // //               </Link>

// // // //             </div>

// // // //             {/* RIGHT — VISUAL */}

// // // //             <div className="relative">

// // // //               <div className="absolute inset-4 rotate-3 bg-orange-100" />

// // // //               <div
// // // //                 className="relative overflow-hidden border border-orange-100 bg-gradient-to-br from-[#fff1e8] via-[#fff5eb] to-[#fff9e9] p-8 sm:p-10"
// // // //                 style={{
// // // //                   clipPath:
// // // //                     "polygon(0 0, calc(100% - 38px) 0, 100% 38px, 100% 100%, 0 100%)",
// // // //                 }}
// // // //               >

// // // //                 <span className="pointer-events-none absolute -bottom-6 right-3 text-[130px] font-black leading-none tracking-[-0.08em] text-orange-500/[0.06]">
// // // //                   NOW
// // // //                 </span>

// // // //                 <Rocket
// // // //                   size={32}
// // // //                   strokeWidth={1.5}
// // // //                   className="text-orange-500"
// // // //                 />

// // // //                 <p className="mt-8 text-[10px] font-black uppercase tracking-[0.22em] text-orange-500">
// // // //                   Current Direction
// // // //                 </p>

// // // //                 <p className="relative z-10 mt-3 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">
// // // //                   Learn More.
// // // //                   <br />
// // // //                   Build Better.
// // // //                   <br />
// // // //                   Go Further.
// // // //                 </p>

// // // //                 <div className="mt-8 h-[3px] w-14 rounded-full bg-orange-500" />

// // // //                 <p className="relative z-10 mt-5 max-w-sm text-sm leading-7 text-slate-600">
// // // //                   A stronger foundation for the ideas and opportunities that
// // // //                   lie ahead.
// // // //                 </p>

// // // //               </div>
// // // //             </div>

// // // //           </div>
// // // //         </div>

// // // //       </section>

// // // //       {/* ====================================================== */}
// // // //       {/* 07 — FUTURE                                            */}
// // // //       {/* ====================================================== */}

// // // //       <section className="relative overflow-hidden px-6 py-20 sm:px-8 lg:px-12 lg:py-24">

// // // //         <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-amber-50" />

// // // //         <div className="relative mx-auto max-w-7xl">

// // // //           <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

// // // //             {/* LEFT */}

// // // //             <div>

// // // //               <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_18px_35px_-20px_rgba(249,115,22,0.7)]">
// // // //                 <Flag size={25} />
// // // //               </div>

// // // //               <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
// // // //                 Looking Ahead
// // // //               </p>

// // // //               <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">
// // // //                 The next chapter of our journey is still being written.
// // // //               </p>

// // // //             </div>

// // // //             {/* RIGHT */}

// // // //             <div>

// // // //               <h2 className="text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[64px]">
// // // //                 The Road Does Not
// // // //                 <span className="block text-orange-500">
// // // //                   End Here.
// // // //                 </span>
// // // //               </h2>

// // // //               <div className="mt-8 grid gap-8 sm:grid-cols-2">

// // // //                 <p className="text-base leading-8 text-slate-600">
// // // //                   The future is an opportunity to continue expanding what we
// // // //                   can create, the challenges we can solve, and the people we
// // // //                   can build alongside.
// // // //                 </p>

// // // //                 <p className="text-base leading-8 text-slate-600">
// // // //                   New technology will continue to change the road ahead. Our
// // // //                   goal is to keep learning, adapting, and moving forward with a
// // // //                   clear sense of purpose.
// // // //                 </p>

// // // //               </div>

// // // //               {/* FUTURE DIRECTIONS */}

// // // //               <div className="mt-12 grid gap-5 sm:grid-cols-3">

// // // //                 <div className="border-t-[3px] border-orange-500 pt-5">

// // // //                   <Sparkles size={23} className="text-orange-500" />

// // // //                   <h3 className="mt-4 text-base font-extrabold text-slate-950">
// // // //                     Explore
// // // //                   </h3>

// // // //                   <p className="mt-2 text-sm leading-6 text-slate-500">
// // // //                     Discover ideas and new possibilities.
// // // //                   </p>

// // // //                 </div>

// // // //                 <div className="border-t-[3px] border-orange-400 pt-5">

// // // //                   <Code2 size={23} className="text-orange-500" />

// // // //                   <h3 className="mt-4 text-base font-extrabold text-slate-950">
// // // //                     Create
// // // //                   </h3>

// // // //                   <p className="mt-2 text-sm leading-6 text-slate-500">
// // // //                     Turn opportunities into useful solutions.
// // // //                   </p>

// // // //                 </div>

// // // //                 <div className="border-t-[3px] border-amber-400 pt-5">

// // // //                   <MoveUpRight size={23} className="text-orange-500" />

// // // //                   <h3 className="mt-4 text-base font-extrabold text-slate-950">
// // // //                     Progress
// // // //                   </h3>

// // // //                   <p className="mt-2 text-sm leading-6 text-slate-500">
// // // //                     Keep learning and moving forward.
// // // //                   </p>

// // // //                 </div>

// // // //               </div>

// // // //               <div className="mt-9 flex items-center gap-4 border-t border-orange-200 pt-7">

// // // //                 <MoveUpRight size={21} className="text-orange-500" />

// // // //                 <p className="text-lg font-bold text-slate-900">
// // // //                   Build. Learn. Grow. Then keep going.
// // // //                 </p>

// // // //               </div>

// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //       </section>

// // // //       {/* ====================================================== */}
// // // //       {/* 08 — FINAL CTA                                         */}
// // // //       {/* ====================================================== */}

// // // //       <section
// // // //         className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-20 text-white lg:py-24"
// // // //         style={{
// // // //           backgroundImage:
// // // //             "linear-gradient(120deg, #c2410c, #ea580c, #f97316, #fb923c, #f59e0b, #c2410c)",
// // // //           backgroundSize: "500% 500%",
// // // //           animation: "storyGradient 18s ease-in-out infinite",
// // // //         }}
// // // //       >

// // // //         {/* ANIMATED CIRCLES */}

// // // //         <div className="story-circle-one pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[48px] border-white/10" />

// // // //         <div className="story-circle-two pointer-events-none absolute -bottom-40 left-[18%] h-96 w-96 rounded-full border-[55px] border-white/10" />

// // // //         <div className="story-circle-three pointer-events-none absolute -left-24 top-1/3 h-52 w-52 rounded-full border-[30px] border-white/[0.07]" />

// // // //         {/* CONTENT */}

// // // //         <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

// // // //           <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">

// // // //             {/* LEFT */}

// // // //             <div className="max-w-4xl">

// // // //               <div className="flex items-center gap-3">

// // // //                 <div className="h-[3px] w-10 rounded-full bg-white/80" />

// // // //                 <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/80">
// // // //                   The Journey Continues
// // // //                 </p>

// // // //               </div>

// // // //               <h2 className="mt-6 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">
// // // //                 Every Story Leads
// // // //                 <span className="block text-white/75">
// // // //                   To What Comes Next.
// // // //                 </span>
// // // //               </h2>

// // // //               <p className="mt-7 max-w-2xl text-base leading-8 text-white/85">
// // // //                 Discover the people behind the journey, explore what guides our
// // // //                 work, or start a conversation about the next idea we can build
// // // //                 together.
// // // //               </p>

// // // //             </div>

// // // //             {/* RIGHT BUTTONS */}

// // // //             <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">

// // // //               <Link
// // // //                 href="/company/team"
// // // //                 className="group inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-orange-600 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50"
// // // //               >
// // // //                 Meet Our Team

// // // //                 <ArrowRight
// // // //                   size={17}
// // // //                   className="transition-transform duration-300 group-hover:translate-x-1"
// // // //                 />
// // // //               </Link>

// // // //               <Link
// // // //                 href="/company/about"
// // // //                 className="inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
// // // //               >
// // // //                 Explore Our Culture

// // // //                 <Compass size={17} />
// // // //               </Link>

// // // //             </div>

// // // //           </div>

// // // //           <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-7">

// // // //             <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
// // // //               EasyMaster IT Solutions
// // // //             </p>

// // // //             <p className="text-xs font-semibold tracking-[0.08em] text-white/80">
// // // //               Build • Learn • Grow
// // // //             </p>

// // // //           </div>

// // // //         </div>

// // // //         {/* ANIMATIONS */}

// // // //         <style>{`
// // // //           @keyframes storyGradient {
// // // //             0% {
// // // //               background-position: 0% 50%;
// // // //             }

// // // //             50% {
// // // //               background-position: 100% 50%;
// // // //             }

// // // //             100% {
// // // //               background-position: 0% 50%;
// // // //             }
// // // //           }

// // // //           @keyframes storyCircleOne {
// // // //             0% {
// // // //               transform: translate(0, 0) scale(1);
// // // //             }

// // // //             50% {
// // // //               transform: translate(-30px, 28px) scale(1.08);
// // // //             }

// // // //             100% {
// // // //               transform: translate(0, 0) scale(1);
// // // //             }
// // // //           }

// // // //           @keyframes storyCircleTwo {
// // // //             0% {
// // // //               transform: translate(0, 0) scale(1);
// // // //             }

// // // //             50% {
// // // //               transform: translate(38px, -25px) scale(0.94);
// // // //             }

// // // //             100% {
// // // //               transform: translate(0, 0) scale(1);
// // // //             }
// // // //           }

// // // //           @keyframes storyCircleThree {
// // // //             0% {
// // // //               transform: translate(0, 0);
// // // //             }

// // // //             50% {
// // // //               transform: translate(25px, -20px);
// // // //             }

// // // //             100% {
// // // //               transform: translate(0, 0);
// // // //             }
// // // //           }

// // // //           .story-circle-one {
// // // //             animation: storyCircleOne 18s ease-in-out infinite;
// // // //           }

// // // //           .story-circle-two {
// // // //             animation: storyCircleTwo 22s ease-in-out infinite;
// // // //           }

// // // //           .story-circle-three {
// // // //             animation: storyCircleThree 16s ease-in-out infinite;
// // // //           }

// // // //           @media (prefers-reduced-motion: reduce) {
// // // //             .story-circle-one,
// // // //             .story-circle-two,
// // // //             .story-circle-three {
// // // //               animation: none;
// // // //             }
// // // //           }
// // // //         `}</style>

// // // //       </section>

// // // //     </main>
// // // //   );
// // // // }

// // // // /* ============================================================ */
// // // // /* ROAD CARD                                                    */
// // // // /* ============================================================ */

// // // // function RoadCard({
// // // //   milestone,
// // // // }: {
// // // //   milestone: (typeof milestones)[number];
// // // // }) {

// // // //   const Icon = milestone.icon;

// // // //   return (
// // // //     <div className="group relative transition-all duration-500 hover:-translate-y-1">

// // // //       {/* OUTER GRADIENT BORDER */}

// // // //       <div
// // // //         className={`
// // // //           relative
// // // //           overflow-hidden
// // // //           bg-gradient-to-r
// // // //           ${milestone.tone}
// // // //           p-[1px]
// // // //           shadow-[0_22px_45px_-30px_rgba(234,88,12,0.5)]
// // // //           transition-all
// // // //           duration-500
// // // //         `}
// // // //         style={{
// // // //           clipPath:
// // // //             milestone.side === "right"
// // // //               ? "polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)"
// // // //               : "polygon(34px 0, 100% 0, 100% 100%, 0 100%, 0 34px)",
// // // //         }}
// // // //       >

// // // //         {/* INNER CARD */}

// // // //         <div
// // // //           className="grid min-h-[150px] grid-cols-[110px_1fr] overflow-hidden bg-white"
// // // //           style={{
// // // //             clipPath:
// // // //               milestone.side === "right"
// // // //                 ? "polygon(0 0, calc(100% - 33px) 0, 100% 33px, 100% 100%, 0 100%)"
// // // //                 : "polygon(33px 0, 100% 0, 100% 100%, 0 100%, 0 33px)",
// // // //           }}
// // // //         >

// // // //           {/* YEAR */}

// // // //           <div
// // // //             className={`
// // // //               flex
// // // //               flex-col
// // // //               items-center
// // // //               justify-center
// // // //               bg-gradient-to-br
// // // //               ${milestone.tone}
// // // //               px-4
// // // //               text-white
// // // //             `}
// // // //           >

// // // //             <Icon size={22} strokeWidth={1.7} />

// // // //             <span className="mt-3 text-[32px] font-black tracking-[-0.06em]">
// // // //               {milestone.year}
// // // //             </span>

// // // //           </div>

// // // //           {/* CONTENT */}

// // // //           <div className="relative flex flex-col justify-center px-6 py-5">

// // // //             <h3 className="text-xl font-extrabold leading-tight tracking-[-0.035em] text-slate-950 transition-colors duration-300 group-hover:text-orange-600">
// // // //               {milestone.title}
// // // //             </h3>

// // // //             <p className="mt-2 text-sm leading-6 text-slate-600">
// // // //               {milestone.description}
// // // //             </p>

// // // //             <div className="mt-4 h-[3px] w-8 rounded-full bg-orange-400 transition-all duration-500 group-hover:w-16" />

// // // //           </div>

// // // //         </div>

// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }















// // // import Link from "next/link";
// // // import {
// // //   ArrowRight,
// // //   BookOpen,
// // //   Code2,
// // //   Compass,
// // //   Flag,
// // //   Layers3,
// // //   Lightbulb,
// // //   MoveUpRight,
// // //   Rocket,
// // //   Sparkles,
// // //   Target,
// // //   Users,
// // // } from "lucide-react";

// // // /* ============================================================ */
// // // /* JOURNEY DATA                                                 */
// // // /* ============================================================ */

// // // const milestones = [
// // //   {
// // //     year: "2022",
// // //     title: "Where It Started",
// // //     description:
// // //       "The first step began with curiosity, experimentation, and the determination to turn ideas into working digital solutions.",
// // //     icon: Lightbulb,
// // //     side: "right",
// // //     tone: "from-[#c2410c] via-[#ea580c] to-[#f97316]",
// // //   },
// // //   {
// // //     year: "2023",
// // //     title: "Growing Through Creativity",
// // //     description:
// // //       "Creative thinking became an important part of how we explored problems, shaped ideas, and approached new opportunities.",
// // //     icon: Sparkles,
// // //     side: "left",
// // //     tone: "from-[#ea580c] via-[#f97316] to-[#fb923c]",
// // //   },
// // //   {
// // //     year: "2024",
// // //     title: "Entering the Digital World",
// // //     description:
// // //       "Our experience expanded through digital projects that strengthened our understanding of technology, design, and user experience.",
// // //     icon: Code2,
// // //     side: "right",
// // //     tone: "from-[#f97316] via-[#fb923c] to-[#f59e0b]",
// // //   },
// // //   {
// // //     year: "2025",
// // //     title: "Expanding Our Capabilities",
// // //     description:
// // //       "New challenges pushed us to strengthen our skills, improve our processes, and think beyond individual project requirements.",
// // //     icon: Layers3,
// // //     side: "left",
// // //     tone: "from-[#fb923c] via-[#f59e0b] to-[#fbbf24]",
// // //   },
// // //   {
// // //     year: "2026",
// // //     title: "The Beginning of Something Bigger",
// // //     description:
// // //       "The journey continues with a clearer direction, stronger foundations, and a growing vision for what EasyMaster can become.",
// // //     icon: Rocket,
// // //     side: "right",
// // //     tone: "from-[#f97316] via-[#f59e0b] to-[#fbbf24]",
// // //   },
// // // ];

// // // /* ============================================================ */
// // // /* CHALLENGES DATA                                              */
// // // /* ============================================================ */

// // // const challenges = [
// // //   {
// // //     number: "01",
// // //     title: "Learning as We Built",
// // //     description:
// // //       "The early stages called for curiosity, patience, and a willingness to learn through hands-on experimentation.",
// // //     icon: Lightbulb,
// // //     label: "Continuous Learning",
// // //   },
// // //   {
// // //     number: "02",
// // //     title: "Turning Ideas into Solutions",
// // //     description:
// // //       "Moving from an initial idea to a working digital experience meant exploring possibilities, solving problems, and refining the details.",
// // //     icon: Code2,
// // //     label: "Problem Solving",
// // //   },
// // //   {
// // //     number: "03",
// // //     title: "Adapting to Change",
// // //     description:
// // //       "As technology and opportunities evolved, we continued improving our skills and the way we approached new challenges.",
// // //     icon: Layers3,
// // //     label: "Continuous Improvement",
// // //   },
// // // ];

// // // /* ============================================================ */
// // // /* STORY NUMBERS DATA                                           */
// // // /* ============================================================ */

// // // const storyNumbers = [
// // //   {
// // //     number: "2022",
// // //     label: "Where It Began",
// // //     description: "The first step of our journey.",
// // //   },
// // //   {
// // //     number: "05",
// // //     label: "Journey Milestones",
// // //     description: "Five chapters along our timeline.",
// // //   },
// // //   {
// // //     number: "2026",
// // //     label: "Still Growing",
// // //     description: "A journey that continues to evolve.",
// // //   },
// // //   {
// // //     number: "∞",
// // //     label: "Future Possibilities",
// // //     description: "More ideas, opportunities, and possibilities ahead.",
// // //   },
// // // ];

// // // /* ============================================================ */
// // // /* PAGE                                                         */
// // // /* ============================================================ */

// // // export default function OurStoryPage() {
// // //   return (
// // //     <main className="overflow-hidden bg-white text-slate-950">

// // //       {/* ====================================================== */}
// // //       {/* 01 — HERO                                              */}
// // //       {/* ====================================================== */}

// // //       <section className="relative overflow-hidden px-6 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-24 lg:pt-40">
// // //         <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-orange-50 via-white to-white" />

// // //         <div className="pointer-events-none absolute -right-32 top-10 h-[430px] w-[430px] rounded-full border-[70px] border-orange-100/60" />

// // //         <div className="pointer-events-none absolute -left-52 top-[55%] h-[380px] w-[380px] rounded-full bg-orange-100/40 blur-[100px]" />

// // //         <div className="relative mx-auto max-w-7xl">
// // //           <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

// // //             {/* LEFT */}
// // //             <div>
// // //               <div className="flex items-center gap-3">
// // //                 <span className="h-[3px] w-10 bg-orange-500" />

// // //                 <p className="text-xs font-black uppercase tracking-[0.24em] text-orange-500">
// // //                   Our Story
// // //                 </p>
// // //               </div>

// // //               <h1 className="mt-6 max-w-5xl text-5xl font-extrabold leading-[0.96] tracking-[-0.055em] sm:text-6xl lg:text-[82px]">
// // //                 Built Through
// // //                 <span className="block text-orange-500">
// // //                   Every Step Forward.
// // //                 </span>
// // //               </h1>

// // //               <p className="mt-8 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
// // //                 EasyMaster&apos;s story is a journey of learning, creativity,
// // //                 experimentation, and continuous progress — shaped one project,
// // //                 one challenge, and one experience at a time.
// // //               </p>
// // //             </div>

// // //             {/* RIGHT */}
// // //             <div className="relative lg:pb-2">
// // //               <div
// // //                 className="relative overflow-hidden bg-slate-950 px-7 py-8 text-white sm:px-8"
// // //                 style={{
// // //                   clipPath:
// // //                     "polygon(0 0, calc(100% - 42px) 0, 100% 42px, 100% 100%, 0 100%)",
// // //                 }}
// // //               >
// // //                 <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-400">
// // //                   The Journey
// // //                 </p>

// // //                 <div className="mt-6 flex items-end justify-between gap-6">
// // //                   <div>
// // //                     <p className="text-5xl font-black tracking-[-0.06em]">
// // //                       2022
// // //                     </p>

// // //                     <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
// // //                       Starting Point
// // //                     </p>
// // //                   </div>

// // //                   <ArrowRight
// // //                     size={32}
// // //                     strokeWidth={1.4}
// // //                     className="mb-3 text-orange-400"
// // //                   />

// // //                   <div className="text-right">
// // //                     <p className="text-5xl font-black tracking-[-0.06em] text-orange-400">
// // //                       Now
// // //                     </p>

// // //                     <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
// // //                       Still Moving
// // //                     </p>
// // //                   </div>
// // //                 </div>

// // //                 <div className="mt-8 h-[3px] w-full bg-slate-800">
// // //                   <div className="h-full w-[82%] bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400" />
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           <div className="mt-16 flex items-center gap-4">
// // //             <div className="h-px flex-1 bg-orange-200" />

// // //             <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-500">
// // //               Build • Learn • Grow
// // //             </p>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ====================================================== */}
// // //       {/* 02 — WHERE IT BEGAN                                    */}
// // //       {/* ====================================================== */}

// // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // //         <div className="mx-auto max-w-7xl">
// // //           <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

// // //             {/* LEFT */}
// // //             <div>
// // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // //                 Where It Began
// // //               </p>

// // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // //                 Every Big Journey
// // //                 <span className="block text-orange-500">
// // //                   Begins Small.
// // //                 </span>
// // //               </h2>

// // //               <div className="mt-7 flex items-center gap-3">
// // //                 <div className="h-[3px] w-14 bg-orange-500" />
// // //                 <div className="h-px w-24 bg-orange-200" />
// // //               </div>
// // //             </div>

// // //             {/* RIGHT */}
// // //             <div className="relative border-t-2 border-slate-950 pt-8">
// // //               <span className="pointer-events-none absolute -top-5 right-0 text-[120px] font-black leading-none tracking-[-0.08em] text-orange-500/[0.06]">
// // //                 01
// // //               </span>

// // //               <div className="relative grid gap-8 sm:grid-cols-2">
// // //                 <p className="text-base leading-8 text-slate-600">
// // //                   EasyMaster began with curiosity and a willingness to explore
// // //                   what could be created through technology. The early stage was
// // //                   less about having every answer and more about being willing
// // //                   to learn by building.
// // //                 </p>

// // //                 <p className="text-base leading-8 text-slate-600">
// // //                   Small experiments gradually became meaningful projects.
// // //                   Challenges became lessons, and each experience helped shape
// // //                   a clearer understanding of how technology, design, and
// // //                   problem-solving could work together.
// // //                 </p>
// // //               </div>

// // //               <div className="mt-8 border-l-[3px] border-orange-500 bg-orange-50 px-6 py-5">
// // //                 <p className="text-sm font-bold leading-7 text-slate-800">
// // //                   The first step was not about knowing exactly where the road
// // //                   would lead. It was simply about being willing to start.
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ====================================================== */}
// // //       {/* 03 — THE ROAD / JOURNEY                                */}
// // //       {/* ====================================================== */}

// // //       <section className="relative overflow-hidden bg-[#fafafa] px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
// // //         <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[500px] -translate-x-1/2 bg-orange-100/30 blur-[150px]" />

// // //         <div className="relative mx-auto max-w-7xl">

// // //           {/* HEADER */}
// // //           <div className="mx-auto max-w-3xl text-center">
// // //             <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // //               The Road So Far
// // //             </p>

// // //             <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[60px]">
// // //               One Journey.
// // //               <span className="block text-orange-500">
// // //                 Many Turning Points.
// // //               </span>
// // //             </h2>

// // //             <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
// // //               Each stage added something new to the journey — new skills,
// // //               stronger thinking, wider possibilities, and a clearer direction.
// // //             </p>
// // //           </div>

// // //           {/* DESKTOP ROAD */}

// // //           <div className="relative mt-20 hidden min-h-[1180px] lg:block">

// // //             {/* ROAD SVG */}
// // //             <svg
// // //               viewBox="0 0 1000 1180"
// // //               className="pointer-events-none absolute left-1/2 top-0 h-full w-[760px] -translate-x-1/2"
// // //               fill="none"
// // //               preserveAspectRatio="none"
// // //             >
// // //               <path
// // //                 d="
// // //                   M500 1130
// // //                   L500 1030
// // //                   C500 950 620 950 650 950
// // //                   L760 950
// // //                   C850 950 850 790 760 790
// // //                   L320 790
// // //                   C220 790 220 620 320 620
// // //                   L720 620
// // //                   C820 620 820 450 720 450
// // //                   L310 450
// // //                   C210 450 210 270 310 270
// // //                   L670 270
// // //                   C760 270 760 160 760 120
// // //                   L760 65
// // //                 "
// // //                 stroke="#3f3f46"
// // //                 strokeWidth="68"
// // //                 strokeLinecap="round"
// // //                 strokeLinejoin="round"
// // //               />

// // //               <path
// // //                 d="
// // //                   M500 1130
// // //                   L500 1030
// // //                   C500 950 620 950 650 950
// // //                   L760 950
// // //                   C850 950 850 790 760 790
// // //                   L320 790
// // //                   C220 790 220 620 320 620
// // //                   L720 620
// // //                   C820 620 820 450 720 450
// // //                   L310 450
// // //                   C210 450 210 270 310 270
// // //                   L670 270
// // //                   C760 270 760 160 760 120
// // //                   L760 65
// // //                 "
// // //                 stroke="white"
// // //                 strokeWidth="4"
// // //                 strokeLinecap="round"
// // //                 strokeLinejoin="round"
// // //                 strokeDasharray="22 22"
// // //               />
// // //             </svg>

// // //             {/* START FLAG */}
// // //             <div className="absolute bottom-[1%] left-[42%] z-20 flex items-center gap-3">
// // //               <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white shadow-lg">
// // //                 <Flag size={20} />
// // //               </div>

// // //               <div>
// // //                 <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-500">
// // //                   Start
// // //                 </p>
// // //                 <p className="text-sm font-bold text-slate-950">2022</p>
// // //               </div>
// // //             </div>

// // //             {/* 2022 */}
// // //             <div className="absolute bottom-[9%] right-[2%] w-[420px]">
// // //               <RoadCard milestone={milestones[0]} />
// // //             </div>

// // //             {/* 2023 */}
// // //             <div className="absolute bottom-[26%] left-[1%] w-[420px]">
// // //               <RoadCard milestone={milestones[1]} />
// // //             </div>

// // //             {/* 2024 */}
// // //             <div className="absolute bottom-[43%] right-[1%] w-[420px]">
// // //               <RoadCard milestone={milestones[2]} />
// // //             </div>

// // //             {/* 2025 */}
// // //             <div className="absolute bottom-[61%] left-[1%] w-[420px]">
// // //               <RoadCard milestone={milestones[3]} />
// // //             </div>

// // //             {/* 2026 */}
// // //             <div className="absolute bottom-[78%] right-[2%] w-[420px]">
// // //               <RoadCard milestone={milestones[4]} />
// // //             </div>

// // //             {/* FUTURE */}
// // //             <div className="absolute right-[7%] top-[-1%] z-20">
// // //               <div className="flex items-center gap-4">
// // //                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_18px_40px_-20px_rgba(249,115,22,0.7)]">
// // //                   <Flag size={26} />
// // //                 </div>

// // //                 <div>
// // //                   <p className="text-[10px] font-black uppercase tracking-[0.22em] text-orange-500">
// // //                     Next
// // //                   </p>

// // //                   <p className="text-3xl font-black tracking-[-0.04em] text-slate-950">
// // //                     Future
// // //                   </p>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* MOBILE JOURNEY */}

// // //           <div className="relative mt-14 space-y-5 lg:hidden">
// // //             <div className="absolute bottom-0 left-[25px] top-0 w-[3px] bg-orange-100" />

// // //             {milestones.map((milestone) => {
// // //               const Icon = milestone.icon;

// // //               return (
// // //                 <div
// // //                   key={milestone.year}
// // //                   className="relative grid grid-cols-[52px_1fr] gap-4"
// // //                 >
// // //                   <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-orange-500 text-white">
// // //                     <Icon size={19} />
// // //                   </div>

// // //                   <div className="border border-orange-100 bg-white p-5">
// // //                     <p className="text-3xl font-black tracking-[-0.05em] text-orange-500">
// // //                       {milestone.year}
// // //                     </p>

// // //                     <h3 className="mt-2 text-xl font-extrabold tracking-[-0.03em]">
// // //                       {milestone.title}
// // //                     </h3>

// // //                     <p className="mt-3 text-sm leading-7 text-slate-600">
// // //                       {milestone.description}
// // //                     </p>
// // //                   </div>
// // //                 </div>
// // //               );
// // //             })}

// // //             <div className="relative grid grid-cols-[52px_1fr] gap-4">
// // //               <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-slate-950 text-white">
// // //                 <Flag size={19} />
// // //               </div>

// // //               <div className="bg-slate-950 p-5 text-white">
// // //                 <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
// // //                   Future
// // //                 </p>

// // //                 <p className="mt-2 text-2xl font-extrabold">
// // //                   Build. Learn. Grow.
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ====================================================== */}
// // //       {/* 04 — THE CHALLENGES THAT SHAPED US                     */}
// // //       {/* ====================================================== */}

// // //       <section className="relative overflow-hidden px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // //         <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-orange-100/50 blur-[100px]" />

// // //         <div className="relative mx-auto max-w-7xl">

// // //           {/* HEADER */}
// // //           <div className="grid items-end gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
// // //             <div>
// // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // //                 The Challenges That Shaped Us
// // //               </p>

// // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // //                 Every Challenge
// // //                 <span className="block text-orange-500">
// // //                   Became a Lesson.
// // //                 </span>
// // //               </h2>
// // //             </div>

// // //             <div className="border-t-2 border-slate-950 pt-6">
// // //               <p className="max-w-2xl text-base leading-8 text-slate-600">
// // //                 Every journey comes with moments that test our thinking,
// // //                 patience, and ability to adapt. Those moments became valuable
// // //                 learning experiences that helped shape how we approach our
// // //                 work today.
// // //               </p>
// // //             </div>
// // //           </div>

// // //           {/* CHALLENGE CARDS */}
// // //           <div className="mt-12 grid gap-5 md:grid-cols-3">
// // //             {challenges.map((item) => {
// // //               const Icon = item.icon;

// // //               return (
// // //                 <div
// // //                   key={item.number}
// // //                   className="group relative overflow-hidden border border-orange-100 bg-[#fafafa] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-orange-300 hover:bg-orange-50/70 sm:p-8"
// // //                   style={{
// // //                     clipPath:
// // //                       "polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 0 100%)",
// // //                   }}
// // //                 >
// // //                   <span className="pointer-events-none absolute -right-1 -top-4 text-[100px] font-black leading-none tracking-[-0.08em] text-orange-500/[0.05] transition-colors duration-500 group-hover:text-orange-500/[0.09]">
// // //                     {item.number}
// // //                   </span>

// // //                   <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-orange-500 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
// // //                     <Icon size={23} strokeWidth={1.7} />
// // //                   </div>

// // //                   <p className="relative mt-8 text-[10px] font-black uppercase tracking-[0.2em] text-orange-500">
// // //                     {item.label}
// // //                   </p>

// // //                   <h3 className="relative mt-3 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950">
// // //                     {item.title}
// // //                   </h3>

// // //                   <p className="relative mt-4 text-sm leading-7 text-slate-600">
// // //                     {item.description}
// // //                   </p>

// // //                   <div className="relative mt-7 h-[3px] w-10 bg-orange-400 transition-all duration-500 group-hover:w-20" />
// // //                 </div>
// // //               );
// // //             })}
// // //           </div>

// // //           {/* BOTTOM STATEMENT */}
// // //           <div className="mt-8 flex flex-col gap-4 border-l-[3px] border-orange-500 bg-orange-50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
// // //             <p className="max-w-3xl text-sm font-bold leading-7 text-slate-800 sm:text-base">
// // //               We see challenges not simply as obstacles, but as opportunities
// // //               to learn, improve, and move forward with greater confidence.
// // //             </p>

// // //             <span className="shrink-0 text-xs font-black uppercase tracking-[0.16em] text-orange-500">
// // //               Keep Moving Forward
// // //             </span>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ====================================================== */}
// // //       {/* 05 — WHAT CHANGED ALONG THE WAY                        */}
// // //       {/* ====================================================== */}

// // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // //         <div className="mx-auto max-w-7xl">
// // //           <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">

// // //             {/* LEFT */}
// // //             <div>
// // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // //                 More Than Milestones
// // //               </p>

// // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // //                 The Journey Changed
// // //                 <span className="block text-orange-500">
// // //                   How We Think.
// // //                 </span>
// // //               </h2>

// // //               <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
// // //                 Progress was not only about doing more. It changed the way we
// // //                 approached problems, collaboration, design, and technology.
// // //               </p>
// // //             </div>

// // //             {/* RIGHT */}
// // //             <div className="border-y-2 border-slate-950">
// // //               {[
// // //                 {
// // //                   number: "01",
// // //                   title: "From Features to Purpose",
// // //                   text: "We learned to look beyond what a product can do and focus more closely on why it should exist.",
// // //                   icon: Target,
// // //                 },
// // //                 {
// // //                   number: "02",
// // //                   title: "From Individual Ideas to Collaboration",
// // //                   text: "Different perspectives helped us make stronger decisions and create more thoughtful outcomes.",
// // //                   icon: Users,
// // //                 },
// // //                 {
// // //                   number: "03",
// // //                   title: "From Completion to Improvement",
// // //                   text: "Finishing a project became another starting point for learning, feedback, and refinement.",
// // //                   icon: BookOpen,
// // //                 },
// // //               ].map((item) => {
// // //                 const Icon = item.icon;

// // //                 return (
// // //                   <div
// // //                     key={item.number}
// // //                     className="group grid gap-5 border-b border-orange-200 py-8 last:border-b-0 sm:grid-cols-[60px_1fr_auto] sm:items-center"
// // //                   >
// // //                     <div className="flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 text-orange-500 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
// // //                       <Icon size={18} />
// // //                     </div>

// // //                     <div>
// // //                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-400">
// // //                         Shift {item.number}
// // //                       </p>

// // //                       <h3 className="mt-1 text-xl font-extrabold tracking-[-0.03em]">
// // //                         {item.title}
// // //                       </h3>

// // //                       <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
// // //                         {item.text}
// // //                       </p>
// // //                     </div>

// // //                     <span className="hidden text-5xl font-black tracking-[-0.07em] text-orange-500/[0.08] sm:block">
// // //                       {item.number}
// // //                     </span>
// // //                   </div>
// // //                 );
// // //               })}
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ====================================================== */}
// // //       {/* 06 — STORY STATEMENT                                   */}
// // //       {/* ====================================================== */}

// // //       <section className="relative overflow-hidden bg-slate-950 px-6 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
// // //         <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border-[55px] border-orange-500/10" />

// // //         <div className="mx-auto max-w-7xl">
// // //           <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
// // //             <div>
// // //               <Compass
// // //                 size={42}
// // //                 strokeWidth={1.3}
// // //                 className="text-orange-400"
// // //               />

// // //               <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
// // //                 What the Journey Taught Us
// // //               </p>
// // //             </div>

// // //             <div>
// // //               <p className="text-3xl font-extrabold leading-[1.25] tracking-[-0.04em] text-white sm:text-4xl lg:text-[48px]">
// // //                 “Growth is not simply about how far we move. It is about{" "}
// // //                 <span className="text-orange-400">
// // //                   what we learn along the way
// // //                 </span>{" "}
// // //                 and how that learning changes what we build next.”
// // //               </p>

// // //               <div className="mt-9 h-[3px] w-20 bg-orange-500" />
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ====================================================== */}
// // //       {/* 07 — EASYMASTER TODAY                                  */}
// // //       {/* ====================================================== */}

// // //       <section className="px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
// // //         <div className="mx-auto max-w-7xl">
// // //           <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">

// // //             {/* LEFT */}
// // //             <div>
// // //               <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // //                 EasyMaster Today
// // //               </p>

// // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[58px]">
// // //                 Stronger Foundations.
// // //                 <span className="block text-orange-500">
// // //                   Bigger Possibilities.
// // //                 </span>
// // //               </h2>

// // //               <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">
// // //                 Today, EasyMaster brings together technology, design,
// // //                 creativity, and continuous learning to approach digital
// // //                 challenges with greater clarity and purpose.
// // //               </p>

// // //               <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
// // //                 The experience behind us has strengthened the foundation, but
// // //                 the mindset remains the same: stay curious, keep learning, and
// // //                 continue improving.
// // //               </p>
// // //             </div>

// // //             {/* RIGHT */}
// // //             <div
// // //               className="relative overflow-hidden bg-orange-50 p-8 sm:p-10"
// // //               style={{
// // //                 clipPath:
// // //                   "polygon(0 0, calc(100% - 38px) 0, 100% 38px, 100% 100%, 0 100%)",
// // //               }}
// // //             >
// // //               <span className="absolute -bottom-6 right-3 text-[130px] font-black leading-none tracking-[-0.08em] text-orange-500/[0.06]">
// // //                 NOW
// // //               </span>

// // //               <Rocket
// // //                 size={32}
// // //                 strokeWidth={1.5}
// // //                 className="text-orange-500"
// // //               />

// // //               <p className="mt-8 text-[10px] font-black uppercase tracking-[0.22em] text-orange-500">
// // //                 Current Direction
// // //               </p>

// // //               <p className="relative z-10 mt-3 text-3xl font-extrabold leading-tight tracking-[-0.04em]">
// // //                 Learn More.
// // //                 <br />
// // //                 Build Better.
// // //                 <br />
// // //                 Go Further.
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ====================================================== */}
// // //       {/* 08 — OUR STORY IN NUMBERS                              */}
// // //       {/* ====================================================== */}

// // //       <section className="relative overflow-hidden bg-[#fafafa] px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
// // //         <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-100/50 blur-[120px]" />

// // //         <div className="pointer-events-none absolute -right-28 bottom-0 h-80 w-80 rounded-full border-[55px] border-orange-100/50" />

// // //         <div className="relative mx-auto max-w-7xl">

// // //           {/* HEADER */}
// // //           <div className="mx-auto max-w-3xl text-center">
// // //             <p className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
// // //               Our Story in Numbers
// // //             </p>

// // //             <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[60px]">
// // //               A Journey Told
// // //               <span className="block text-orange-500">
// // //                 Through Milestones.
// // //               </span>
// // //             </h2>

// // //             <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
// // //               Every number represents a moment, a stage, or an opportunity
// // //               that forms part of the EasyMaster story.
// // //             </p>
// // //           </div>

// // //           {/* NUMBERS GRID */}
// // //           <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
// // //             {storyNumbers.map((item, index) => (
// // //               <div
// // //                 key={item.label}
// // //                 className="group relative overflow-hidden border border-orange-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-orange-300 sm:p-8"
// // //                 style={{
// // //                   clipPath:
// // //                     "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)",
// // //                 }}
// // //               >
// // //                 <span className="absolute -right-1 -top-5 text-[100px] font-black leading-none tracking-[-0.08em] text-orange-500/[0.045] transition-colors duration-500 group-hover:text-orange-500/[0.09]">
// // //                   0{index + 1}
// // //                 </span>

// // //                 <div className="relative">
// // //                   <div className="h-[3px] w-10 bg-orange-500 transition-all duration-500 group-hover:w-16" />

// // //                   <p className="mt-8 text-5xl font-black tracking-[-0.07em] text-orange-500 sm:text-[54px]">
// // //                     {item.number}
// // //                   </p>

// // //                   <h3 className="mt-4 text-lg font-extrabold tracking-[-0.03em] text-slate-950">
// // //                     {item.label}
// // //                   </h3>

// // //                   <p className="mt-3 text-sm leading-7 text-slate-600">
// // //                     {item.description}
// // //                   </p>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>

// // //           {/* BOTTOM LINE */}
// // //           <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
// // //             <span className="h-[3px] w-10 bg-orange-500" />

// // //             <p className="text-sm font-bold leading-7 text-slate-700">
// // //               The numbers mark our journey. The story is still being written.
// // //             </p>

// // //             <span className="h-[3px] w-10 bg-orange-500" />
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ====================================================== */}
// // //       {/* 09 — FUTURE                                            */}
// // //       {/* ====================================================== */}

// // //       <section className="relative overflow-hidden px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
// // //         <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-amber-50" />

// // //         <div className="relative mx-auto max-w-7xl">
// // //           <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

// // //             {/* LEFT */}
// // //             <div>
// // //               <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_18px_35px_-20px_rgba(249,115,22,0.7)]">
// // //                 <Flag size={25} />
// // //               </div>

// // //               <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
// // //                 Future
// // //               </p>
// // //             </div>

// // //             {/* RIGHT */}
// // //             <div>
// // //               <h2 className="text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">
// // //                 The Road Does Not
// // //                 <span className="block text-orange-500">
// // //                   End Here.
// // //                 </span>
// // //               </h2>

// // //               <div className="mt-8 grid gap-8 sm:grid-cols-2">
// // //                 <p className="text-base leading-8 text-slate-600">
// // //                   The future is an opportunity to continue expanding what we
// // //                   can create, the challenges we can solve, and the people we
// // //                   can build alongside.
// // //                 </p>

// // //                 <p className="text-base leading-8 text-slate-600">
// // //                   New technology will continue to change the road ahead. Our
// // //                   goal is to keep learning, adapting, and moving forward with a
// // //                   clear sense of purpose.
// // //                 </p>
// // //               </div>

// // //               <div className="mt-9 flex items-center gap-4 border-t border-orange-200 pt-7">
// // //                 <MoveUpRight size={21} className="text-orange-500" />

// // //                 <p className="text-lg font-bold text-slate-900">
// // //                   Build. Learn. Grow. Then keep going.
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ====================================================== */}
// // //       {/* FINAL CTA                                              */}
// // //       {/* ====================================================== */}

// // //       <section
// // //         className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-20 text-white lg:py-24"
// // //         style={{
// // //           backgroundImage:
// // //             "linear-gradient(120deg, #c2410c, #ea580c, #f97316, #fb923c, #f59e0b, #c2410c)",
// // //           backgroundSize: "500% 500%",
// // //           animation: "storyGradient 18s ease-in-out infinite",
// // //         }}
// // //       >
// // //         <div className="story-circle-one pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[48px] border-white/10" />

// // //         <div className="story-circle-two pointer-events-none absolute -bottom-40 left-[18%] h-96 w-96 rounded-full border-[55px] border-white/10" />

// // //         <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
// // //           <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
// // //             <div className="max-w-4xl">
// // //               <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
// // //                 The Journey Continues
// // //               </p>

// // //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">
// // //                 Every Story Leads
// // //                 <span className="block text-white/75">
// // //                   To What Comes Next.
// // //                 </span>
// // //               </h2>

// // //               <p className="mt-7 max-w-2xl text-base leading-8 text-white/85">
// // //                 Discover the people behind the journey, explore what guides our
// // //                 work, or start a conversation about the next idea we can build
// // //                 together.
// // //               </p>
// // //             </div>

// // //             <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
// // //               <Link
// // //                 href="/company/team"
// // //                 className="group inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-orange-600 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50"
// // //               >
// // //                 Meet Our Team

// // //                 <ArrowRight
// // //                   size={17}
// // //                   className="transition-transform duration-300 group-hover:translate-x-1"
// // //                 />
// // //               </Link>

// // //               <Link
// // //                 href="/company/about"
// // //                 className="inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
// // //               >
// // //                 Explore Our Culture
// // //                 <Compass size={17} />
// // //               </Link>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         <style>{`
// // //           @keyframes storyGradient {
// // //             0% {
// // //               background-position: 0% 50%;
// // //             }

// // //             50% {
// // //               background-position: 100% 50%;
// // //             }

// // //             100% {
// // //               background-position: 0% 50%;
// // //             }
// // //           }

// // //           @keyframes storyCircleOne {
// // //             0% {
// // //               transform: translate(0, 0) scale(1);
// // //             }

// // //             50% {
// // //               transform: translate(-30px, 28px) scale(1.08);
// // //             }

// // //             100% {
// // //               transform: translate(0, 0) scale(1);
// // //             }
// // //           }

// // //           @keyframes storyCircleTwo {
// // //             0% {
// // //               transform: translate(0, 0) scale(1);
// // //             }

// // //             50% {
// // //               transform: translate(38px, -25px) scale(0.94);
// // //             }

// // //             100% {
// // //               transform: translate(0, 0) scale(1);
// // //             }
// // //           }

// // //           .story-circle-one {
// // //             animation: storyCircleOne 18s ease-in-out infinite;
// // //           }

// // //           .story-circle-two {
// // //             animation: storyCircleTwo 22s ease-in-out infinite;
// // //           }

// // //           @media (prefers-reduced-motion: reduce) {
// // //             .story-circle-one,
// // //             .story-circle-two {
// // //               animation: none;
// // //             }
// // //           }
// // //         `}</style>
// // //       </section>
// // //     </main>
// // //   );
// // // }

// // // /* ============================================================ */
// // // /* ROAD CARD                                                    */
// // // /* ============================================================ */

// // // function RoadCard({
// // //   milestone,
// // // }: {
// // //   milestone: (typeof milestones)[number];
// // // }) {
// // //   const Icon = milestone.icon;

// // //   return (
// // //     <div className="group relative">
// // //       <div
// // //         className={`
// // //           relative
// // //           overflow-hidden
// // //           bg-gradient-to-r
// // //           ${milestone.tone}
// // //           p-[1px]
// // //           shadow-[0_22px_45px_-30px_rgba(234,88,12,0.5)]
// // //           transition-all
// // //           duration-500
// // //           group-hover:-translate-y-1
// // //         `}
// // //         style={{
// // //           clipPath:
// // //             milestone.side === "right"
// // //               ? "polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)"
// // //               : "polygon(34px 0, 100% 0, 100% 100%, 0 100%, 0 34px)",
// // //         }}
// // //       >
// // //         <div
// // //           className="grid min-h-[150px] grid-cols-[110px_1fr] overflow-hidden bg-white"
// // //           style={{
// // //             clipPath:
// // //               milestone.side === "right"
// // //                 ? "polygon(0 0, calc(100% - 33px) 0, 100% 33px, 100% 100%, 0 100%)"
// // //                 : "polygon(33px 0, 100% 0, 100% 100%, 0 100%, 0 33px)",
// // //           }}
// // //         >
// // //           {/* YEAR */}
// // //           <div
// // //             className={`
// // //               flex
// // //               flex-col
// // //               items-center
// // //               justify-center
// // //               bg-gradient-to-br
// // //               ${milestone.tone}
// // //               px-4
// // //               text-white
// // //             `}
// // //           >
// // //             <Icon size={22} strokeWidth={1.7} />

// // //             <span className="mt-3 text-[32px] font-black tracking-[-0.06em]">
// // //               {milestone.year}
// // //             </span>
// // //           </div>

// // //           {/* CONTENT */}
// // //           <div className="relative flex flex-col justify-center px-6 py-5">
// // //             <h3 className="text-xl font-extrabold leading-tight tracking-[-0.035em] text-slate-950">
// // //               {milestone.title}
// // //             </h3>

// // //             <p className="mt-2 text-sm leading-6 text-slate-600">
// // //               {milestone.description}
// // //             </p>

// // //             <div className="mt-4 h-[3px] w-8 bg-orange-400 transition-all duration-500 group-hover:w-16" />
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }








// // import Link from "next/link";
// // import { Plus_Jakarta_Sans } from "next/font/google";
// // import {
// //   ArrowUpRight,
// //   ArrowDown,
// //   ArrowRight,
// //   BookOpen,
// //   Code2,
// //   Compass,
// //   Flag,
// //   Layers3,
// //   Lightbulb,
// //   MoveUpRight,
// //   Rocket,
// //   Sparkles,
// //   Target,
// //   Users,
// // } from "lucide-react";

// // /* ============================================================ */
// // /* FONT                                                         */
// // /* ============================================================ */

// // const plusJakarta = Plus_Jakarta_Sans({
// //   subsets: ["latin"],
// //   weight: ["400", "500", "600", "700", "800"],
// // });

// // /* ============================================================ */
// // /* JOURNEY DATA                                                 */
// // /* ============================================================ */

// // const milestones = [
// //   {
// //     year: "2022",
// //     title: "Where It Started",
// //     description:
// //       "The first step began with curiosity, experimentation, and the determination to turn ideas into working digital solutions.",
// //     icon: Lightbulb,
// //     side: "right",
// //     tone: "from-[#c2410c] via-[#ea580c] to-[#f97316]",
// //   },
// //   {
// //     year: "2023",
// //     title: "Growing Through Creativity",
// //     description:
// //       "Creative thinking became an important part of how we explored problems, shaped ideas, and approached new opportunities.",
// //     icon: Sparkles,
// //     side: "left",
// //     tone: "from-[#ea580c] via-[#f97316] to-[#fb923c]",
// //   },
// //   {
// //     year: "2024",
// //     title: "Entering the Digital World",
// //     description:
// //       "Our experience expanded through digital projects that strengthened our understanding of technology, design, and user experience.",
// //     icon: Code2,
// //     side: "right",
// //     tone: "from-[#f97316] via-[#fb923c] to-[#f59e0b]",
// //   },
// //   {
// //     year: "2025",
// //     title: "Expanding Our Capabilities",
// //     description:
// //       "New challenges pushed us to strengthen our skills, improve our processes, and think beyond individual project requirements.",
// //     icon: Layers3,
// //     side: "left",
// //     tone: "from-[#fb923c] via-[#f59e0b] to-[#fbbf24]",
// //   },
// //   {
// //     year: "2026",
// //     title: "The Beginning of Something Bigger",
// //     description:
// //       "The journey continues with a clearer direction, stronger foundations, and a growing vision for what EasyMaster can become.",
// //     icon: Rocket,
// //     side: "right",
// //     tone: "from-[#f97316] via-[#f59e0b] to-[#fbbf24]",
// //   },
// // ];

// // const journeyItems = [
// //   { number: "01", label: "Curiosity" },
// //   { number: "02", label: "Creativity" },
// //   { number: "03", label: "Possibility" },
// // ];

// //  const ideas: [string, string][] = [
// //     ["01", "Curiosity"],
// //     ["02", "Creativity"],
// //     ["03", "Possibility"],
// //   ];
// // /* ============================================================ */
// // /* CHALLENGES DATA                                              */
// // /* ============================================================ */

// // const challenges = [
// //   {
// //     number: "01",
// //     title: "Learning Through Uncertainty",
// //     description:
// //       "The early stages required curiosity, patience, and a willingness to learn through hands-on experimentation.",
// //     label: "Continuous Learning",
// //     icon: Lightbulb,
// //   },
// //   {
// //     number: "02",
// //     title: "Turning Ideas into Solutions",
// //     description:
// //       "Moving from an initial idea to a working digital experience meant exploring possibilities, solving problems, and refining details.",
// //     label: "Problem Solving",
// //     icon: Code2,
// //   },
// //   {
// //     number: "03",
// //     title: "Adapting to Change",
// //     description:
// //       "As technology and opportunities evolved, we continued improving our skills and the way we approached new challenges.",
// //     label: "Adaptability",
// //     icon: Layers3,
// //   },
// // ];

// // /* ============================================================ */
// // /* STORY NUMBERS DATA                                           */
// // /* ============================================================ */

// // const storyNumbers = [
// //   {
// //     number: "2022",
// //     label: "Where It Began",
// //     description: "The starting point of our journey.",
// //   },
// //   {
// //     number: "05",
// //     label: "Journey Milestones",
// //     description: "Five chapters along our timeline.",
// //   },
// //   {
// //     number: "2026",
// //     label: "Still Growing",
// //     description: "A journey that continues to evolve.",
// //   },
// //   {
// //     number: "∞",
// //     label: "Future Possibilities",
// //     description: "More ideas and opportunities ahead.",
// //   },
// // ];

// // /* ============================================================ */
// // /* PAGE                                                         */
// // /* ============================================================ */

// // export default function OurStoryPage() {
// //   return (
// //     <main
// //       className={`${plusJakarta.className} overflow-hidden bg-white text-slate-950`}
// //     >
// //       {/* ====================================================== */}
// //       {/* 01 — HERO                                              */}
// //       {/* ====================================================== */}

// //       <section className="relative isolate overflow-hidden bg-[#100400] text-white">
// //         {/* Background */}
// //         <div className="pointer-events-none absolute inset-0 overflow-hidden">
// //           <div className="absolute inset-0 bg-[linear-gradient(135deg,#1a0700_0%,#321000_32%,#5a1d00_68%,#241000_100%)]" />

// //           <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-orange-500/35 blur-[145px]" />

// //           <div className="absolute right-[-170px] top-[-100px] h-[650px] w-[650px] rounded-full bg-amber-500/20 blur-[170px]" />

// //           <div className="absolute bottom-[-180px] left-[28%] h-[480px] w-[480px] rounded-full bg-orange-600/15 blur-[150px]" />

// //           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/25" />

// //           <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
// //         </div>

// //         <div className="relative mx-auto grid w-full max-w-[1500px] items-center gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[620px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-16 xl:px-16">
// //           {/* LEFT */}
// //           <div className="relative z-20 mx-auto max-w-2xl text-center lg:mx-0 lg:pl-8 lg:text-left xl:pl-12">
// //             <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
// //               <span className="h-px w-9 bg-orange-400" />

// //               <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
// //                 Our Story
// //               </p>
// //             </div>

// //             <h1 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl lg:text-[56px] xl:text-[64px]">
// //               Built Through
// //               <span className="block bg-gradient-to-r from-orange-300 via-amber-300 to-orange-500 bg-clip-text text-transparent">
// //                 Every Step Forward.
// //               </span>
// //             </h1>

// //             <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-orange-50/70 sm:text-base lg:mx-0 lg:text-[17px]">
// //               EasyMaster&apos;s story is a journey of learning, creativity,
// //               experimentation, and continuous progress — shaped one project,
// //               one challenge, and one experience at a time.
// //             </p>

// //             <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-orange-50/55 sm:text-base lg:mx-0">
// //               Discover the experiences, turning points, and lessons that have
// //               shaped our journey and continue to guide what comes next.
// //             </p>

// //             <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
// //               <a
// //                 href="#where-it-began"
// //                 className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_15px_40px_rgba(249,115,22,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(249,115,22,0.38)] sm:w-auto"
// //               >
// //                 Explore Our Journey

// //                 <ArrowDown
// //                   size={16}
// //                   className="transition-transform duration-300 group-hover:translate-y-1"
// //                 />
// //               </a>

// //               <Link
// //                 href="/company/about"
// //                 className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-orange-300/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/40 hover:bg-orange-400/10 sm:w-auto"
// //               >
// //                 Discover Our Foundation

// //                 <ArrowRight
// //                   size={16}
// //                   className="transition-transform duration-300 group-hover:translate-x-1"
// //                 />
// //               </Link>
// //             </div>
// //           </div>

// //           {/* RIGHT */}
// //           <div className="relative mx-auto w-full max-w-lg">
// //             <div className="absolute -inset-10 rounded-full bg-orange-500/15 blur-[100px]" />

// //             <div className="absolute inset-5 rotate-6 rounded-[2.5rem] border border-orange-300/10 bg-orange-500/15" />

// //             <div className="relative overflow-hidden rounded-[2.5rem] border border-orange-300/15 bg-white/[0.07] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-9">
// //               <div className="flex items-center justify-between">
// //                 <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-100/60">
// //                   The Journey
// //                 </span>

// //                 <Sparkles size={20} className="text-orange-400" />
// //               </div>

// //               <div className="mt-10 flex items-center justify-between gap-5">
// //                 <div>
// //                   <p className="text-4xl font-extrabold tracking-[-0.06em] sm:text-5xl">
// //                     2022
// //                   </p>

// //                   <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-orange-100/50">
// //                     Starting Point
// //                   </p>
// //                 </div>

// //                 <div className="flex h-12 w-12 items-center justify-center rounded-full border border-orange-300/20 bg-orange-500/10 text-orange-300">
// //                   <ArrowRight size={22} />
// //                 </div>

// //                 <div className="text-right">
// //                   <p className="text-4xl font-extrabold tracking-[-0.06em] text-orange-300 sm:text-5xl">
// //                     Now
// //                   </p>

// //                   <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-orange-100/50">
// //                     Still Moving
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="mt-9 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
// //                 <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300" />
// //               </div>

// //               <div className="mt-9 border-t border-white/10 pt-6">
// //                 <p className="text-center text-lg font-bold tracking-tight text-white">
// //                   Build. Learn.
// //                   <span className="text-orange-300"> Grow.</span>
// //                 </p>

// //                 <p className="mt-2 text-center text-sm leading-6 text-orange-50/55">
// //                   Every step adds something to our story.
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ====================================================== */}
// //       {/* 02 — WHERE IT BEGAN                                    */}
// //       {/* ====================================================== */}

// //       <section
// //         id="where-it-began"
// //         className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
// //       >
// //         <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-orange-100/60 blur-[120px]" />

// //         <div className="relative mx-auto max-w-7xl">
// //           <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
// //             {/* LEFT */}
// //             <div className="relative">
// //               <div className="mb-7 flex items-center gap-4">
// //                 <div className="h-[3px] w-12 rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400" />

// //                 <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400">
// //                   The Beginning
// //                 </p>
// //               </div>

// //               <p className="text-lg font-semibold uppercase tracking-[0.18em] text-slate-400">
// //                 Where It
// //               </p>

// //               <h2 className="mt-1 text-[48px] font-extrabold leading-[0.98] tracking-[-0.05em] text-slate-950 sm:text-[62px] lg:text-[70px]">
// //                 All
// //                 <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
// //                   Began.
// //                 </span>
// //               </h2>

// //               <div className="mt-7 h-[3px] w-36 rounded-full bg-gradient-to-r from-orange-600 via-orange-400 to-transparent" />

// //               <div className="mt-6 flex flex-wrap items-center gap-4">
// //                 <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
// //                   Curiosity
// //                 </span>

// //                 <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />

// //                 <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
// //                   Creativity
// //                 </span>

// //                 <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />

// //                 <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
// //                   Possibility
// //                 </span>
// //               </div>
// //             </div>

// //             {/* RIGHT */}
// //             <div className="relative">
// //               <div className="absolute -right-5 -top-8 text-[130px] font-extrabold leading-none tracking-[-0.08em] text-orange-500/[0.05]">
// //                 01
// //               </div>

// //               <div className="relative rounded-[2rem] border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-7 sm:p-10">
// //                 <div className="flex items-center gap-3">
// //                   <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/20">
// //                     <Lightbulb size={20} />
// //                   </div>

// //                   <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
// //                     The First Step
// //                   </p>
// //                 </div>

// //                 <p className="mt-7 text-base leading-8 text-slate-600">
// //                   EasyMaster began with curiosity and a willingness to explore
// //                   what could be created through technology. The early stage was
// //                   less about having every answer and more about being willing
// //                   to learn by building.
// //                 </p>

// //                 <p className="mt-5 text-base leading-8 text-slate-600">
// //                   Small experiments gradually became meaningful projects.
// //                   Challenges became lessons, and each experience helped shape
// //                   a clearer understanding of how technology, design, and
// //                   problem-solving could work together.
// //                 </p>

// //                 <div className="mt-8 rounded-2xl border border-orange-200/80 bg-white/80 p-5">
// //                   <p className="text-sm font-bold leading-7 text-slate-800">
// //                     The first step was not about knowing exactly where the
// //                     road would lead. It was simply about being willing to
// //                     start.
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ====================================================== */}
// //       {/* 03 — OUR JOURNEY                                      */}
// //       {/* ====================================================== */}

// //       <section
// //         id="our-journey"
// //         className="relative scroll-mt-24 overflow-hidden bg-[#faf7f3] px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
// //       >
// //         <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-orange-200/25 blur-[150px]" />

// //         <div className="relative mx-auto max-w-7xl">
// //           {/* HEADER */}
// //           <div className="mx-auto max-w-3xl text-center">
// //             <div className="mb-6 flex items-center justify-center gap-3">
// //               <span className="h-px w-9 bg-orange-500" />

// //               <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
// //                 Our Journey
// //               </p>

// //               <span className="h-px w-9 bg-orange-500" />
// //             </div>

// //             <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[60px]">
// //               One Journey.
// //               <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
// //                 Many Turning Points.
// //               </span>
// //             </h2>

// //             <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
// //               Each stage added something new to the journey — new skills,
// //               stronger thinking, wider possibilities, and a clearer direction.
// //             </p>
// //           </div>

// //           {/* DESKTOP ROAD */}
// //           <div className="relative mt-20 hidden min-h-[1180px] lg:block">
// //             <svg
// //               viewBox="0 0 1000 1180"
// //               className="pointer-events-none absolute left-1/2 top-0 h-full w-[760px] -translate-x-1/2"
// //               fill="none"
// //               preserveAspectRatio="none"
// //             >
// //               <path
// //                 d="
// //                   M500 1130
// //                   L500 1030
// //                   C500 950 620 950 650 950
// //                   L760 950
// //                   C850 950 850 790 760 790
// //                   L320 790
// //                   C220 790 220 620 320 620
// //                   L720 620
// //                   C820 620 820 450 720 450
// //                   L310 450
// //                   C210 450 210 270 310 270
// //                   L670 270
// //                   C760 270 760 160 760 120
// //                   L760 65
// //                 "
// //                 stroke="#431d0c"
// //                 strokeOpacity="0.9"
// //                 strokeWidth="68"
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //               />

// //               <path
// //                 d="
// //                   M500 1130
// //                   L500 1030
// //                   C500 950 620 950 650 950
// //                   L760 950
// //                   C850 950 850 790 760 790
// //                   L320 790
// //                   C220 790 220 620 320 620
// //                   L720 620
// //                   C820 620 820 450 720 450
// //                   L310 450
// //                   C210 450 210 270 310 270
// //                   L670 270
// //                   C760 270 760 160 760 120
// //                   L760 65
// //                 "
// //                 stroke="#fed7aa"
// //                 strokeWidth="4"
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 strokeDasharray="22 22"
// //               />
// //             </svg>

// //             {/* START */}
// //             <div className="absolute bottom-[1%] left-[42%] z-20 flex items-center gap-3">
// //               <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/25">
// //                 <Flag size={20} />
// //               </div>

// //               <div>
// //                 <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">
// //                   Start
// //                 </p>

// //                 <p className="text-sm font-bold text-slate-950">2022</p>
// //               </div>
// //             </div>

// //             {/* 2022 */}
// //             <div className="absolute bottom-[9%] right-[2%] w-[420px]">
// //               <RoadCard milestone={milestones[0]} />
// //             </div>

// //             {/* 2023 */}
// //             <div className="absolute bottom-[26%] left-[1%] w-[420px]">
// //               <RoadCard milestone={milestones[1]} />
// //             </div>

// //             {/* 2024 */}
// //             <div className="absolute bottom-[43%] right-[1%] w-[420px]">
// //               <RoadCard milestone={milestones[2]} />
// //             </div>

// //             {/* 2025 */}
// //             <div className="absolute bottom-[61%] left-[1%] w-[420px]">
// //               <RoadCard milestone={milestones[3]} />
// //             </div>

// //             {/* 2026 */}
// //             <div className="absolute bottom-[78%] right-[2%] w-[420px]">
// //               <RoadCard milestone={milestones[4]} />
// //             </div>

// //             {/* FUTURE */}
// //             <div className="absolute right-[7%] top-[-1%] z-20">
// //               <div className="flex items-center gap-4">
// //                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_18px_40px_-20px_rgba(249,115,22,0.7)]">
// //                   <Flag size={26} />
// //                 </div>

// //                 <div>
// //                   <p className="text-[10px] font-black uppercase tracking-[0.22em] text-orange-600">
// //                     Next
// //                   </p>

// //                   <p className="text-3xl font-black tracking-[-0.04em] text-slate-950">
// //                     Future
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>

// //           {/* MOBILE JOURNEY */}
// //           <div className="relative mt-14 space-y-5 lg:hidden">
// //             <div className="absolute bottom-0 left-[25px] top-0 w-[3px] bg-gradient-to-b from-orange-500 via-orange-300 to-amber-200" />

// //             {milestones.map((milestone) => {
// //               const Icon = milestone.icon;

// //               return (
// //                 <div
// //                   key={milestone.year}
// //                   className="relative grid grid-cols-[52px_1fr] gap-4"
// //                 >
// //                   <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/20">
// //                     <Icon size={19} />
// //                   </div>

// //                   <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
// //                     <p className="text-3xl font-extrabold tracking-[-0.05em] text-orange-500">
// //                       {milestone.year}
// //                     </p>

// //                     <h3 className="mt-2 text-xl font-extrabold tracking-[-0.03em] text-slate-950">
// //                       {milestone.title}
// //                     </h3>

// //                     <p className="mt-3 text-sm leading-7 text-slate-600">
// //                       {milestone.description}
// //                     </p>
// //                   </div>
// //                 </div>
// //               );
// //             })}

// //             <div className="relative grid grid-cols-[52px_1fr] gap-4">
// //               <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-slate-950 text-white">
// //                 <Flag size={19} />
// //               </div>

// //               <div className="rounded-2xl border border-orange-300/20 bg-gradient-to-br from-[#321000] to-[#5a1d00] p-5 text-white">
// //                 <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
// //                   Future
// //                 </p>

// //                 <p className="mt-2 text-2xl font-extrabold">
// //                   Build. Learn. Grow.
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ====================================================== */}
// //       {/* 04 — THE CHALLENGES THAT SHAPED US                     */}
// //       {/* ====================================================== */}

// //       <section
// //         id="challenges"
// //         className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
// //       >
// //         <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-orange-100/60 blur-[130px]" />

// //         <div className="relative mx-auto max-w-7xl">
// //           {/* HEADER */}
// //           <div className="grid items-end gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
// //             <div>
// //               <div className="mb-6 flex items-center gap-3">
// //                 <span className="h-px w-9 bg-orange-500" />

// //                 <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
// //                   Lessons Along the Way
// //                 </p>
// //               </div>

// //               <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[56px]">
// //                 The Challenges
// //                 <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
// //                   That Shaped Us.
// //                 </span>
// //               </h2>
// //             </div>

// //             <div className="border-l-[3px] border-orange-500 bg-orange-50/70 px-6 py-6 sm:px-8">
// //               <p className="text-base leading-8 text-slate-600">
// //                 Every journey comes with moments that test our thinking,
// //                 patience, and ability to adapt. Those moments became valuable
// //                 learning experiences that helped shape how we approach our
// //                 work today.
// //               </p>
// //             </div>
// //           </div>

// //           {/* CHALLENGE CARDS */}
// //           <div className="mt-14 grid gap-5 md:grid-cols-3">
// //             {challenges.map((item) => {
// //               const Icon = item.icon;

// //               return (
// //                 <div
// //                   key={item.number}
// //                   className="group relative overflow-hidden rounded-[1.8rem] border border-orange-200/70 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-orange-300 hover:shadow-[0_24px_55px_-35px_rgba(234,88,12,0.4)] sm:p-8"
// //                 >
// //                   <span className="pointer-events-none absolute -right-2 -top-6 text-[110px] font-extrabold leading-none tracking-[-0.08em] text-orange-500/[0.06] transition-colors duration-500 group-hover:text-orange-500/[0.11]">
// //                     {item.number}
// //                   </span>

// //                   <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-amber-400 text-white shadow-lg shadow-orange-500/20 transition-transform duration-500 group-hover:scale-105">
// //                     <Icon size={23} strokeWidth={1.7} />
// //                   </div>

// //                   <p className="relative mt-8 text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600">
// //                     {item.label}
// //                   </p>

// //                   <h3 className="relative mt-3 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950">
// //                     {item.title}
// //                   </h3>

// //                   <p className="relative mt-4 text-sm leading-7 text-slate-600">
// //                     {item.description}
// //                   </p>

// //                   <div className="relative mt-7 h-[3px] w-10 rounded-full bg-gradient-to-r from-orange-600 to-amber-400 transition-all duration-500 group-hover:w-20" />
// //                 </div>
// //               );
// //             })}
// //           </div>

// //           {/* BOTTOM STATEMENT */}
// //           <div className="mt-9 flex flex-col gap-4 rounded-2xl border border-orange-200/70 bg-gradient-to-r from-orange-50 to-amber-50 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
// //             <p className="max-w-3xl text-sm font-bold leading-7 text-slate-800 sm:text-base">
// //               We see challenges not simply as obstacles, but as opportunities
// //               to learn, improve, and move forward with greater confidence.
// //             </p>

// //             <span className="shrink-0 text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600">
// //               Keep Moving Forward
// //             </span>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ====================================================== */}
// //       {/* 05 — MORE THAN MILESTONES                              */}
// //       {/* ====================================================== */}

// //       <section
// //         id="more-than-milestones"
// //         className="relative overflow-hidden bg-[#faf7f3] px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
// //       >
// //         <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-amber-100/60 blur-[130px]" />

// //         <div className="relative mx-auto max-w-7xl">
// //           <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
// //             {/* LEFT */}
// //             <div>
// //               <div className="mb-6 flex items-center gap-3">
// //                 <span className="h-px w-9 bg-orange-500" />

// //                 <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
// //                   Beyond the Timeline
// //                 </p>
// //               </div>

// //               <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[58px]">
// //                 More Than
// //                 <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
// //                   Milestones.
// //                 </span>
// //               </h2>

// //               <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
// //                 Progress was not only about doing more. It changed the way we
// //                 approached problems, collaboration, design, and technology.
// //               </p>

// //               <div className="mt-9 flex items-center gap-3">
// //                 <div className="h-[3px] w-12 rounded-full bg-orange-500" />

// //                 <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
// //                   A Change in Perspective
// //                 </p>
// //               </div>
// //             </div>

// //             {/* RIGHT */}
// //             <div className="overflow-hidden rounded-[1.8rem] border border-orange-100 bg-white px-6 sm:px-9">
// //               {[
// //                 {
// //                   number: "01",
// //                   title: "From Features to Purpose",
// //                   text: "We learned to look beyond what a product can do and focus more closely on why it should exist.",
// //                   icon: Target,
// //                 },
// //                 {
// //                   number: "02",
// //                   title: "From Individual Ideas to Collaboration",
// //                   text: "Different perspectives helped us make stronger decisions and create more thoughtful outcomes.",
// //                   icon: Users,
// //                 },
// //                 {
// //                   number: "03",
// //                   title: "From Completion to Improvement",
// //                   text: "Finishing a project became another starting point for learning, feedback, and refinement.",
// //                   icon: BookOpen,
// //                 },
// //               ].map((item) => {
// //                 const Icon = item.icon;

// //                 return (
// //                   <div
// //                     key={item.number}
// //                     className="group grid gap-5 border-b border-orange-100 py-8 last:border-b-0 sm:grid-cols-[60px_1fr_auto] sm:items-center"
// //                   >
// //                     <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-400 group-hover:text-white">
// //                       <Icon size={19} />
// //                     </div>

// //                     <div>
// //                       <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-500">
// //                         Shift {item.number}
// //                       </p>

// //                       <h3 className="mt-1 text-xl font-extrabold tracking-[-0.03em] text-slate-950">
// //                         {item.title}
// //                       </h3>

// //                       <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
// //                         {item.text}
// //                       </p>
// //                     </div>

// //                     <span className="hidden text-5xl font-extrabold tracking-[-0.07em] text-orange-500/[0.08] sm:block">
// //                       {item.number}
// //                     </span>
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ====================================================== */}
// //       {/* 06 — STORY STATEMENT                                   */}
// //       {/* ====================================================== */}

// //       <section className="relative isolate overflow-hidden bg-[#100400] px-6 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
// //         <div className="pointer-events-none absolute inset-0">
// //           <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-orange-500/20 blur-[130px]" />

// //           <div className="absolute -bottom-40 left-[20%] h-96 w-96 rounded-full bg-amber-500/10 blur-[130px]" />

// //           <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
// //         </div>

// //         <div className="relative mx-auto max-w-7xl">
// //           <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
// //             <div>
// //               <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-300/20 bg-orange-500/10 text-orange-300">
// //                 <Compass size={34} strokeWidth={1.4} />
// //               </div>

// //               <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
// //                 What the Journey Taught Us
// //               </p>
// //             </div>

// //             <div>
// //               <p className="text-3xl font-extrabold leading-[1.25] tracking-[-0.04em] text-white sm:text-4xl lg:text-[48px]">
// //                 Growth is not simply about how far we move. It is about{" "}
// //                 <span className="bg-gradient-to-r from-orange-300 via-amber-300 to-orange-400 bg-clip-text text-transparent">
// //                   what we learn along the way
// //                 </span>{" "}
// //                 and how that learning changes what we build next.
// //               </p>

// //               <div className="mt-9 h-[3px] w-20 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ====================================================== */}
// //       {/* 07 — EASYMASTER TODAY                                  */}
// //       {/* ====================================================== */}

// //       <section
// //         id="easymaster-today"
// //         className="relative overflow-hidden bg-white px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
// //       >
// //         <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-orange-100/60 blur-[130px]" />

// //         <div className="relative mx-auto max-w-7xl">
// //           <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
// //             {/* LEFT */}
// //             <div>
// //               <div className="mb-6 flex items-center gap-3">
// //                 <span className="h-px w-9 bg-orange-500" />

// //                 <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
// //                   The Present
// //                 </p>
// //               </div>

// //               <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[58px]">
// //                 EasyMaster
// //                 <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
// //                   Today.
// //                 </span>
// //               </h2>

// //               <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">
// //                 Today, EasyMaster brings together technology, design,
// //                 creativity, and continuous learning to approach digital
// //                 challenges with greater clarity and purpose.
// //               </p>

// //               <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
// //                 The experience behind us has strengthened the foundation, but
// //                 the mindset remains the same: stay curious, keep learning, and
// //                 continue improving.
// //               </p>
// //             </div>

// //             {/* RIGHT */}
// //             <div className="relative">
// //               <div className="absolute -inset-5 rounded-[2.5rem] bg-orange-200/40 blur-2xl" />

// //               <div className="relative overflow-hidden rounded-[2rem] border border-orange-200/70 bg-gradient-to-br from-orange-50 via-white to-amber-100/70 p-8 shadow-[0_25px_65px_-40px_rgba(234,88,12,0.3)] sm:p-10">
// //                 <span className="absolute -bottom-8 right-2 text-[140px] font-extrabold leading-none tracking-[-0.08em] text-orange-500/[0.06]">
// //                   NOW
// //                 </span>

// //                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-amber-400 text-white shadow-lg shadow-orange-500/20">
// //                   <Rocket size={28} />
// //                 </div>

// //                 <p className="relative mt-9 text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-600">
// //                   Current Direction
// //                 </p>

// //                 <p className="relative mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">
// //                   Learn More.
// //                   <br />
// //                   Build Better.
// //                   <br />
// //                   <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
// //                     Go Further.
// //                   </span>
// //                 </p>

// //                 <div className="relative mt-8 h-[3px] w-20 rounded-full bg-gradient-to-r from-orange-600 to-amber-400" />
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ====================================================== */}
// //       {/* 08 — OUR STORY IN NUMBERS                              */}
// //       {/* ====================================================== */}

// //       <section
// //         id="story-in-numbers"
// //         className="relative scroll-mt-24 isolate overflow-hidden bg-[#faf7f3] px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
// //       >
// //         <div className="pointer-events-none absolute inset-0">
// //           <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-200/30 blur-[130px]" />

// //           <div className="absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-amber-200/30 blur-[120px]" />
// //         </div>

// //         <div className="relative mx-auto max-w-7xl">
// //           {/* HEADER */}
// //           <div className="mx-auto max-w-3xl text-center">
// //             <div className="mb-6 flex items-center justify-center gap-3">
// //               <span className="h-px w-9 bg-orange-500" />

// //               <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
// //                 Our Story in Numbers
// //               </p>

// //               <span className="h-px w-9 bg-orange-500" />
// //             </div>

// //             <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[60px]">
// //               A Journey Told
// //               <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
// //                 Through Milestones.
// //               </span>
// //             </h2>

// //             <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
// //               Every number represents a moment, a stage, or an opportunity
// //               that forms part of the EasyMaster story.
// //             </p>
// //           </div>

// //           {/* NUMBERS GRID */}
// //           <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
// //             {storyNumbers.map((item, index) => (
// //               <div
// //                 key={item.label}
// //                 className="group relative overflow-hidden rounded-[1.8rem] border border-orange-200/70 bg-gradient-to-br from-white via-white to-orange-50 p-7 shadow-[0_15px_40px_-32px_rgba(234,88,12,0.3)] transition-all duration-500 hover:-translate-y-2 hover:border-orange-300 hover:shadow-[0_24px_55px_-35px_rgba(234,88,12,0.4)] sm:p-8"
// //               >
// //                 <span className="absolute -right-2 -top-6 text-[110px] font-extrabold leading-none tracking-[-0.08em] text-orange-500/[0.05] transition-colors duration-500 group-hover:text-orange-500/[0.1]">
// //                   0{index + 1}
// //                 </span>

// //                 <div className="relative">
// //                   <div className="h-[3px] w-10 rounded-full bg-gradient-to-r from-orange-600 to-amber-400 transition-all duration-500 group-hover:w-16" />

// //                   <p className="mt-8 text-5xl font-extrabold tracking-[-0.07em] text-transparent bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text sm:text-[54px]">
// //                     {item.number}
// //                   </p>

// //                   <h3 className="mt-4 text-lg font-extrabold tracking-[-0.03em] text-slate-950">
// //                     {item.label}
// //                   </h3>

// //                   <p className="mt-3 text-sm leading-7 text-slate-600">
// //                     {item.description}
// //                   </p>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>

// //           {/* BOTTOM LINE */}
// //           <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
// //             <span className="h-[3px] w-10 rounded-full bg-orange-500" />

// //             <p className="text-sm font-bold leading-7 text-slate-700">
// //               The numbers mark our journey. The story is still being written.
// //             </p>

// //             <span className="h-[3px] w-10 rounded-full bg-orange-500" />
// //           </div>
// //         </div>
// //       </section>

// //       {/* ====================================================== */}
// //       {/* 09 — LOOKING AHEAD                                     */}
// //       {/* ====================================================== */}

// //       <section
// //         id="looking-ahead"
// //         className="relative isolate overflow-hidden bg-white px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
// //       >
// //         <div className="pointer-events-none absolute inset-0">
// //           <div className="absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-orange-100/60 blur-[140px]" />

// //           <div className="absolute -bottom-40 left-[-100px] h-[400px] w-[400px] rounded-full bg-amber-100/50 blur-[130px]" />
// //         </div>

// //         <div className="relative mx-auto max-w-7xl">
// //           <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
// //             {/* LEFT */}
// //             <div>
// //               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-amber-400 text-white shadow-[0_18px_35px_-20px_rgba(249,115,22,0.7)]">
// //                 <Flag size={27} />
// //               </div>

// //               <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
// //                 Looking Ahead
// //               </p>
// //             </div>

// //             {/* RIGHT */}
// //             <div>
// //               <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[64px]">
// //                 The Road Does Not
// //                 <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
// //                   End Here.
// //                 </span>
// //               </h2>

// //               <div className="mt-8 grid gap-8 sm:grid-cols-2">
// //                 <p className="text-base leading-8 text-slate-600">
// //                   The future is an opportunity to continue expanding what we
// //                   can create, the challenges we can solve, and the people we
// //                   can build alongside.
// //                 </p>

// //                 <p className="text-base leading-8 text-slate-600">
// //                   New technology will continue to change the road ahead. Our
// //                   goal is to keep learning, adapting, and moving forward with a
// //                   clear sense of purpose.
// //                 </p>
// //               </div>

// //               <div className="mt-9 flex items-center gap-4 border-t border-orange-200 pt-7">
// //                 <MoveUpRight size={21} className="text-orange-600" />

// //                 <p className="text-lg font-bold text-slate-900">
// //                   Build. Learn. Grow. Then keep going.
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ====================================================== */}
// //       {/* 10 — FINAL CTA                                         */}
// //       {/* ====================================================== */}

// //       <section
// //         className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-20 text-white lg:py-24"
// //         style={{
// //           backgroundImage:
// //             "linear-gradient(120deg, #c2410c, #ea580c, #f97316, #fb923c, #f59e0b, #c2410c)",
// //           backgroundSize: "500% 500%",
// //           animation: "storyGradient 18s ease-in-out infinite",
// //         }}
// //       >
// //         <div className="story-circle-one pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[48px] border-white/10" />

// //         <div className="story-circle-two pointer-events-none absolute -bottom-40 left-[18%] h-96 w-96 rounded-full border-[55px] border-white/10" />

// //         <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
// //           <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
// //             <div className="max-w-4xl">
// //               <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/75">
// //                 The Journey Continues
// //               </p>

// //               <h2 className="mt-5 text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] sm:text-5xl lg:text-[64px]">
// //                 Every Story Leads
// //                 <span className="block text-white/75">
// //                   To What Comes Next.
// //                 </span>
// //               </h2>

// //               <p className="mt-7 max-w-2xl text-base leading-8 text-white/85">
// //                 Discover the people behind the journey, explore what guides
// //                 our work, or start a conversation about the next idea we can
// //                 build together.
// //               </p>
// //             </div>

// //             <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
// //               <Link
// //                 href="/company/team"
// //                 className="group inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-orange-600 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50"
// //               >
// //                 Meet Our Team

// //                 <ArrowRight
// //                   size={17}
// //                   className="transition-transform duration-300 group-hover:translate-x-1"
// //                 />
// //               </Link>

// //               <Link
// //                 href="/company/about"
// //                 className="inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
// //               >
// //                 Explore Our Foundation

// //                 <Compass size={17} />
// //               </Link>
// //             </div>
// //           </div>
// //         </div>

// //         <style>{`
// //           @keyframes storyGradient {
// //             0% {
// //               background-position: 0% 50%;
// //             }

// //             50% {
// //               background-position: 100% 50%;
// //             }

// //             100% {
// //               background-position: 0% 50%;
// //             }
// //           }

// //           @keyframes storyCircleOne {
// //             0% {
// //               transform: translate(0, 0) scale(1);
// //             }

// //             50% {
// //               transform: translate(-30px, 28px) scale(1.08);
// //             }

// //             100% {
// //               transform: translate(0, 0) scale(1);
// //             }
// //           }

// //           @keyframes storyCircleTwo {
// //             0% {
// //               transform: translate(0, 0) scale(1);
// //             }

// //             50% {
// //               transform: translate(38px, -25px) scale(0.94);
// //             }

// //             100% {
// //               transform: translate(0, 0) scale(1);
// //             }
// //           }

// //           .story-circle-one {
// //             animation: storyCircleOne 18s ease-in-out infinite;
// //           }

// //           .story-circle-two {
// //             animation: storyCircleTwo 22s ease-in-out infinite;
// //           }

// //           @media (prefers-reduced-motion: reduce) {
// //             .story-circle-one,
// //             .story-circle-two {
// //               animation: none;
// //             }
// //           }
// //         `}</style>
// //       </section>
// //     </main>
// //   );
// // }

// // /* ============================================================ */
// // /* ROAD CARD                                                    */
// // /* ============================================================ */

// // function RoadCard({
// //   milestone,
// // }: {
// //   milestone: (typeof milestones)[number];
// // }) {
// //   const Icon = milestone.icon;

// //   return (
// //     <div className="group relative">
// //       <div
// //         className={`
// //           relative
// //           overflow-hidden
// //           rounded-[1.4rem]
// //           bg-gradient-to-r
// //           ${milestone.tone}
// //           p-[1px]
// //           shadow-[0_22px_45px_-30px_rgba(234,88,12,0.5)]
// //           transition-all
// //           duration-500
// //           group-hover:-translate-y-1
// //         `}
// //         style={{
// //           clipPath:
// //             milestone.side === "right"
// //               ? "polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)"
// //               : "polygon(34px 0, 100% 0, 100% 100%, 0 100%, 0 34px)",
// //         }}
// //       >
// //         <div
// //           className="grid min-h-[150px] grid-cols-[110px_1fr] overflow-hidden rounded-[1.35rem] bg-white"
// //           style={{
// //             clipPath:
// //               milestone.side === "right"
// //                 ? "polygon(0 0, calc(100% - 33px) 0, 100% 33px, 100% 100%, 0 100%)"
// //                 : "polygon(33px 0, 100% 0, 100% 100%, 0 100%, 0 33px)",
// //           }}
// //         >
// //           {/* YEAR */}
// //           <div
// //             className={`
// //               flex
// //               flex-col
// //               items-center
// //               justify-center
// //               bg-gradient-to-br
// //               ${milestone.tone}
// //               px-4
// //               text-white
// //             `}
// //           >
// //             <Icon size={22} strokeWidth={1.7} />

// //             <span className="mt-3 text-[32px] font-extrabold tracking-[-0.06em]">
// //               {milestone.year}
// //             </span>
// //           </div>

// //           {/* CONTENT */}
// //           <div className="relative flex flex-col justify-center px-6 py-5">
// //             <h3 className="text-xl font-extrabold leading-tight tracking-[-0.035em] text-slate-950">
// //               {milestone.title}
// //             </h3>

// //             <p className="mt-2 text-sm leading-6 text-slate-600">
// //               {milestone.description}
// //             </p>

// //             <div className="mt-4 h-[3px] w-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500 group-hover:w-16" />
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }







// import Link from "next/link";
// import { Plus_Jakarta_Sans } from "next/font/google";
// import {
//   ArrowDown,
//   ArrowRight,
//   BookOpen,
//   Code2,
//   Compass,
//   Flag,
//   Layers3,
//   Lightbulb,
//   MoveUpRight,
//   Rocket,
//   Sparkles,
//   Target,
//   Users,
// } from "lucide-react";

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
//     title: "Where It Started",
//     description:
//       "The first step began with curiosity, experimentation, and the determination to turn ideas into working digital solutions.",
//     icon: Lightbulb,
//     side: "right",
//     tone: "from-[#c2410c] via-[#ea580c] to-[#f97316]",
//   },
//   {
//     year: "2023",
//     title: "Growing Through Creativity",
//     description:
//       "Creative thinking became an important part of how we explored problems, shaped ideas, and approached new opportunities.",
//     icon: Sparkles,
//     side: "left",
//     tone: "from-[#ea580c] via-[#f97316] to-[#fb923c]",
//   },
//   {
//     year: "2024",
//     title: "Entering the Digital World",
//     description:
//       "Our experience expanded through digital projects that strengthened our understanding of technology, design, and user experience.",
//     icon: Code2,
//     side: "right",
//     tone: "from-[#f97316] via-[#fb923c] to-[#f59e0b]",
//   },
//   {
//     year: "2025",
//     title: "Expanding Our Capabilities",
//     description:
//       "New challenges pushed us to strengthen our skills, improve our processes, and think beyond individual project requirements.",
//     icon: Layers3,
//     side: "left",
//     tone: "from-[#fb923c] via-[#f59e0b] to-[#fbbf24]",
//   },
//   {
//     year: "2026",
//     title: "The Beginning of Something Bigger",
//     description:
//       "The journey continues with a clearer direction, stronger foundations, and a growing vision for what EasyMaster can become.",
//     icon: Rocket,
//     side: "right",
//     tone: "from-[#f97316] via-[#f59e0b] to-[#fbbf24]",
//   },
// ];

// /* ============================================================ */
// /* CHALLENGES DATA                                              */
// /* ============================================================ */

// const challenges = [
//   {
//     number: "01",
//     title: "Learning Through Uncertainty",
//     description:
//       "The early stages required curiosity, patience, and a willingness to learn through hands-on experimentation.",
//     label: "Continuous Learning",
//     icon: Lightbulb,
//   },
//   {
//     number: "02",
//     title: "Turning Ideas into Solutions",
//     description:
//       "Moving from an initial idea to a working digital experience meant exploring possibilities, solving problems, and refining details.",
//     label: "Problem Solving",
//     icon: Code2,
//   },
//   {
//     number: "03",
//     title: "Adapting to Change",
//     description:
//       "As technology and opportunities evolved, we continued improving our skills and the way we approached new challenges.",
//     label: "Adaptability",
//     icon: Layers3,
//   },
// ];

// /* ============================================================ */
// /* STORY NUMBERS DATA                                           */
// /* ============================================================ */

// const storyNumbers = [
//   {
//     number: "2022",
//     label: "Where It Began",
//     description: "The starting point of our journey.",
//   },
//   {
//     number: "05",
//     label: "Journey Milestones",
//     description: "Five chapters along our timeline.",
//   },
//   {
//     number: "2026",
//     label: "Still Growing",
//     description: "A journey that continues to evolve.",
//   },
//   {
//     number: "∞",
//     label: "Future Possibilities",
//     description: "More ideas and opportunities ahead.",
//   },
// ];

// /* ============================================================ */
// /* PAGE                                                         */
// /* ============================================================ */

// export default function OurStoryPage() {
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

//           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/25" />

//           <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
//         </div>

//         <div className="relative mx-auto grid w-full max-w-[1500px] items-center gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[620px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-16 xl:px-16">
//           {/* LEFT */}
//           <div className="relative z-20 mx-auto max-w-2xl text-center lg:mx-0 lg:pl-8 lg:text-left xl:pl-12">
//             <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
//               <span className="h-px w-9 bg-orange-400" />

//               <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
//                 Our Story
//               </p>
//             </div>

//             <h1 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl lg:text-[56px] xl:text-[64px]">
//               Built Through
//               <span className="block bg-gradient-to-r from-orange-300 via-amber-300 to-orange-500 bg-clip-text text-transparent">
//                 Every Step Forward.
//               </span>
//             </h1>

//             <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-orange-50/70 sm:text-base lg:mx-0 lg:text-[17px]">
//               EasyMaster&apos;s story is a journey of learning, creativity,
//               experimentation, and continuous progress — shaped one project,
//               one challenge, and one experience at a time.
//             </p>

//             <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-orange-50/55 sm:text-base lg:mx-0">
//               Discover the experiences, turning points, and lessons that have
//               shaped our journey and continue to guide what comes next.
//             </p>

//             <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
//               <a
//                 href="#where-it-began"
//                 className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_15px_40px_rgba(249,115,22,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(249,115,22,0.38)] sm:w-auto"
//               >
//                 Explore Our Journey

//                 <ArrowDown
//                   size={16}
//                   className="transition-transform duration-300 group-hover:translate-y-1"
//                 />
//               </a>

//               <Link
//                 href="/company/about"
//                 className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-orange-300/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/40 hover:bg-orange-400/10 sm:w-auto"
//               >
//                 Discover Our Foundation

//                 <ArrowRight
//                   size={16}
//                   className="transition-transform duration-300 group-hover:translate-x-1"
//                 />
//               </Link>
//             </div>
//           </div>

//           {/* RIGHT */}
//           <div className="relative mx-auto w-full max-w-lg">
//             <div className="absolute -inset-10 rounded-full bg-orange-500/15 blur-[100px]" />

//             <div className="absolute inset-5 rotate-6 rounded-[2.5rem] border border-orange-300/10 bg-orange-500/15" />

//             <div className="relative overflow-hidden rounded-[2.5rem] border border-orange-300/15 bg-white/[0.07] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-9">
//               <div className="flex items-center justify-between">
//                 <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-100/60">
//                   The Journey
//                 </span>

//                 <Sparkles size={20} className="text-orange-400" />
//               </div>

//               <div className="mt-10 flex items-center justify-between gap-5">
//                 <div>
//                   <p className="text-4xl font-extrabold tracking-[-0.06em] sm:text-5xl">
//                     2022
//                   </p>

//                   <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-orange-100/50">
//                     Starting Point
//                   </p>
//                 </div>

//                 <div className="flex h-12 w-12 items-center justify-center rounded-full border border-orange-300/20 bg-orange-500/10 text-orange-300">
//                   <ArrowRight size={22} />
//                 </div>

//                 <div className="text-right">
//                   <p className="text-4xl font-extrabold tracking-[-0.06em] text-orange-300 sm:text-5xl">
//                     Now
//                   </p>

//                   <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-orange-100/50">
//                     Still Moving
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-9 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
//                 <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300" />
//               </div>

//               <div className="mt-9 border-t border-white/10 pt-6">
//                 <p className="text-center text-lg font-bold tracking-tight text-white">
//                   Build. Learn.
//                   <span className="text-orange-300"> Grow.</span>
//                 </p>

//                 <p className="mt-2 text-center text-sm leading-6 text-orange-50/55">
//                   Every step adds something to our story.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 02 — WHERE IT BEGAN                                    */}
//       {/* ====================================================== */}

//       <section
//         id="where-it-began"
//         className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
//       >
//         <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-orange-100/60 blur-[120px]" />

//         <div className="relative mx-auto max-w-7xl">
//           <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
//             {/* LEFT */}
//             <div className="relative">
//               <div className="mb-7 flex items-center gap-4">
//                 <div className="h-[3px] w-12 rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400" />

//                 <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400">
//                   The Beginning
//                 </p>
//               </div>

//               <p className="text-lg font-semibold uppercase tracking-[0.18em] text-slate-400">
//                 Where It
//               </p>

//               <h2 className="mt-1 text-[48px] font-extrabold leading-[0.98] tracking-[-0.05em] text-slate-950 sm:text-[62px] lg:text-[70px]">
//                 All
//                 <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
//                   Began.
//                 </span>
//               </h2>

//               <div className="mt-7 h-[3px] w-36 rounded-full bg-gradient-to-r from-orange-600 via-orange-400 to-transparent" />

//               <div className="mt-6 flex flex-wrap items-center gap-4">
//                 <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
//                   Curiosity
//                 </span>

//                 <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />

//                 <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
//                   Creativity
//                 </span>

//                 <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />

//                 <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-400">
//                   Possibility
//                 </span>
//               </div>
//             </div>

//             {/* RIGHT */}
//             <div className="relative">
//               <div className="absolute -right-5 -top-8 text-[130px] font-extrabold leading-none tracking-[-0.08em] text-orange-500/[0.05]">
//                 01
//               </div>

//               <div className="relative rounded-[2rem] border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-7 sm:p-10">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/20">
//                     <Lightbulb size={20} />
//                   </div>

//                   <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
//                     The First Step
//                   </p>
//                 </div>

//                 <p className="mt-7 text-base leading-8 text-slate-600">
//                   EasyMaster began with curiosity and a willingness to explore
//                   what could be created through technology. The early stage was
//                   less about having every answer and more about being willing
//                   to learn by building.
//                 </p>

//                 <p className="mt-5 text-base leading-8 text-slate-600">
//                   Small experiments gradually became meaningful projects.
//                   Challenges became lessons, and each experience helped shape
//                   a clearer understanding of how technology, design, and
//                   problem-solving could work together.
//                 </p>

//                 <div className="mt-8 rounded-2xl border border-orange-200/80 bg-white/80 p-5">
//                   <p className="text-sm font-bold leading-7 text-slate-800">
//                     The first step was not about knowing exactly where the
//                     road would lead. It was simply about being willing to
//                     start.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

// {/* ====================================================== */}
// {/* 02 — WHERE IT BEGAN                                    */}
// {/* ====================================================== */}

// <section
//   id="where-it-began"
//   className="relative isolate scroll-mt-24 overflow-hidden bg-[#FFFCF9] px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
// >
//   {/* Background decoration */}
//   <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-orange-200/25 blur-[130px]" />
//   <div className="pointer-events-none absolute -right-40 bottom-0 h-[380px] w-[380px] rounded-full bg-amber-100/50 blur-[120px]" />

//   <div className="relative mx-auto max-w-7xl">
//     <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

//       {/* LEFT — HEADING */}
//       <div className="relative">
//         <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-orange-200/80 bg-white/80 px-4 py-2 shadow-sm shadow-orange-900/[0.03]">
//           <span className="h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_0_4px_rgba(249,115,22,0.12)]" />
//           <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-orange-700">
//             The Beginning
//           </span>
//         </div>

//         <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
//           Every journey has
//         </p>

//         <h2 className="mt-3 text-[54px] font-black leading-[0.95] tracking-[-0.065em] text-slate-950 sm:text-[68px] lg:text-[76px]">
//           A Story
//           <span className="mt-1 block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text pb-2 text-transparent">
//             Behind It.
//           </span>
//         </h2>

//         <div className="mt-8 flex items-center gap-3">
//           <div className="h-[3px] w-16 rounded-full bg-orange-600" />
//           <div className="h-[3px] w-8 rounded-full bg-orange-300" />
//           <div className="h-[3px] w-3 rounded-full bg-amber-300" />
//         </div>

//         <p className="mt-8 max-w-md text-base leading-8 text-slate-500 sm:text-lg">
//           Every great idea starts somewhere. Ours started with curiosity,
//           creativity, and the desire to discover what technology could make
//           possible.
//         </p>

//         <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
//           {["Curiosity", "Creativity", "Possibility"].map((item, index) => (
//             <div key={item} className="flex items-center gap-3">
//               <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-xs font-black text-orange-600">
//                 0{index + 1}
//               </span>
//               <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-slate-500">
//                 {item}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* RIGHT — STORY CARD */}
//       <div className="relative">
//         {/* Decorative number */}
//         <div className="pointer-events-none absolute -right-3 -top-16 select-none text-[150px] font-black leading-none tracking-[-0.09em] text-orange-500/[0.06] sm:-right-5 sm:text-[190px]">
//           01
//         </div>

//         {/* Main card */}
//         <div className="group relative overflow-hidden rounded-[2rem] border border-orange-100/90 bg-white shadow-[0_24px_80px_-35px_rgba(194,65,12,0.20)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_90px_-35px_rgba(194,65,12,0.28)]">

//           {/* Top accent */}
//           <div className="h-1.5 w-full bg-gradient-to-r from-orange-600 via-orange-400 to-amber-300" />

//           <div className="relative p-7 sm:p-10 lg:p-12">
//             {/* Card heading */}
//             <div className="flex items-center justify-between gap-4">
//               <div className="flex items-center gap-4">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/20 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
//                   <Lightbulb size={25} strokeWidth={1.8} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-600">
//                     Chapter 01
//                   </p>
//                   <h3 className="mt-1 text-xl font-extrabold tracking-tight text-slate-900">
//                     The First Step
//                   </h3>
//                 </div>
//               </div>

//               <span className="hidden rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-orange-600 sm:inline-flex">
//                 Our Origins
//               </span>
//             </div>

//             {/* Divider */}
//             <div className="my-8 h-px bg-gradient-to-r from-orange-200 via-slate-100 to-transparent" />

//             {/* Story content */}
//             <div className="space-y-5">
//               <p className="text-[15px] leading-[2] text-slate-600 sm:text-base">
//                 EasyMaster began with curiosity and a willingness to explore
//                 what could be created through technology. The early stage was
//                 less about having every answer and more about being willing
//                 to learn by building.
//               </p>

//               <p className="text-[15px] leading-[2] text-slate-600 sm:text-base">
//                 Small experiments gradually became meaningful projects.
//                 Challenges became lessons, and each experience helped shape
//                 a clearer understanding of how technology, design, and
//                 problem-solving could work together.
//               </p>
//             </div>

//             {/* Highlight quote */}
//             <div className="relative mt-9 overflow-hidden rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50 via-[#FFF9F4] to-amber-50 p-6 sm:p-7">
//               <div className="absolute -right-3 -top-8 text-[100px] font-serif font-black leading-none text-orange-500/[0.08]">
//                 ”
//               </div>

//               <div className="relative flex gap-4">
//                 <div className="mt-1 h-10 w-1 shrink-0 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />

//                 <p className="text-sm font-bold leading-7 text-slate-800 sm:text-[15px]">
//                   The first step was not about knowing exactly where the
//                   road would lead. It was simply about being willing to
//                   start.
//                 </p>
//               </div>
//             </div>

//             {/* Bottom detail */}
//             <div className="mt-8 flex items-center justify-between">
//               <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
//                 The story starts here
//               </span>

//               <div className="flex items-center gap-2">
//                 <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
//                 <span className="h-1.5 w-1.5 rounded-full bg-orange-300" />
//                 <span className="h-1.5 w-1.5 rounded-full bg-orange-100" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//     </div>
//   </div>
// </section>

//       {/* ====================================================== */}
//       {/* 03 — OUR JOURNEY                                      */}
//       {/* ====================================================== */}

//       <section
//         id="our-journey"
//         className="relative scroll-mt-24 overflow-hidden bg-[#faf7f3] px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
//       >
//         <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-orange-200/25 blur-[150px]" />

//         <div className="relative mx-auto max-w-7xl">
//           {/* HEADER */}
//           <div className="mx-auto max-w-3xl text-center">
//             <div className="mb-6 flex items-center justify-center gap-3">
//               <span className="h-px w-9 bg-orange-500" />

//               <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
//                 Our Journey
//               </p>

//               <span className="h-px w-9 bg-orange-500" />
//             </div>

//             <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[60px]">
//               One Journey.
//               <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
//                 Many Turning Points.
//               </span>
//             </h2>

//             <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
//               Each stage added something new to the journey — new skills,
//               stronger thinking, wider possibilities, and a clearer direction.
//             </p>
//           </div>

//           {/* DESKTOP ROAD */}
//           <div className="relative mt-20 hidden min-h-[1180px] lg:block">
//             <svg
//               viewBox="0 0 1000 1180"
//               className="pointer-events-none absolute left-1/2 top-0 h-full w-[760px] -translate-x-1/2"
//               fill="none"
//               preserveAspectRatio="none"
//             >
//               <path
//                 d="
//                   M500 1130
//                   L500 1030
//                   C500 950 620 950 650 950
//                   L760 950
//                   C850 950 850 790 760 790
//                   L320 790
//                   C220 790 220 620 320 620
//                   L720 620
//                   C820 620 820 450 720 450
//                   L310 450
//                   C210 450 210 270 310 270
//                   L670 270
//                   C760 270 760 160 760 120
//                   L760 65
//                 "
//                 stroke="#431d0c"
//                 strokeOpacity="0.9"
//                 strokeWidth="68"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />

//               <path
//                 d="
//                   M500 1130
//                   L500 1030
//                   C500 950 620 950 650 950
//                   L760 950
//                   C850 950 850 790 760 790
//                   L320 790
//                   C220 790 220 620 320 620
//                   L720 620
//                   C820 620 820 450 720 450
//                   L310 450
//                   C210 450 210 270 310 270
//                   L670 270
//                   C760 270 760 160 760 120
//                   L760 65
//                 "
//                 stroke="#fed7aa"
//                 strokeWidth="4"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeDasharray="22 22"
//               />
//             </svg>

//             {/* START */}
//             <div className="absolute bottom-[1%] left-[42%] z-20 flex items-center gap-3">
//               <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/25">
//                 <Flag size={20} />
//               </div>

//               <div>
//                 <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">
//                   Start
//                 </p>

//                 <p className="text-sm font-bold text-slate-950">2022</p>
//               </div>
//             </div>

//             {/* 2022 */}
//             <div className="absolute bottom-[9%] right-[2%] w-[420px]">
//               <RoadCard milestone={milestones[0]} />
//             </div>

//             {/* 2023 */}
//             <div className="absolute bottom-[26%] left-[1%] w-[420px]">
//               <RoadCard milestone={milestones[1]} />
//             </div>

//             {/* 2024 */}
//             <div className="absolute bottom-[43%] right-[1%] w-[420px]">
//               <RoadCard milestone={milestones[2]} />
//             </div>

//             {/* 2025 */}
//             <div className="absolute bottom-[61%] left-[1%] w-[420px]">
//               <RoadCard milestone={milestones[3]} />
//             </div>

//             {/* 2026 */}
//             <div className="absolute bottom-[78%] right-[2%] w-[420px]">
//               <RoadCard milestone={milestones[4]} />
//             </div>

//             {/* FUTURE */}
//             <div className="absolute right-[7%] top-[-1%] z-20">
//               <div className="flex items-center gap-4">
//                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_18px_40px_-20px_rgba(249,115,22,0.7)]">
//                   <Flag size={26} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] font-black uppercase tracking-[0.22em] text-orange-600">
//                     Next
//                   </p>

//                   <p className="text-3xl font-black tracking-[-0.04em] text-slate-950">
//                     Future
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* MOBILE JOURNEY */}
//           <div className="relative mt-14 space-y-5 lg:hidden">
//             <div className="absolute bottom-0 left-[25px] top-0 w-[3px] bg-gradient-to-b from-orange-500 via-orange-300 to-amber-200" />

//             {milestones.map((milestone) => {
//               const Icon = milestone.icon;

//               return (
//                 <div
//                   key={milestone.year}
//                   className="relative grid grid-cols-[52px_1fr] gap-4"
//                 >
//                   <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/20">
//                     <Icon size={19} />
//                   </div>

//                   <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
//                     <p className="text-3xl font-extrabold tracking-[-0.05em] text-orange-500">
//                       {milestone.year}
//                     </p>

//                     <h3 className="mt-2 text-xl font-extrabold tracking-[-0.03em] text-slate-950">
//                       {milestone.title}
//                     </h3>

//                     <p className="mt-3 text-sm leading-7 text-slate-600">
//                       {milestone.description}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}

//             <div className="relative grid grid-cols-[52px_1fr] gap-4">
//               <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-slate-950 text-white">
//                 <Flag size={19} />
//               </div>

//               <div className="rounded-2xl border border-orange-300/20 bg-gradient-to-br from-[#321000] to-[#5a1d00] p-5 text-white">
//                 <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
//                   Future
//                 </p>

//                 <p className="mt-2 text-2xl font-extrabold">
//                   Build. Learn. Grow.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 04 — THE CHALLENGES THAT SHAPED US                     */}
//       {/* ====================================================== */}

//       <section
//         id="challenges"
//         className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
//       >
//         <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-orange-100/60 blur-[130px]" />

//         <div className="relative mx-auto max-w-7xl">
//           {/* HEADER */}
//           <div className="grid items-end gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
//             <div>
//               <div className="mb-6 flex items-center gap-3">
//                 <span className="h-px w-9 bg-orange-500" />

//                 <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
//                   Lessons Along the Way
//                 </p>
//               </div>

//               <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[56px]">
//                 The Challenges
//                 <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
//                   That Shaped Us.
//                 </span>
//               </h2>
//             </div>

//             <div className="border-l-[3px] border-orange-500 bg-orange-50/70 px-6 py-6 sm:px-8">
//               <p className="text-base leading-8 text-slate-600">
//                 Every journey comes with moments that test our thinking,
//                 patience, and ability to adapt. Those moments became valuable
//                 learning experiences that helped shape how we approach our
//                 work today.
//               </p>
//             </div>
//           </div>

//           {/* CHALLENGE CARDS */}
//           <div className="mt-14 grid gap-5 md:grid-cols-3">
//             {challenges.map((item) => {
//               const Icon = item.icon;

//               return (
//                 <div
//                   key={item.number}
//                   className="group relative overflow-hidden rounded-[1.8rem] border border-orange-200/70 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-orange-300 hover:shadow-[0_24px_55px_-35px_rgba(234,88,12,0.4)] sm:p-8"
//                 >
//                   <span className="pointer-events-none absolute -right-2 -top-6 text-[110px] font-extrabold leading-none tracking-[-0.08em] text-orange-500/[0.06] transition-colors duration-500 group-hover:text-orange-500/[0.11]">
//                     {item.number}
//                   </span>

//                   <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-amber-400 text-white shadow-lg shadow-orange-500/20 transition-transform duration-500 group-hover:scale-105">
//                     <Icon size={23} strokeWidth={1.7} />
//                   </div>

//                   <p className="relative mt-8 text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600">
//                     {item.label}
//                   </p>

//                   <h3 className="relative mt-3 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950">
//                     {item.title}
//                   </h3>

//                   <p className="relative mt-4 text-sm leading-7 text-slate-600">
//                     {item.description}
//                   </p>

//                   <div className="relative mt-7 h-[3px] w-10 rounded-full bg-gradient-to-r from-orange-600 to-amber-400 transition-all duration-500 group-hover:w-20" />
//                 </div>
//               );
//             })}
//           </div>

//           {/* BOTTOM STATEMENT */}
//           <div className="mt-9 flex flex-col gap-4 rounded-2xl border border-orange-200/70 bg-gradient-to-r from-orange-50 to-amber-50 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
//             <p className="max-w-3xl text-sm font-bold leading-7 text-slate-800 sm:text-base">
//               We see challenges not simply as obstacles, but as opportunities
//               to learn, improve, and move forward with greater confidence.
//             </p>

//             <span className="shrink-0 text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600">
//               Keep Moving Forward
//             </span>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 05 — MORE THAN MILESTONES                              */}
//       {/* ====================================================== */}

//       <section
//         id="more-than-milestones"
//         className="relative overflow-hidden bg-[#faf7f3] px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
//       >
//         <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-amber-100/60 blur-[130px]" />

//         <div className="relative mx-auto max-w-7xl">
//           <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
//             {/* LEFT */}
//             <div>
//               <div className="mb-6 flex items-center gap-3">
//                 <span className="h-px w-9 bg-orange-500" />

//                 <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
//                   Beyond the Timeline
//                 </p>
//               </div>

//               <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[58px]">
//                 More Than
//                 <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
//                   Milestones.
//                 </span>
//               </h2>

//               <p className="mt-7 max-w-md text-base leading-8 text-slate-600">
//                 Progress was not only about doing more. It changed the way we
//                 approached problems, collaboration, design, and technology.
//               </p>

//               <div className="mt-9 flex items-center gap-3">
//                 <div className="h-[3px] w-12 rounded-full bg-orange-500" />

//                 <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
//                   A Change in Perspective
//                 </p>
//               </div>
//             </div>

//             {/* RIGHT */}
//             <div className="overflow-hidden rounded-[1.8rem] border border-orange-100 bg-white px-6 sm:px-9">
//               {[
//                 {
//                   number: "01",
//                   title: "From Features to Purpose",
//                   text: "We learned to look beyond what a product can do and focus more closely on why it should exist.",
//                   icon: Target,
//                 },
//                 {
//                   number: "02",
//                   title: "From Individual Ideas to Collaboration",
//                   text: "Different perspectives helped us make stronger decisions and create more thoughtful outcomes.",
//                   icon: Users,
//                 },
//                 {
//                   number: "03",
//                   title: "From Completion to Improvement",
//                   text: "Finishing a project became another starting point for learning, feedback, and refinement.",
//                   icon: BookOpen,
//                 },
//               ].map((item) => {
//                 const Icon = item.icon;

//                 return (
//                   <div
//                     key={item.number}
//                     className="group grid gap-5 border-b border-orange-100 py-8 last:border-b-0 sm:grid-cols-[60px_1fr_auto] sm:items-center"
//                   >
//                     <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-400 group-hover:text-white">
//                       <Icon size={19} />
//                     </div>

//                     <div>
//                       <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-500">
//                         Shift {item.number}
//                       </p>

//                       <h3 className="mt-1 text-xl font-extrabold tracking-[-0.03em] text-slate-950">
//                         {item.title}
//                       </h3>

//                       <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
//                         {item.text}
//                       </p>
//                     </div>

//                     <span className="hidden text-5xl font-extrabold tracking-[-0.07em] text-orange-500/[0.08] sm:block">
//                       {item.number}
//                     </span>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 06 — STORY STATEMENT                                   */}
//       {/* ====================================================== */}

//       <section className="relative isolate overflow-hidden bg-[#100400] px-6 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
//         <div className="pointer-events-none absolute inset-0">
//           <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-orange-500/20 blur-[130px]" />

//           <div className="absolute -bottom-40 left-[20%] h-96 w-96 rounded-full bg-amber-500/10 blur-[130px]" />

//           <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
//         </div>

//         <div className="relative mx-auto max-w-7xl">
//           <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
//             <div>
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-300/20 bg-orange-500/10 text-orange-300">
//                 <Compass size={34} strokeWidth={1.4} />
//               </div>

//               <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
//                 What the Journey Taught Us
//               </p>
//             </div>

//             <div>
//               <p className="text-3xl font-extrabold leading-[1.25] tracking-[-0.04em] text-white sm:text-4xl lg:text-[48px]">
//                 Growth is not simply about how far we move. It is about{" "}
//                 <span className="bg-gradient-to-r from-orange-300 via-amber-300 to-orange-400 bg-clip-text text-transparent">
//                   what we learn along the way
//                 </span>{" "}
//                 and how that learning changes what we build next.
//               </p>

//               <div className="mt-9 h-[3px] w-20 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 07 — EASYMASTER TODAY                                  */}
//       {/* ====================================================== */}

//       <section
//         id="easymaster-today"
//         className="relative overflow-hidden bg-white px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
//       >
//         <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-orange-100/60 blur-[130px]" />

//         <div className="relative mx-auto max-w-7xl">
//           <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
//             {/* LEFT */}
//             <div>
//               <div className="mb-6 flex items-center gap-3">
//                 <span className="h-px w-9 bg-orange-500" />

//                 <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
//                   The Present
//                 </p>
//               </div>

//               <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[58px]">
//                 EasyMaster
//                 <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
//                   Today.
//                 </span>
//               </h2>

//               <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">
//                 Today, EasyMaster brings together technology, design,
//                 creativity, and continuous learning to approach digital
//                 challenges with greater clarity and purpose.
//               </p>

//               <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
//                 The experience behind us has strengthened the foundation, but
//                 the mindset remains the same: stay curious, keep learning, and
//                 continue improving.
//               </p>
//             </div>

//             {/* RIGHT */}
//             <div className="relative">
//               <div className="absolute -inset-5 rounded-[2.5rem] bg-orange-200/40 blur-2xl" />

//               <div className="relative overflow-hidden rounded-[2rem] border border-orange-200/70 bg-gradient-to-br from-orange-50 via-white to-amber-100/70 p-8 shadow-[0_25px_65px_-40px_rgba(234,88,12,0.3)] sm:p-10">
//                 <span className="absolute -bottom-8 right-2 text-[140px] font-extrabold leading-none tracking-[-0.08em] text-orange-500/[0.06]">
//                   NOW
//                 </span>

//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-amber-400 text-white shadow-lg shadow-orange-500/20">
//                   <Rocket size={28} />
//                 </div>

//                 <p className="relative mt-9 text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-600">
//                   Current Direction
//                 </p>

//                 <p className="relative mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">
//                   Learn More.
//                   <br />
//                   Build Better.
//                   <br />
//                   <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
//                     Go Further.
//                   </span>
//                 </p>

//                 <div className="relative mt-8 h-[3px] w-20 rounded-full bg-gradient-to-r from-orange-600 to-amber-400" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 08 — OUR STORY IN NUMBERS                              */}
//       {/* ====================================================== */}

//       <section
//         id="story-in-numbers"
//         className="relative scroll-mt-24 isolate overflow-hidden bg-[#faf7f3] px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
//       >
//         <div className="pointer-events-none absolute inset-0">
//           <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-200/30 blur-[130px]" />

//           <div className="absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-amber-200/30 blur-[120px]" />
//         </div>

//         <div className="relative mx-auto max-w-7xl">
//           {/* HEADER */}
//           <div className="mx-auto max-w-3xl text-center">
//             <div className="mb-6 flex items-center justify-center gap-3">
//               <span className="h-px w-9 bg-orange-500" />

//               <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
//                 Our Story in Numbers
//               </p>

//               <span className="h-px w-9 bg-orange-500" />
//             </div>

//             <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[60px]">
//               A Journey Told
//               <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
//                 Through Milestones.
//               </span>
//             </h2>

//             <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
//               Every number represents a moment, a stage, or an opportunity
//               that forms part of the EasyMaster story.
//             </p>
//           </div>

//           {/* NUMBERS GRID */}
//           <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             {storyNumbers.map((item, index) => (
//               <div
//                 key={item.label}
//                 className="group relative overflow-hidden rounded-[1.8rem] border border-orange-200/70 bg-gradient-to-br from-white via-white to-orange-50 p-7 shadow-[0_15px_40px_-32px_rgba(234,88,12,0.3)] transition-all duration-500 hover:-translate-y-2 hover:border-orange-300 hover:shadow-[0_24px_55px_-35px_rgba(234,88,12,0.4)] sm:p-8"
//               >
//                 <span className="absolute -right-2 -top-6 text-[110px] font-extrabold leading-none tracking-[-0.08em] text-orange-500/[0.05] transition-colors duration-500 group-hover:text-orange-500/[0.1]">
//                   0{index + 1}
//                 </span>

//                 <div className="relative">
//                   <div className="h-[3px] w-10 rounded-full bg-gradient-to-r from-orange-600 to-amber-400 transition-all duration-500 group-hover:w-16" />

//                   <p className="mt-8 text-5xl font-extrabold tracking-[-0.07em] text-transparent bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text sm:text-[54px]">
//                     {item.number}
//                   </p>

//                   <h3 className="mt-4 text-lg font-extrabold tracking-[-0.03em] text-slate-950">
//                     {item.label}
//                   </h3>

//                   <p className="mt-3 text-sm leading-7 text-slate-600">
//                     {item.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* BOTTOM LINE */}
//           <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
//             <span className="h-[3px] w-10 rounded-full bg-orange-500" />

//             <p className="text-sm font-bold leading-7 text-slate-700">
//               The numbers mark our journey. The story is still being written.
//             </p>

//             <span className="h-[3px] w-10 rounded-full bg-orange-500" />
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 09 — LOOKING AHEAD                                     */}
//       {/* ====================================================== */}

//       <section
//         id="looking-ahead"
//         className="relative isolate overflow-hidden bg-white px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
//       >
//         <div className="pointer-events-none absolute inset-0">
//           <div className="absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-orange-100/60 blur-[140px]" />

//           <div className="absolute -bottom-40 left-[-100px] h-[400px] w-[400px] rounded-full bg-amber-100/50 blur-[130px]" />
//         </div>

//         <div className="relative mx-auto max-w-7xl">
//           <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
//             {/* LEFT */}
//             <div>
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-amber-400 text-white shadow-[0_18px_35px_-20px_rgba(249,115,22,0.7)]">
//                 <Flag size={27} />
//               </div>

//               <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
//                 Looking Ahead
//               </p>
//             </div>

//             {/* RIGHT */}
//             <div>
//               <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-[64px]">
//                 The Road Does Not
//                 <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">
//                   End Here.
//                 </span>
//               </h2>

//               <div className="mt-8 grid gap-8 sm:grid-cols-2">
//                 <p className="text-base leading-8 text-slate-600">
//                   The future is an opportunity to continue expanding what we
//                   can create, the challenges we can solve, and the people we
//                   can build alongside.
//                 </p>

//                 <p className="text-base leading-8 text-slate-600">
//                   New technology will continue to change the road ahead. Our
//                   goal is to keep learning, adapting, and moving forward with a
//                   clear sense of purpose.
//                 </p>
//               </div>

//               <div className="mt-9 flex items-center gap-4 border-t border-orange-200 pt-7">
//                 <MoveUpRight size={21} className="text-orange-600" />

//                 <p className="text-lg font-bold text-slate-900">
//                   Build. Learn. Grow. Then keep going.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ====================================================== */}
//       {/* 10 — FINAL CTA                                         */}
//       {/* ====================================================== */}

//       <section
//         className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-20 text-white lg:py-24"
//         style={{
//           backgroundImage:
//             "linear-gradient(120deg, #c2410c, #ea580c, #f97316, #fb923c, #f59e0b, #c2410c)",
//           backgroundSize: "500% 500%",
//           animation: "storyGradient 18s ease-in-out infinite",
//         }}
//       >
//         <div className="story-circle-one pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[48px] border-white/10" />

//         <div className="story-circle-two pointer-events-none absolute -bottom-40 left-[18%] h-96 w-96 rounded-full border-[55px] border-white/10" />

//         <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
//           <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
//             <div className="max-w-4xl">
//               <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/75">
//                 The Journey Continues
//               </p>

//               <h2 className="mt-5 text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] sm:text-5xl lg:text-[64px]">
//                 Every Story Leads
//                 <span className="block text-white/75">
//                   To What Comes Next.
//                 </span>
//               </h2>

//               <p className="mt-7 max-w-2xl text-base leading-8 text-white/85">
//                 Discover the people behind the journey, explore what guides
//                 our work, or start a conversation about the next idea we can
//                 build together.
//               </p>
//             </div>

//             <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
//               <Link
//                 href="/company/team"
//                 className="group inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-orange-600 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50"
//               >
//                 Meet Our Team

//                 <ArrowRight
//                   size={17}
//                   className="transition-transform duration-300 group-hover:translate-x-1"
//                 />
//               </Link>

//               <Link
//                 href="/company/about"
//                 className="inline-flex min-w-[210px] items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
//               >
//                 Explore Our Foundation

//                 <Compass size={17} />
//               </Link>
//             </div>
//           </div>
//         </div>

//         <style>{`
//           @keyframes storyGradient {
//             0% {
//               background-position: 0% 50%;
//             }

//             50% {
//               background-position: 100% 50%;
//             }

//             100% {
//               background-position: 0% 50%;
//             }
//           }

//           @keyframes storyCircleOne {
//             0% {
//               transform: translate(0, 0) scale(1);
//             }

//             50% {
//               transform: translate(-30px, 28px) scale(1.08);
//             }

//             100% {
//               transform: translate(0, 0) scale(1);
//             }
//           }

//           @keyframes storyCircleTwo {
//             0% {
//               transform: translate(0, 0) scale(1);
//             }

//             50% {
//               transform: translate(38px, -25px) scale(0.94);
//             }

//             100% {
//               transform: translate(0, 0) scale(1);
//             }
//           }

//           .story-circle-one {
//             animation: storyCircleOne 18s ease-in-out infinite;
//           }

//           .story-circle-two {
//             animation: storyCircleTwo 22s ease-in-out infinite;
//           }

//           @media (prefers-reduced-motion: reduce) {
//             .story-circle-one,
//             .story-circle-two {
//               animation: none;
//             }
//           }
//         `}</style>
//       </section>

//       {/* ====================================================== */}
//       {/* PAGE CLOSING                                            */}
//       {/* ====================================================== */}

//       <footer className="border-t border-slate-100 bg-white px-6 py-8 sm:px-8 lg:px-12">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
//           <Link
//             href="/company"
//             className="text-sm font-bold tracking-tight text-slate-900 transition-colors hover:text-orange-500"
//           >
//             EasyMaster <span className="text-orange-500">IT Solutions</span>
//           </Link>

//           <p className="text-xs leading-6 text-slate-400">
//             Built with purpose. Driven by creativity. Always moving forward.
//           </p>

//           <Link
//             href="/company"
//             className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition-colors hover:text-orange-500"
//           >
//             Back to About Us
//             <ArrowRight size={14} />
//           </Link>
//         </div>
//       </footer>
//     </main>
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

//   return (
//     <div className="group relative">
//       <div
//         className={`
//           relative
//           overflow-hidden
//           rounded-[1.4rem]
//           bg-gradient-to-r
//           ${milestone.tone}
//           p-[1px]
//           shadow-[0_22px_45px_-30px_rgba(234,88,12,0.5)]
//           transition-all
//           duration-500
//           group-hover:-translate-y-1
//         `}
//         style={{
//           clipPath:
//             milestone.side === "right"
//               ? "polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)"
//               : "polygon(34px 0, 100% 0, 100% 100%, 0 100%, 0 34px)",
//         }}
//       >
//         <div
//           className="grid min-h-[150px] grid-cols-[110px_1fr] overflow-hidden rounded-[1.35rem] bg-white"
//           style={{
//             clipPath:
//               milestone.side === "right"
//                 ? "polygon(0 0, calc(100% - 33px) 0, 100% 33px, 100% 100%, 0 100%)"
//                 : "polygon(33px 0, 100% 0, 100% 100%, 0 100%, 0 33px)",
//           }}
//         >
//           {/* YEAR */}
//           <div
//             className={`
//               flex
//               flex-col
//               items-center
//               justify-center
//               bg-gradient-to-br
//               ${milestone.tone}
//               px-4
//               text-white
//             `}
//           >
//             <Icon size={22} strokeWidth={1.7} />

//             <span className="mt-3 text-[32px] font-extrabold tracking-[-0.06em]">
//               {milestone.year}
//             </span>
//           </div>

//           {/* CONTENT */}
//           <div className="relative flex flex-col justify-center px-6 py-5">
//             <h3 className="text-xl font-extrabold leading-tight tracking-[-0.035em] text-slate-950">
//               {milestone.title}
//             </h3>

//             <p className="mt-2 text-sm leading-6 text-slate-600">
//               {milestone.description}
//             </p>

//             <div className="mt-4 h-[3px] w-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500 group-hover:w-16" />
//           </div>
//         </div>
//       </div>
//     </div>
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
CalendarDays,
  Smartphone,
  Users,
} from "lucide-react";
import { useState } from "react";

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

/* ============================================================ */
/* MAIN PAGE                                                    */
/* ============================================================ */

export default function OurStoryPage() {

    const [showFirstPoster, setShowFirstPoster] = useState(false);
const [hasShuffled, setHasShuffled] = useState(false);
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
        className={`relative scroll-mt-24 overflow-hidden bg-[#fffaf5] ${sectionSpacing}`}
      >
        <div className={sectionContainer}>
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            {/* LEFT — CREATIVE VISUAL */}

            <div className="relative">
              <div className="absolute -inset-4 rounded-[3rem] bg-orange-200/30 blur-2xl" />

              <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#c2410c] via-[#ea580c] to-[#f59e0b] p-8 text-white sm:p-12">
                <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10" />

                <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full border-[45px] border-white/10" />

                <p className="relative text-xs font-bold uppercase tracking-[0.22em] text-orange-100">
                  The Original Identity
                </p>

                <div className="relative my-10 flex justify-center">
                  <div className="flex h-36 w-36 rotate-[-8deg] items-center justify-center rounded-[2rem] border border-white/30 bg-white/15 shadow-2xl backdrop-blur-xl sm:h-44 sm:w-44">
                    <Palette size={85} strokeWidth={1.1} />
                  </div>
                </div>

                <h3 className="relative text-center text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                  EasyMaster
                  <span className="block font-medium text-orange-100">
                    Graphics
                  </span>
                </h3>

                <div className="relative mt-8 flex items-center justify-between border-t border-white/25 pt-6">
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-orange-100">
                    Creative Beginnings
                  </span>

                  <span className="text-xl font-extrabold">
                    2022
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT — CONTENT */}

            <div>
              <SectionLabel>The Unplanned Beginning</SectionLabel>

              <h2 className={sectionHeading}>
                No Grand Plan.
                <span className={`block ${gradientText}`}>
                  Just a Beginning.
                </span>
              </h2>

              <p className={`mt-7 ${bodyText}`}>
                EasyMaster was not originally created with the
                intention of becoming an IT company. It began
                with graphic design, a small opportunity, and
                the experience of creating something for someone.
              </p>

              <p className={`mt-5 ${bodyText}`}>
                As more opportunities appeared, we continued
                working under the name EasyMaster Graphics.
                What began without a formal business plan
                gradually developed into a journey with a
                greater sense of direction.
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-orange-200 pt-7">
                <Lightbulb
                  size={25}
                  className="shrink-0 text-orange-600"
                />

                <p className="text-base font-bold leading-7">
                  A small opportunity became the foundation
                  for something bigger.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>



{/* ====================================================== */}
{/* 03 — THE UNPLANNED BEGINNING                           */}
{/* ====================================================== */}

<section
  id="the-unplanned-beginning"
  className={`relative scroll-mt-24 overflow-hidden bg-[#fffaf5] ${sectionSpacing}`}
>

  <div className={sectionContainer}>

    <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

      {/* ================================================== */}
      {/* LEFT — ORIGINAL BRAND IDENTITY                     */}
      {/* ================================================== */}

      <div className="relative min-w-0">

        {/* OUTER GLOW */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-orange-200/30 blur-2xl"
        />

        {/* ================================================ */}
        {/* ANIMATED GRADIENT CARD                           */}
        {/* ================================================ */}

        <div className="em-original-brand-card relative isolate overflow-hidden rounded-[2rem] p-8 text-white shadow-[0_25px_60px_-30px_rgba(194,65,12,0.4)] sm:p-12">

          {/* ============================================== */}
          {/* DECORATIVE BACKGROUND CIRCLES                  */}
          {/* ============================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/20"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full border-[45px] border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-12 h-52 w-52 rounded-full border border-white/20"
          />

          {/* SOFT LIGHT EFFECTS */}

          <div className="pointer-events-none absolute -right-20 top-1/3 h-60 w-60 rounded-full bg-amber-300/20 blur-[80px]" />

          <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-orange-300/20 blur-[80px]" />

          {/* ============================================== */}
          {/* TOP LABEL                                      */}
          {/* ============================================== */}

          <div className="relative flex items-center gap-3">

            <span className="h-[2px] w-8 rounded-full bg-white/70" />

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-100">
              The Original Identity
            </p>

          </div>

          {/* ============================================== */}
          {/* ORIGINAL EASYMASTER GRAPHICS LOGO              */}
          {/* ============================================== */}

          <div className="relative my-9 flex justify-center sm:my-12">

            {/* LOGO BACKGROUND GLOW */}

            <div
              aria-hidden="true"
              className="em-original-logo-glow pointer-events-none absolute inset-0 mx-auto w-[80%] rounded-full bg-amber-200/30 blur-[50px]"
            />

            {/* DECORATIVE BACK LAYER */}

            <div
              aria-hidden="true"
              className="absolute inset-y-2 w-[82%] max-w-[350px] rotate-[5deg] rounded-[1.8rem] border border-white/20 bg-white/10"
            />

            {/* MAIN LOGO CONTAINER */}

            <div className="group relative flex h-[190px] w-full max-w-[350px] rotate-[-4deg] items-center justify-center overflow-hidden rounded-[1.8rem] border border-white/40 bg-white/15 p-6 shadow-[0_20px_50px_rgba(124,45,18,0.25)] backdrop-blur-xl transition-transform duration-500 hover:rotate-0 sm:h-[220px] sm:p-8">

              {/* GLASS SURFACE */}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-white/5" />

              {/* ORIGINAL LOGO IMAGE */}

              <div className="relative h-full w-full">

                <Image
                  src="/images/companypage/companyculture/old_EM_logo.png"
                  alt="The original EasyMaster Graphics logo from 2022"
                  fill
                  sizes="(max-width: 640px) 75vw, 350px"
                  className="object-contain drop-shadow-[0_8px_15px_rgba(124,45,18,0.2)]"
                />

              </div>

              {/* ========================================== */}
              {/* DIAGONAL SHINING EFFECT                    */}
              {/* ========================================== */}

              <div
                aria-hidden="true"
                className="em-original-logo-shine pointer-events-none absolute"
              />

              {/* TOP GLASS HIGHLIGHT */}

              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

              {/* BOTTOM GLASS HIGHLIGHT */}

              <div className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            </div>

          </div>

          {/* ============================================== */}
          {/* ORIGINAL BRAND NAME                            */}
          {/* ============================================== */}

          <h3 className="relative text-center text-4xl font-extrabold leading-[1.15] tracking-[-0.05em] sm:text-5xl">

            EasyMaster

            <span className="mt-1 block font-medium text-orange-100">
              Graphics
            </span>

          </h3>

          {/* ============================================== */}
          {/* CARD FOOTER                                    */}
          {/* ============================================== */}

          <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-white/25 pt-6">

            <div className="flex items-center gap-2.5">

              <span className="h-2 w-2 rounded-full bg-amber-200 shadow-[0_0_12px_rgba(253,230,138,0.8)]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-orange-100 sm:text-xs">
                Creative Beginnings
              </span>

            </div>

            <span className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              2022
            </span>

          </div>

        </div>

      </div>

      {/* ================================================== */}
      {/* RIGHT — STORY CONTENT                              */}
      {/* ================================================== */}

      <div className="relative min-w-0">

        <SectionLabel>
          The Unplanned Beginning
        </SectionLabel>

        {/* ================================================ */}
        {/* MAIN HEADING — DESCENDER FIX                     */}
        {/* ================================================ */}

        <h2 className={`${sectionHeading} !leading-[1.15]`}>

          <span className="block">
            No Grand Plan.
          </span>

          <span
            className={`block pb-3 ${gradientText}`}
            style={{
              lineHeight: 1.18,
            }}
          >
            Just a Beginning.
          </span>

        </h2>

        {/* ================================================ */}
        {/* STORY PARAGRAPH 01                               */}
        {/* ================================================ */}

        <p className={`mt-5 ${bodyText}`}>

          EasyMaster was not originally created with the
          intention of becoming an IT company. It began
          with graphic design, a small opportunity, and
          the experience of creating something for someone.

        </p>

        {/* ================================================ */}
        {/* STORY PARAGRAPH 02                               */}
        {/* ================================================ */}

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

        {/* ================================================ */}
        {/* ANIMATED LIGHTBULB STATEMENT                     */}
        {/* ================================================ */}

        <div className="mt-8 flex items-center gap-5 border-t border-orange-200 pt-7 sm:gap-6">

          {/* ============================================== */}
          {/* LIGHTBULB ANIMATION CONTAINER                  */}
          {/* ============================================== */}

          <div
            aria-hidden="true"
            className="relative isolate flex h-[68px] w-[68px] shrink-0 items-center justify-center sm:h-[80px] sm:w-[80px]"
          >

            {/* OUTER LIGHT GLOW */}

            <div className="em-origin-bulb-glow pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.45)_0%,rgba(251,146,60,0.15)_45%,transparent_72%)]" />

            {/* EXPANDING LIGHT RING 01 */}

            <div className="em-origin-bulb-ring pointer-events-none absolute inset-3 rounded-full border border-amber-400/60" />

            {/* EXPANDING LIGHT RING 02 */}

            <div className="em-origin-bulb-ring em-origin-bulb-ring-delay pointer-events-none absolute inset-3 rounded-full border border-orange-300/50" />

            {/* BULB BACKGROUND */}

            <div className="relative flex h-full w-full items-center justify-center rounded-[1.5rem] border border-amber-200 bg-gradient-to-br from-[#fff7df] via-[#ffedd5] to-[#fed7aa] shadow-[0_8px_25px_-8px_rgba(249,115,22,0.35)]">

              {/* INNER LIGHT */}

              <div className="em-origin-bulb-inner-light pointer-events-none absolute inset-2 rounded-full bg-amber-300/40 blur-xl" />

              {/* ========================================== */}
              {/* LIGHTBULB ICON                             */}
              {/* ========================================== */}

              <Lightbulb
                size={39}
                strokeWidth={1.65}
                className="em-origin-lightbulb relative fill-amber-200/60 text-orange-600 sm:h-11 sm:w-11"
              />

            </div>

            {/* ============================================ */}
            {/* ANIMATED LIGHT RAYS                          */}
            {/* ============================================ */}

            {[0, 1, 2, 3, 4, 5, 6, 7].map((ray) => (

              <div
                key={ray}
                className="pointer-events-none absolute inset-0"
                style={{
                  transform: `rotate(${ray * 45}deg)`,
                }}
              >

                <span
                  className="em-origin-light-ray absolute -top-3 left-1/2 h-2.5 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-t from-orange-500 to-amber-300"
                  style={{
                    animationDelay: `${ray * 0.12}s`,
                  }}
                />

              </div>

            ))}

          </div>

          {/* ============================================== */}
          {/* STATEMENT                                      */}
          {/* ============================================== */}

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

  {/* ====================================================== */}
  {/* SECTION 03 — ANIMATIONS                                */}
  {/* ====================================================== */}

  <style>{`

    /* ==================================================== */
    /* ANIMATED BRAND CARD BACKGROUND                       */
    /* ==================================================== */

    .em-original-brand-card {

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
        emOriginalBrandGradient
        14s
        ease-in-out
        infinite;

    }

    @keyframes emOriginalBrandGradient {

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
    /* ORIGINAL LOGO — SHINING EFFECT                       */
    /* ==================================================== */

    .em-original-logo-shine {

      top: -60%;
      left: -80%;

      width: 38%;
      height: 220%;

      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(255,255,255,0.08) 20%,
        rgba(255,255,255,0.55) 50%,
        rgba(255,255,255,0.08) 80%,
        transparent 100%
      );

      transform: skewX(-25deg);

      animation:
        emOriginalLogoShine
        5s
        ease-in-out
        infinite;

    }

    @keyframes emOriginalLogoShine {

      0%,
      15% {
        left: -80%;
        opacity: 0;
      }

      22% {
        opacity: 1;
      }

      55% {
        left: 150%;
        opacity: 1;
      }

      60%,
      100% {
        left: 150%;
        opacity: 0;
      }

    }


    /* ==================================================== */
    /* LOGO BACKGROUND GLOW                                 */
    /* ==================================================== */

    .em-original-logo-glow {

      animation:
        emOriginalLogoGlow
        5s
        ease-in-out
        infinite;

    }

    @keyframes emOriginalLogoGlow {

      0%,
      100% {
        opacity: 0.45;
        transform: scale(0.9);
      }

      50% {
        opacity: 0.9;
        transform: scale(1.1);
      }

    }


    /* ==================================================== */
    /* LIGHTBULB — OUTER GLOW                               */
    /* ==================================================== */

    .em-origin-bulb-glow {

      animation:
        emOriginBulbGlow
        2.8s
        ease-in-out
        infinite;

    }

    @keyframes emOriginBulbGlow {

      0%,
      100% {
        opacity: 0.45;
        transform: scale(0.85);
      }

      50% {
        opacity: 1;
        transform: scale(1.25);
      }

    }


    /* ==================================================== */
    /* LIGHTBULB — EXPANDING LIGHT RINGS                    */
    /* ==================================================== */

    .em-origin-bulb-ring {

      animation:
        emOriginBulbRing
        2.8s
        ease-out
        infinite;

    }

    .em-origin-bulb-ring-delay {

      animation-delay: 1.4s;

    }

    @keyframes emOriginBulbRing {

      0% {
        opacity: 0.8;
        transform: scale(0.85);
      }

      80%,
      100% {
        opacity: 0;
        transform: scale(2);
      }

    }


    /* ==================================================== */
    /* LIGHTBULB — INNER LIGHT                              */
    /* ==================================================== */

    .em-origin-bulb-inner-light {

      animation:
        emOriginBulbInnerLight
        2.8s
        ease-in-out
        infinite;

    }

    @keyframes emOriginBulbInnerLight {

      0%,
      100% {
        opacity: 0.4;
      }

      50% {
        opacity: 1;
      }

    }


    /* ==================================================== */
    /* LIGHTBULB ICON — ILLUMINATION                        */
    /* ==================================================== */

    .em-origin-lightbulb {

      animation:
        emOriginLightbulb
        2.8s
        ease-in-out
        infinite;

    }

    @keyframes emOriginLightbulb {

      0%,
      100% {

        filter:
          drop-shadow(
            0 0 3px rgba(245,158,11,0.35)
          );

      }

      50% {

        filter:
          drop-shadow(
            0 0 10px rgba(245,158,11,0.85)
          )
          drop-shadow(
            0 0 18px rgba(251,191,36,0.45)
          );

      }

    }


    /* ==================================================== */
    /* LIGHTBULB — RADIATING LIGHT RAYS                     */
    /* ==================================================== */

    .em-origin-light-ray {

      animation:
        emOriginLightRay
        2.8s
        ease-in-out
        infinite;

    }

    @keyframes emOriginLightRay {

      0%,
      100% {
        opacity: 0.25;
        transform:
          translateX(-50%)
          translateY(3px)
          scaleY(0.65);
      }

      50% {
        opacity: 1;
        transform:
          translateX(-50%)
          translateY(-3px)
          scaleY(1.15);
      }

    }


    /* ==================================================== */
    /* REDUCED MOTION                                       */
    /* ==================================================== */

    @media (prefers-reduced-motion: reduce) {

      .em-original-brand-card,
      .em-original-logo-shine,
      .em-original-logo-glow,
      .em-origin-bulb-glow,
      .em-origin-bulb-ring,
      .em-origin-bulb-inner-light,
      .em-origin-lightbulb,
      .em-origin-light-ray {

        animation: none !important;

      }

      .em-original-logo-shine,
      .em-origin-bulb-ring {

        display: none;

      }

      .em-original-brand-card {

        background-position: 50% 50%;

      }

    }

  `}</style>

</section>

{/* ====================================================== */}
{/* 03 — THE UNPLANNED BEGINNING                           */}
{/* ====================================================== */}

<section
  id="the-unplanned-beginning"
  className={`relative scroll-mt-24 overflow-hidden bg-[#fffaf5] ${sectionSpacing}`}
>

  <div className={sectionContainer}>

    <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

      {/* ================================================== */}
      {/* LEFT — ORIGINAL BRAND IDENTITY                     */}
      {/* ================================================== */}

      <div className="relative min-w-0">

        {/* OUTER GLOW */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-orange-200/30 blur-2xl"
        />

        {/* ================================================== */}
        {/* ANIMATED ORANGE BRAND CARD                         */}
        {/* ================================================== */}

        <div className="em-original-brand-card relative isolate overflow-hidden rounded-[2rem] p-8 text-white shadow-[0_25px_60px_-30px_rgba(194,65,12,0.4)] sm:p-12">

          {/* ============================================== */}
          {/* DECORATIVE BACKGROUND CIRCLES                  */}
          {/* ============================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/20"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full border-[45px] border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-12 h-52 w-52 rounded-full border border-white/20"
          />

          {/* SOFT BACKGROUND LIGHTS */}

          <div className="pointer-events-none absolute -right-20 top-1/3 h-60 w-60 rounded-full bg-amber-300/20 blur-[80px]" />

          <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-orange-300/20 blur-[80px]" />

          {/* ============================================== */}
          {/* TOP LABEL                                      */}
          {/* ============================================== */}

          <div className="relative flex items-center gap-3">

            <span className="h-[2px] w-8 rounded-full bg-white/70" />

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-100">
              The Original Identity
            </p>

          </div>

          {/* ============================================== */}
          {/* ORIGINAL LOGO — WITHOUT SEPARATE CARD          */}
          {/* ============================================== */}

{/* ============================================== */}
{/* ORIGINAL LOGO                                  */}
{/* ============================================== */}

<div className="relative -my-2 flex items-center justify-center sm:-my-3">

  <div className="relative h-[260px] w-full sm:h-[300px] lg:h-[320px]">

    <Image
      src="/images/companypage/companyculture/old_EM_logo.png"
      alt="The original EasyMaster Graphics logo from 2022"
      fill
      sizes="(max-width: 1024px) 90vw, 650px"
      className="scale-[1.25] object-contain drop-shadow-[0_8px_15px_rgba(124,45,18,0.2)] sm:scale-[1.4]"
    />

  </div>

</div>


          {/* ============================================== */}
          {/* CARD FOOTER                                    */}
          {/* ============================================== */}

          <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-white/25 pt-6">

            <div className="flex items-center gap-2.5">

              <span className="h-2 w-2 rounded-full bg-amber-200 shadow-[0_0_12px_rgba(253,230,138,0.8)]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-orange-100 sm:text-xs">
                Creative Beginnings
              </span>

            </div>

            <span className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              2022
            </span>

          </div>

          {/* ============================================== */}
          {/* FULL CARD SHINING EFFECT                       */}
          {/* ============================================== */}

          <div
            aria-hidden="true"
            className="em-original-card-shine pointer-events-none absolute z-20"
          />

        </div>

      </div>

      {/* ================================================== */}
      {/* RIGHT — STORY CONTENT                              */}
      {/* ================================================== */}

      <div className="relative min-w-0">

        <SectionLabel>
          The Unplanned Beginning
        </SectionLabel>

        {/* ================================================ */}
        {/* MAIN HEADING                                    */}
        {/* ================================================ */}

        <h2 className={`${sectionHeading} !leading-[1.15]`}>

          <span className="block">
            No Grand Plan.
          </span>

          <span
            className={`block pb-3 ${gradientText}`}
            style={{
              lineHeight: 1.18,
            }}
          >
            Just a Beginning.
          </span>

        </h2>

        {/* ================================================ */}
        {/* STORY PARAGRAPH 01                               */}
        {/* ================================================ */}

        <p className={`mt-5 ${bodyText}`}>

          EasyMaster was not originally created with the
          intention of becoming an IT company. It began
          with graphic design, a small opportunity, and
          the experience of creating something for someone.

        </p>

        {/* ================================================ */}
        {/* STORY PARAGRAPH 02                               */}
        {/* ================================================ */}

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

        {/* ================================================ */}
        {/* ILLUMINATED LIGHTBULB STATEMENT                  */}
        {/* ================================================ */}

        <div className="em-bulb-hover-area mt-8 flex items-center gap-5 border-t border-orange-200 pt-7 sm:gap-6">

          {/* ============================================== */}
          {/* LIGHTBULB — WITHOUT BACKGROUND CARD            */}
          {/* ============================================== */}

          {/* ============================================== */}
{/* COLOUR CHANGING LIGHTBULB                      */}
{/* ============================================== */}

<div
  aria-hidden="true"
  className="em-colour-bulb relative isolate flex h-[76px] w-[76px] shrink-0 items-center justify-center sm:h-[90px] sm:w-[90px]"
>

  {/* COLOUR CHANGING AMBIENT LIGHT */}

  <div className="em-colour-bulb-glow pointer-events-none absolute -inset-6 rounded-full" />

  {/* BULB SVG */}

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
          {/* ============================================== */}
          {/* STATEMENT                                      */}
          {/* ============================================== */}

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

  {/* ====================================================== */}
  {/* SECTION 03 — ANIMATIONS                                */}
  {/* ====================================================== */}

  <style>{`

    /* ==================================================== */
    /* ANIMATED BRAND CARD BACKGROUND                       */
    /* ==================================================== */

    .em-original-brand-card {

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
        emOriginalBrandGradient
        14s
        ease-in-out
        infinite;

    }

    @keyframes emOriginalBrandGradient {

      0%,
      100% {
        background-position: 0% 50%;
      }

      50% {
        background-position: 100% 50%;
      }

    }


    /* ==================================================== */
    /* FULL CARD — DIAGONAL SHINING EFFECT                  */
    /* ==================================================== */

    .em-original-card-shine {

      top: -50%;
      left: -85%;

      width: 40%;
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

      animation:
        emOriginalCardShine
        6s
        ease-in-out
        infinite;

    }

    @keyframes emOriginalCardShine {

      0%,
      15% {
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

      65%,
      100% {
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
/* BULB — DEFAULT STATE                                 */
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
/* BULB — HOVER ILLUMINATION                            */
/* ==================================================== */

.em-bulb-hover-area:hover .em-colour-bulb-glow {

  opacity: 0.18;

  transform: scale(1.05);

}

.em-bulb-hover-area:hover .em-colour-bulb-svg {

  filter: drop-shadow(0 0 4px currentColor);

}

.em-bulb-hover-area:hover .em-colour-bulb-rays {

  opacity: 1;

}


/* ==================================================== */
/* TOUCH DEVICES                                        */
/* ==================================================== */

.em-bulb-hover-area:active .em-colour-bulb-glow {

  opacity: 0.18;

  transform: scale(1.05);

}

.em-bulb-hover-area:active .em-colour-bulb-svg {

  filter: drop-shadow(0 0 4px currentColor);

}

.em-bulb-hover-area:active .em-colour-bulb-rays {

  opacity: 1;

}


/* ==================================================== */
/* REDUCED MOTION                                       */
/* ==================================================== */

@media (prefers-reduced-motion: reduce) {

  .em-colour-bulb {

    animation: none !important;

    color: #f97316;

  }

  .em-colour-bulb-glow,
  .em-colour-bulb-svg,
  .em-colour-bulb-rays {

    transition: none !important;

  }

}

    /* ==================================================== */
    /* LIGHTBULB — CENTRAL LIGHT                            */
    /* ==================================================== */

    .em-original-bulb-core {

      animation:
        emOriginalBulbCore
        3.5s
        ease-in-out
        infinite;

    }

    @keyframes emOriginalBulbCore {

      0%,
      100% {
        opacity: 0.45;
      }

      50% {
        opacity: 0.95;
      }

    }


    /* ==================================================== */
    /* LIGHTBULB — GLASS ILLUMINATION                       */
    /* ==================================================== */

    .em-original-bulb-icon {

      animation:
        emOriginalBulbIlluminate
        3.5s
        ease-in-out
        infinite;

    }

    @keyframes emOriginalBulbIlluminate {

      0%,
      100% {

        filter:
          drop-shadow(
            0 0 3px rgba(245,158,11,0.3)
          );

      }

      50% {

        filter:
          drop-shadow(
            0 0 8px rgba(251,191,36,0.75)
          )
          drop-shadow(
            0 0 16px rgba(251,191,36,0.35)
          );

      }

    }


    /* ==================================================== */
    /* LIGHT RAYS — SOFT BRIGHTNESS                         */
    /* ==================================================== */

    .em-original-bulb-rays {

      animation:
        emOriginalBulbRays
        3.5s
        ease-in-out
        infinite;

    }

    @keyframes emOriginalBulbRays {

      0%,
      100% {
        opacity: 0.5;
      }

      50% {
        opacity: 1;
      }

    }


    /* ==================================================== */
    /* LIGHTBULB — FILAMENT GLOW                            */
    /* ==================================================== */

    .em-original-bulb-filament {

      animation:
        emOriginalBulbFilament
        3.5s
        ease-in-out
        infinite;

    }

    @keyframes emOriginalBulbFilament {

      0%,
      100% {
        stroke: #f59e0b;
      }

      50% {
        stroke: #fbbf24;
        filter: drop-shadow(0 0 4px #fbbf24);
      }

    }


    /* ==================================================== */
    /* REDUCED MOTION                                       */
    /* ==================================================== */

    @media (prefers-reduced-motion: reduce) {

      .em-original-brand-card,
      .em-original-card-shine,
      .em-original-bulb-ambient,
      .em-original-bulb-core,
      .em-original-bulb-icon,
      .em-original-bulb-rays,
      .em-original-bulb-filament {

        animation: none !important;

      }

      .em-original-card-shine {
        display: none;
      }

      .em-original-brand-card {
        background-position: 50% 50%;
      }

    }

  `}</style>

</section>

      {/* ====================================================== */}
      {/* 04 — OUR JOURNEY                                       */}
      {/* ====================================================== */}

      <section
        id="our-journey"
        className={`relative scroll-mt-24 overflow-hidden bg-[#faf7f3] ${sectionSpacing}`}
      >
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-orange-200/25 blur-[150px]" />

        <div className={sectionContainer}>
          {/* HEADER */}

          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel center>Our Journey</SectionLabel>

            <h2 className={sectionHeading}>
              One Journey.
              <span className={`block ${gradientText}`}>
                Many Turning Points.
              </span>
            </h2>

            <p className={`mx-auto mt-6 max-w-2xl ${bodyText}`}>
              From a single poster design to a Private Limited
              company, every chapter represents a meaningful
              step in the EasyMaster story.
            </p>
          </div>

          {/* DESKTOP WINDING ROAD */}

          <div className="relative mt-20 hidden min-h-[1400px] xl:block">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 1400"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-1/2 top-0 h-full w-[760px] -translate-x-1/2"
              fill="none"
            >
              <path
                d="
                  M500 1350
                  L500 1240
                  C500 1170 600 1170 650 1170
                  L760 1170
                  C850 1170 850 970 760 970
                  L320 970
                  C220 970 220 770 320 770
                  L720 770
                  C820 770 820 570 720 570
                  L310 570
                  C210 570 210 370 310 370
                  L670 370
                  C760 370 760 220 760 150
                  L760 70
                "
                stroke="#431d0c"
                strokeWidth="68"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="
                  M500 1350
                  L500 1240
                  C500 1170 600 1170 650 1170
                  L760 1170
                  C850 1170 850 970 760 970
                  L320 970
                  C220 970 220 770 320 770
                  L720 770
                  C820 770 820 570 720 570
                  L310 570
                  C210 570 210 370 310 370
                  L670 370
                  C760 370 760 220 760 150
                  L760 70
                "
                stroke="#fed7aa"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="22 22"
              />
            </svg>

            {/* START */}

            <div className="absolute bottom-[1%] left-[43%] z-20 flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-600 to-amber-400 text-white shadow-xl shadow-orange-500/20">
                <Flag size={23} />
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
                  Start
                </p>
                <p className="text-xl font-extrabold">2022</p>
              </div>
            </div>

            <div className="absolute bottom-[10%] right-[1%] w-[420px]">
              <RoadCard milestone={milestones[0]} />
            </div>

            <div className="absolute bottom-[26%] left-[1%] w-[420px]">
              <RoadCard milestone={milestones[1]} />
            </div>

            <div className="absolute bottom-[42%] right-[1%] w-[420px]">
              <RoadCard milestone={milestones[2]} />
            </div>

            <div className="absolute bottom-[58%] left-[1%] w-[420px]">
              <RoadCard milestone={milestones[3]} />
            </div>

            <div className="absolute bottom-[74%] right-[1%] w-[420px]">
              <RoadCard milestone={milestones[4]} />
            </div>

            {/* FUTURE */}

            <div className="absolute right-[8%] top-0 z-20 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-600 to-amber-400 text-white shadow-xl shadow-orange-500/20">
                <Rocket size={27} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-600">
                  The Next Chapter
                </p>

                <p className="text-3xl font-extrabold tracking-tight">
                  Future
                </p>
              </div>
            </div>
          </div>

          {/* MOBILE & TABLET TIMELINE */}

          <div className="relative mx-auto mt-14 max-w-3xl space-y-6 xl:hidden">
            <div className="absolute bottom-0 left-[25px] top-0 w-[3px] bg-gradient-to-b from-orange-600 via-orange-400 to-amber-300" />

            {milestones.map((milestone) => {
              const Icon = milestone.icon;

              return (
                <article
                  key={milestone.year}
                  className="relative grid grid-cols-[52px_1fr] gap-4 sm:gap-6"
                >
                  <div
                    className={`relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-gradient-to-br ${milestone.color} text-white shadow-lg shadow-orange-500/20`}
                  >
                    <Icon size={22} />
                  </div>

                  <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:p-7">
                    <p className="text-3xl font-extrabold tracking-tight text-orange-600">
                      {milestone.year}
                    </p>

                    <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-orange-600">
                      {milestone.label}
                    </p>

                    <h3 className="mt-3 text-xl font-extrabold tracking-tight">
                      {milestone.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {milestone.description}
                    </p>
                  </div>
                </article>
              );
            })}

            <div className="relative grid grid-cols-[52px_1fr] gap-4 sm:gap-6">
              <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#431407] text-white">
                <Rocket size={22} />
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#321000] to-[#7c2d12] p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
                  The Future
                </p>

                <h3 className="mt-3 text-2xl font-extrabold">
                  Building a Brand That Lasts.
                </h3>

                <p className="mt-3 text-sm leading-7 text-orange-100/80">
                  Our next chapter is about building
                  EasyMaster IT Solutions into a recognized
                  and trusted technology brand.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 05 — THE CHALLENGES THAT SHAPED US                     */}
      {/* ====================================================== */}

      <section
        id="challenges"
        className={`relative scroll-mt-24 overflow-hidden bg-white ${sectionSpacing}`}
      >
        <div className={sectionContainer}>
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

          {/* CHALLENGE CARDS */}

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {challenges.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className={`group relative isolate overflow-hidden rounded-[1.8rem] bg-gradient-to-br ${item.color} p-7 text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-500/20 sm:p-8`}
                >
                  <span className="pointer-events-none absolute -right-3 -top-7 text-[140px] font-extrabold leading-none tracking-[-0.08em] text-white/10">
                    {item.number}
                  </span>

                  <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border-[32px] border-white/10" />

                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-sm transition-transform duration-500 group-hover:rotate-[-6deg]">
                    <Icon size={26} strokeWidth={1.7} />
                  </div>

                  <p className="relative mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">
                    {item.label}
                  </p>

                  <h3 className="relative mt-3 text-2xl font-extrabold leading-tight tracking-tight">
                    {item.title}
                  </h3>

                  <p className="relative mt-4 text-sm leading-7 text-white">
                    {item.description}
                  </p>

                  <div className="relative mt-8 h-[3px] w-10 rounded-full bg-white/80 transition-all duration-500 group-hover:w-20" />
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-orange-100 bg-gradient-to-r from-orange-50 to-amber-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="max-w-3xl text-base font-bold leading-7 text-slate-800">
              The journey was not defined by how many times
              we stopped, but by our willingness to start again.
            </p>

            <span className="shrink-0 text-xs font-extrabold uppercase tracking-[0.18em] text-orange-700">
              Keep Moving Forward
            </span>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 06 — OUR EVOLUTION                                     */}
      {/* ====================================================== */}

      <section
        id="our-evolution"
        className={`relative scroll-mt-24 overflow-hidden bg-[#fffaf5] ${sectionSpacing}`}
      >
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-orange-200/30 blur-[140px]" />

        <div className={sectionContainer}>
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel center>Our Evolution</SectionLabel>

            <h2 className={sectionHeading}>
              From Creative Roots
              <span className={`block ${gradientText}`}>
                To Digital Possibilities.
              </span>
            </h2>

            <p className={`mx-auto mt-6 max-w-2xl ${bodyText}`}>
              EasyMaster did not begin as an IT company.
              Our identity evolved through creativity,
              new opportunities, and an expanding interest
              in technology.
            </p>
          </div>

          {/* EVOLUTION CARDS */}

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {evolution.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group relative"
                >
                  <div className="flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-orange-100 bg-white shadow-[0_20px_60px_-40px_rgba(194,65,12,0.3)] transition-all duration-500 hover:-translate-y-2">
                    <div
                      className={`relative isolate overflow-hidden bg-gradient-to-br ${item.color} p-7 text-white`}
                    >
                      <span className="absolute -right-2 -top-6 text-[125px] font-extrabold leading-none tracking-[-0.08em] text-white/10">
                        {item.number}
                      </span>

                      <div className="relative flex items-center justify-between gap-3">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/15">
                          <Icon size={27} strokeWidth={1.6} />
                        </div>

                        <span className="rounded-full border border-white/30 bg-white/10 px-3 py-2 text-xs font-bold">
                          {item.period}
                        </span>
                      </div>

                      <p className="relative mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">
                        {item.label}
                      </p>

                      <h3 className="relative mt-3 min-h-[64px] text-2xl font-extrabold leading-tight tracking-tight">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col p-7">
                      <p className="text-sm leading-7 text-slate-600">
                        {item.description}
                      </p>

                      <div className="mt-auto pt-7">
                        <div className="flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-orange-100 bg-orange-50 px-3 py-2 text-[10px] font-bold text-orange-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {index < evolution.length - 1 && (
                    <div className="absolute -right-[25px] top-[42%] z-20 hidden h-7 w-7 items-center justify-center rounded-full border border-orange-200 bg-white text-orange-600 lg:flex">
                      <ArrowRight size={15} />
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-12 flex items-center justify-center gap-4 text-center">
            <span className="h-px w-10 bg-orange-300" />

            <p className="text-sm font-bold text-slate-600">
              Different chapters. One continuing journey.
            </p>

            <span className="h-px w-10 bg-orange-300" />
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 07 — STORY STATEMENT                                   */}
      {/* ====================================================== */}

      <section
        className={`relative isolate overflow-hidden bg-[#100400] text-white ${sectionSpacing}`}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a0700] via-[#431407] to-[#321000]" />

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-500/25 blur-[130px]" />

          <div className="absolute -bottom-40 left-[20%] h-96 w-96 rounded-full bg-amber-500/15 blur-[130px]" />

          <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
        </div>

        <div className={sectionContainer}>
          <div className="grid items-center gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
            <div>
              <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] border border-orange-300/25 bg-orange-500/10 text-orange-300">
                <Quote size={40} strokeWidth={1.4} />
              </div>

              <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
                What Our Journey Taught Us
              </p>
            </div>

            <div>
              <p className="text-3xl font-extrabold leading-[1.2] tracking-[-0.04em] sm:text-4xl lg:text-[52px]">
                We didn&apos;t start with a company.
                <span className="mt-2 block bg-gradient-to-r from-orange-300 via-amber-300 to-orange-400 bg-clip-text text-transparent">
                  We started with an opportunity.
                </span>
              </p>

              <p className="mt-7 max-w-2xl text-base leading-8 text-orange-50/75">
                What followed was a journey of creativity,
                challenges, determination, and the willingness
                to keep moving forward.
              </p>

              <div className="mt-8 h-[3px] w-24 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 08 — EASYMASTER TODAY                                  */}
      {/* ====================================================== */}

      <section
        id="easymaster-today"
        className={`relative scroll-mt-24 overflow-hidden bg-white ${sectionSpacing}`}
      >
        <div className={sectionContainer}>
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
            {/* LEFT */}

            <div>
              <SectionLabel>The Present — 2026</SectionLabel>

              <h2 className={sectionHeading}>
                EasyMaster
                <span className={`block ${gradientText}`}>
                  Today.
                </span>
              </h2>

              <p className={`mt-7 ${bodyText}`}>
                Today, EasyMaster IT Solutions represents the
                evolution of a creative journey that began
                with graphic design in 2022.
              </p>

              <p className={`mt-5 ${bodyText}`}>
                Becoming a Private Limited company in 2026
                marked a new chapter in our story, bringing
                together our creative background, experience
                in web development, and ambition to grow
                within the technology industry.
              </p>

              <p className={`mt-5 ${bodyText}`}>
                Although our identity has evolved, the
                determination that shaped our early journey
                remains an important part of who we are today.
              </p>

              <Link
                href="/company/about"
                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20"
              >
                Discover Our Foundation
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* RIGHT */}

            <div className="relative">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-orange-200/40 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-amber-100/70 p-8 shadow-[0_25px_65px_-40px_rgba(234,88,12,0.3)] sm:p-10">
                <span className="pointer-events-none absolute -bottom-7 right-0 text-[130px] font-extrabold leading-none tracking-[-0.08em] text-orange-500/[0.06]">
                  2026
                </span>

                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-600 to-amber-400 text-white shadow-lg shadow-orange-500/20">
                  <Building2 size={31} strokeWidth={1.7} />
                </div>

                <p className="relative mt-8 text-[10px] font-bold uppercase tracking-[0.22em] text-orange-600">
                  Our Current Identity
                </p>

                <h3 className="relative mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-4xl">
                  EasyMaster
                  <span className={`block ${gradientText}`}>
                    IT Solutions.
                  </span>
                </h3>

                <span className="relative mt-5 inline-flex rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold text-orange-700">
                  Private Limited Company
                </span>

                <div className="relative mt-8 space-y-4 border-t border-orange-200 pt-7">
                  {[
                    { icon: Palette, text: "Creative Roots" },
                    { icon: Code2, text: "Technology & Development" },
                    { icon: Rocket, text: "A Growing Vision" },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.text}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                          <Icon size={19} />
                        </div>

                        <p className="text-sm font-bold text-slate-700">
                          {item.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 09 — OUR STORY IN NUMBERS                              */}
      {/* ====================================================== */}

      <section
        id="story-in-numbers"
        className={`relative scroll-mt-24 overflow-hidden bg-[#faf7f3] ${sectionSpacing}`}
      >
        <div className={sectionContainer}>
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel center>Our Story in Numbers</SectionLabel>

            <h2 className={sectionHeading}>
              Small Beginnings.
              <span className={`block ${gradientText}`}>
                Meaningful Milestones.
              </span>
            </h2>

            <p className={`mx-auto mt-6 max-w-2xl ${bodyText}`}>
              Behind every milestone is a moment that helped
              shape the direction of EasyMaster.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {storyNumbers.map((item) => (
              <article
                key={item.title}
                className={`group relative isolate min-h-[260px] overflow-hidden rounded-[1.8rem] ${item.color} p-7 text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-500/20`}
              >
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border-[30px] border-white/10 transition-transform duration-700 group-hover:scale-125" />

                <div className="relative flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
                    {item.label}
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-white/80 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <p className="relative mt-9 text-5xl font-extrabold tracking-[-0.07em] xl:text-[60px]">
                  {item.value}
                </p>

                <h3 className="relative mt-4 text-lg font-extrabold tracking-tight">
                  {item.title}
                </h3>

                <p className="relative mt-3 text-sm leading-7 text-white">
                  {item.description}
                </p>

                <div className="relative mt-6 h-[3px] w-9 rounded-full bg-white/80 transition-all duration-500 group-hover:w-16" />
              </article>
            ))}
          </div>

          <p className="mt-10 text-center text-sm font-bold leading-7 text-slate-600">
            The milestones mark our journey. The story is still
            being written.
          </p>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 10 — LOOKING AHEAD                                     */}
      {/* ====================================================== */}

      <section
        id="looking-ahead"
        className={`relative scroll-mt-24 overflow-hidden bg-white ${sectionSpacing}`}
      >
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-orange-100/60 blur-[130px]" />

        <div className={sectionContainer}>
          <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            {/* LEFT — FUTURE VISUAL */}

            <div className="relative mx-auto w-full max-w-md">
              <div className="relative flex min-h-[350px] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#7c2d12] via-[#c2410c] to-[#f97316] p-8 text-white">
                <div className="pointer-events-none absolute h-64 w-64 rounded-full border border-white/15" />

                <div className="pointer-events-none absolute h-80 w-80 rounded-full border border-white/10" />

                <div className="pointer-events-none absolute h-[400px] w-[400px] rounded-full border border-white/10" />

                <div className="relative flex h-28 w-28 items-center justify-center rounded-[2rem] border border-white/30 bg-white/15 shadow-xl backdrop-blur-sm">
                  <Rocket size={60} strokeWidth={1.2} />
                </div>

                <p className="relative mt-9 text-xs font-bold uppercase tracking-[0.22em] text-orange-100">
                  The Next Chapter
                </p>

                <h3 className="relative mt-3 text-center text-3xl font-extrabold tracking-tight">
                  A Bigger Vision.
                </h3>

                <p className="relative mt-3 text-center text-sm text-orange-100">
                  Create. Evolve. Move Forward.
                </p>
              </div>
            </div>

            {/* RIGHT — CONTENT */}

            <div>
              <SectionLabel>Looking Ahead</SectionLabel>

              <h2 className={sectionHeading}>
                The Road Does Not
                <span className={`block ${gradientText}`}>
                  End Here.
                </span>
              </h2>

              <p className={`mt-7 ${bodyText}`}>
                Our ambition is to build EasyMaster IT Solutions
                into a recognized and trusted technology brand.
              </p>

              <p className={`mt-5 ${bodyText}`}>
                While our journey began with graphic design,
                our future extends beyond it. We look forward
                to expanding our capabilities, exploring new
                technologies, and creating meaningful digital
                solutions.
              </p>

              <p className={`mt-5 ${bodyText}`}>
                The experiences that brought us here will
                continue to guide us as we work toward the
                next chapter of EasyMaster.
              </p>

              <div className="mt-9 flex items-center gap-4 border-t border-orange-200 pt-7">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <ArrowUpRight size={23} />
                </div>

                <p className="text-lg font-extrabold tracking-tight">
                  From one small beginning to a bigger future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 11 — FINAL CTA                                         */}
      {/* ====================================================== */}

      <section
        className="em-story-cta relative isolate w-full overflow-hidden py-20 text-white lg:py-24"
        style={{
          backgroundImage:
            "linear-gradient(120deg, #c2410c, #ea580c, #f97316, #fb923c, #f59e0b, #c2410c)",
          backgroundSize: "500% 500%",
        }}
      >
        {/* Animated Circles */}

        <div className="em-story-circle-one pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[48px] border-white/10" />

        <div className="em-story-circle-two pointer-events-none absolute -bottom-40 left-[18%] h-96 w-96 rounded-full border-[55px] border-white/10" />

        <div className="pointer-events-none absolute inset-0 bg-[#431407]/30" />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
            {/* CTA CONTENT */}

            <div className="max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-50">
                The Journey Continues
              </p>

              <h2 className="mt-5 text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">
                Every Story Leads
                <span className="block text-orange-100">
                  To What Comes Next.
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-8 text-white">
                Discover the foundation behind our journey,
                explore the people behind our work, and learn
                more about the vision that continues to move
                EasyMaster forward.
              </p>
            </div>

            {/* CTA BUTTONS */}

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/company/team"
                className="group inline-flex min-w-[220px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-orange-700 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50 hover:shadow-xl"
              >
                Meet Our Team

                <Users
                  size={18}
                  className="transition-transform group-hover:scale-110"
                />
              </Link>

              <Link
                href="/company/about"
                className="group inline-flex min-w-[220px] items-center justify-center gap-3 rounded-full border border-white/50 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                Explore Our Foundation

                <Compass size={18} />
              </Link>
            </div>
          </div>
        </div>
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
