import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Monitor,
  PenTool,
  Share2,
  Video,
} from "lucide-react";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const servicePreviews = [
  {
    title: "Web Design",
    imagePath: "/images/solutions/hero-web-design.webp",
    imageAvailable: false,
    icon: Monitor,
    previewLabel: "WEBSITE",
    previewValue: "A clearer online presence",
  },
  {
    title: "Software Design",
    imagePath: "/images/solutions/hero-software-design.webp",
    imageAvailable: false,
    icon: Code2,
    previewLabel: "SOFTWARE",
    previewValue: "Tools that move work forward",
  },
  {
    title: "Graphic Design",
    imagePath: "/images/solutions/hero-graphic-design.webp",
    imageAvailable: false,
    icon: PenTool,
    previewLabel: "CREATIVE",
    previewValue: "A visual identity with purpose",
  },
  {
    title: "Video Editing",
    imagePath: "/images/solutions/hero-video-editing.webp",
    imageAvailable: false,
    icon: Video,
    previewLabel: "VIDEO",
    previewValue: "Your story, frame by frame",
  },
  {
    title: "Social Media",
    imagePath: "/images/solutions/hero-social-media.webp",
    imageAvailable: false,
    icon: Share2,
    previewLabel: "SOCIAL",
    previewValue: "Make every post count",
  },
];

export default function SolutionsPage() {
  return (
    <main className={`${plusJakarta.className} overflow-hidden bg-[#FEFCE8] text-[#020617]`}>
      <section
        aria-labelledby="solutions-title"
        className="relative overflow-hidden bg-[#211D05] text-white"
      >
        <style>{`
          @keyframes solutionsDiagonalShowcase {
            0%, 15% {
              transform: translate(-50%, -50%) translate3d(-250px, 145px, 0) scale(.68) rotate(-8deg);
              opacity: .35;
              filter: brightness(.6) saturate(.7);
              z-index: 10;
            }
            20%, 35% {
              transform: translate(-50%, -50%) translate3d(-135px, 72px, 0) scale(.82) rotate(-4deg);
              opacity: .7;
              filter: brightness(.8) saturate(.85);
              z-index: 25;
            }
            40%, 55% {
              transform: translate(-50%, -50%) translate3d(0, 0, 0) scale(1.08) rotate(0deg);
              opacity: 1;
              filter: brightness(1.04) saturate(1.05);
              z-index: 60;
            }
            60%, 75% {
              transform: translate(-50%, -50%) translate3d(135px, -72px, 0) scale(.82) rotate(4deg);
              opacity: .7;
              filter: brightness(.8) saturate(.85);
              z-index: 25;
            }
            80%, 95% {
              transform: translate(-50%, -50%) translate3d(250px, -145px, 0) scale(.68) rotate(8deg);
              opacity: .35;
              filter: brightness(.6) saturate(.7);
              z-index: 10;
            }
            100% {
              transform: translate(-50%, -50%) translate3d(-250px, 145px, 0) scale(.68) rotate(-8deg);
              opacity: .35;
              filter: brightness(.6) saturate(.7);
              z-index: 10;
            }
          }

          @keyframes solutionsGlow {
            0%, 100% {
              opacity: .3;
              transform: translate(-50%, -50%) scale(.92);
            }
            50% {
              opacity: .65;
              transform: translate(-50%, -50%) scale(1.12);
            }
          }

          @keyframes solutionsGlowDriftOne {
            0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
            50% { transform: translate3d(70px, 45px, 0) scale(1.12); }
          }

          @keyframes solutionsGlowDriftTwo {
            0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
            50% { transform: translate3d(-65px, 35px, 0) scale(1.1); }
          }

          .solutions-card {
            animation: solutionsDiagonalShowcase 20s cubic-bezier(.65, 0, .35, 1) infinite;
            transform-origin: center center;
            will-change: transform, opacity, filter;
          }

          .solutions-halo {
            animation: solutionsGlow 8s ease-in-out infinite;
          }

          .solutions-glow-one {
            animation: solutionsGlowDriftOne 13s ease-in-out infinite;
          }

          .solutions-glow-two {
            animation: solutionsGlowDriftTwo 15s ease-in-out infinite;
          }

          @media (max-width: 640px) {
            @keyframes solutionsDiagonalShowcase {
              0%, 15% {
                transform: translate(-50%, -50%) translate3d(-120px, 85px, 0) scale(.62) rotate(-7deg);
                opacity: .28;
                z-index: 10;
              }
              20%, 35% {
                transform: translate(-50%, -50%) translate3d(-65px, 42px, 0) scale(.78) rotate(-4deg);
                opacity: .68;
                z-index: 25;
              }
              40%, 55% {
                transform: translate(-50%, -50%) translate3d(0, 0, 0) scale(1) rotate(0deg);
                opacity: 1;
                z-index: 60;
              }
              60%, 75% {
                transform: translate(-50%, -50%) translate3d(65px, -42px, 0) scale(.78) rotate(4deg);
                opacity: .68;
                z-index: 25;
              }
              80%, 95% {
                transform: translate(-50%, -50%) translate3d(120px, -85px, 0) scale(.62) rotate(7deg);
                opacity: .28;
                z-index: 10;
              }
              100% {
                transform: translate(-50%, -50%) translate3d(-120px, 85px, 0) scale(.62) rotate(-7deg);
                opacity: .28;
                z-index: 10;
              }
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .solutions-card,
            .solutions-halo,
            .solutions-glow-one,
            .solutions-glow-two {
              animation: none;
              will-change: auto;
            }

            .solutions-card:nth-child(1) {
              transform: translate(-50%, -50%) translate3d(-220px, 70px, 0) rotate(-8deg) scale(.72);
              opacity: .55;
              z-index: 10;
            }
            .solutions-card:nth-child(2) {
              transform: translate(-50%, -50%) translate3d(-110px, 35px, 0) rotate(-4deg) scale(.84);
              opacity: .75;
              z-index: 25;
            }
            .solutions-card:nth-child(3) {
              transform: translate(-50%, -50%);
              opacity: 1;
              z-index: 60;
            }
            .solutions-card:nth-child(4) {
              transform: translate(-50%, -50%) translate3d(110px, -35px, 0) rotate(4deg) scale(.84);
              opacity: .75;
              z-index: 25;
            }
            .solutions-card:nth-child(5) {
              transform: translate(-50%, -50%) translate3d(220px, -70px, 0) rotate(8deg) scale(.72);
              opacity: .55;
              z-index: 10;
            }
          }

          @media (max-width: 640px) and (prefers-reduced-motion: reduce) {
            .solutions-card:nth-child(1) {
              transform: translate(-50%, -50%) translate3d(-108px, 38px, 0) rotate(-7deg) scale(.72);
              z-index: 10;
            }
            .solutions-card:nth-child(2) {
              transform: translate(-50%, -50%) translate3d(-54px, 19px, 0) rotate(-4deg) scale(.84);
              z-index: 25;
            }
            .solutions-card:nth-child(4) {
              transform: translate(-50%, -50%) translate3d(54px, -19px, 0) rotate(4deg) scale(.84);
              z-index: 25;
            }
            .solutions-card:nth-child(5) {
              transform: translate(-50%, -50%) translate3d(108px, -38px, 0) rotate(7deg) scale(.72);
              z-index: 10;
            }
          }
        `}</style>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#211D05_0%,#211D05_50%,#494009_100%)] opacity-70" />
          <div className="solutions-glow-one absolute -left-40 -top-40 h-[540px] w-[540px] rounded-full bg-[#494009]/75 blur-[145px]" />
          <div className="solutions-glow-two absolute -right-44 -top-24 h-[700px] w-[700px] rounded-full bg-[#494009]/65 blur-[175px]" />
          <div className="absolute right-[5%] top-[20%] h-[470px] w-[700px] rounded-full bg-[#A17B00]/15 blur-[165px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
          <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1500px] items-center gap-10 px-6 py-14 sm:px-10 sm:py-16 lg:min-h-[620px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-6 lg:px-12 lg:py-14 xl:px-16 xl:py-16">
          <div className="relative z-30 mx-auto max-w-2xl text-center lg:mx-0 lg:pl-8 lg:text-left xl:pl-12 2xl:pl-16">
            <p className="mb-6 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#FDE047] lg:justify-start">
              <span aria-hidden="true" className="h-px w-9 bg-[#FACC15]" />
              EasyMaster Solutions
            </p>

            <h1
              id="solutions-title"
              className="text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[56px] xl:text-[64px]"
            >
              Digital solutions that move
              <span className="block bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#E5B900] bg-clip-text text-transparent">
                business forward.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base lg:mx-0 lg:text-[17px]">
              EasyMaster IT Solutions brings together technology, creativity,
              and strategy to build powerful digital experiences that help
              businesses grow, connect, and succeed.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="#solutions-preview"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FACC15] to-[#FDE047] px-6 py-3.5 text-sm font-bold text-[#020617] shadow-[0_15px_40px_rgba(229,185,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(229,185,0,0.35)] sm:w-auto"
              >
                Explore Solutions
                <ArrowRight
                  aria-hidden="true"
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FDE047]/30 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#FDE047]/60 hover:bg-[#494009]/50 sm:w-auto"
              >
                Discuss Your Project
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          <div
            id="solutions-preview"
            role="img"
            aria-label="Service previews for web design, software design, graphic design, video editing, and social media"
            className="relative mx-auto h-[420px] w-full max-w-[780px] scroll-mt-24 sm:h-[500px] lg:h-[540px]"
          >
            <div
              aria-hidden="true"
              className="solutions-halo pointer-events-none absolute left-1/2 top-1/2 h-[430px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#494009]/70 blur-[120px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-px w-[85%] -translate-x-1/2 -translate-y-1/2 -rotate-[28deg] bg-gradient-to-r from-transparent via-[#FDE047]/30 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[18%] left-[14%] h-2 w-2 rounded-full bg-[#FACC15]/75 shadow-[0_0_18px_rgba(250,204,21,0.7)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[14%] top-[18%] h-2 w-2 rounded-full bg-[#FEF08A]/75 shadow-[0_0_18px_rgba(254,240,138,0.6)]"
            />

            {servicePreviews.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="solutions-card group absolute left-1/2 top-1/2 h-[275px] w-[190px] overflow-hidden rounded-[30px] border border-[#FDE047]/20 bg-[#211D05] shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:h-[330px] sm:w-[225px] lg:h-[360px] lg:w-[245px]"
                  style={{ animationDelay: `${index * -4}s` }}
                >
                  {service.imageAvailable ? (
                    <Image
                      src={service.imagePath}
                      alt={`${service.title} service preview`}
                      fill
                      priority
                      sizes="245px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-[linear-gradient(155deg,#494009_0%,#211D05_58%,#A17B00_150%)] p-4 sm:p-5"
                    >
                      <div className="absolute -right-14 -top-12 h-36 w-36 rounded-full border-[18px] border-[#FDE047]/10" />
                      <div className="relative rounded-2xl border border-[#FDE047]/25 bg-[#FEFCE8] p-3 text-[#020617] shadow-[0_15px_35px_rgba(0,0,0,0.25)] sm:p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#A17B00]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E5B900]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />
                          </div>
                          <span className="text-[8px] font-extrabold tracking-[0.12em] text-[#A17B00]">
                            {service.previewLabel}
                          </span>
                        </div>

                        <div className="mt-4 flex h-24 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#FEF08A] via-[#FDE047] to-[#FACC15] sm:h-32">
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A17B00]/20 bg-[#FEFCE8]/90 text-[#020617] shadow-lg sm:h-16 sm:w-16">
                            <Icon size={28} strokeWidth={1.7} />
                          </div>
                        </div>

                        <p className="mt-3 text-[10px] font-extrabold leading-snug sm:text-xs">
                          {service.previewValue}
                        </p>
                        <div className="mt-3 flex gap-1.5">
                          <span className="h-1.5 w-1/2 rounded-full bg-[#D99A00]" />
                          <span className="h-1.5 w-1/4 rounded-full bg-[#FACC15]" />
                          <span className="h-1.5 flex-1 rounded-full bg-[#FEF08A]" />
                        </div>
                      </div>

                      <div className="relative flex items-center justify-between gap-2 text-white">
                        <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#FEF08A] sm:text-xs">
                          {service.title}
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#FDE047]/30 bg-[#494009]/70 text-[#FDE047]">
                          <Icon size={14} />
                        </span>
                      </div>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211D05]/80 via-transparent to-white/[0.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[30px] ring-1 ring-inset ring-white/10"
                  />
                </div>
              );
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[4%] left-1/2 h-[55px] w-[70%] -translate-x-1/2 rounded-full bg-black/45 blur-[40px]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
