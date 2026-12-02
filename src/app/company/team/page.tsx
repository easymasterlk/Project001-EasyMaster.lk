"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  Code2,
  Coffee,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  ImageIcon,
  Lightbulb,
  MapPin,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  UsersRound,
  Video,
  Workflow,
} from "lucide-react";

/* ======================================================
   TYPES
====================================================== */

type Department = {
  id: string;
  name: string;
  slug: string;
  description: string;

  _count?: {
    members: number;
  };
};

type TeamMember = {
  id: string;

  name: string;
  position: string;

  type:
    | "LEADERSHIP"
    | "EXPERT";

  experienceYears: number;

  shortBio: string;

  specialization?:
    | string
    | null;

  skills: string[];

  linkedinUrl?:
    | string
    | null;

  imageUrl?:
    | string
    | null;

  imagePositionX: number;
  imagePositionY: number;
  imageZoom: number;

  department?:
    | Department
    | null;
};

type Achievement = {
  id: string;
  title: string;
  value: string;

  description?:
    | string
    | null;
};

type Testimonial = {
  id: string;

  employeeName: string;

  position?:
    | string
    | null;

  quote: string;

  imageUrl?:
    | string
    | null;

  imagePositionX: number;
  imagePositionY: number;
  imageZoom: number;
};

type GalleryItem = {
  id: string;

  title?:
    | string
    | null;

  description?:
    | string
    | null;

  mediaType:
    | "IMAGE"
    | "VIDEO";

  mediaUrl: string;

  category?:
    | string
    | null;
};

type Career = {
  id: string;
  title: string;
  department: string;
  location: string;

  employmentType: string;
  workMode: string;

  shortDescription: string;
};

/* ======================================================
   PAGE
====================================================== */

export default function TeamPage() {
  const [
    leadership,
    setLeadership,
  ] = useState<TeamMember[]>([]);

  const [experts, setExperts] =
    useState<TeamMember[]>([]);

  const [
    departments,
    setDepartments,
  ] = useState<Department[]>([]);

  const [
    achievements,
    setAchievements,
  ] = useState<Achievement[]>([]);

  const [
    testimonials,
    setTestimonials,
  ] = useState<Testimonial[]>([]);

  const [gallery, setGallery] =
    useState<GalleryItem[]>([]);

  const [careers, setCareers] =
    useState<Career[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [
    departmentFilter,
    setDepartmentFilter,
  ] = useState("ALL");

  /* ======================================================
     LOAD DATA
  ====================================================== */

  async function loadPageData() {
  try {
    setLoading(true);

    const [teamResponse, careerResponse] = await Promise.all([
      fetch("/api/team", {
        cache: "no-store",
        headers: {
          Accept: "application/json",
        },
      }),

      fetch("/api/careers", {
        cache: "no-store",
        headers: {
          Accept: "application/json",
        },
      }),
    ]);

    /* ================= TEAM API ================= */

    const teamContentType =
      teamResponse.headers.get("content-type");

    let teamData: any = null;

    if (
      teamContentType?.includes(
        "application/json"
      )
    ) {
      teamData =
        await teamResponse.json();
    } else {
      const teamText =
        await teamResponse.text();

      console.error(
        "TEAM API RETURNED NON-JSON:",
        teamText
      );
    }

    if (
      teamResponse.ok &&
      teamData?.success
    ) {
      setLeadership(
        Array.isArray(
          teamData.data?.leadership
        )
          ? teamData.data.leadership
          : []
      );

      setExperts(
        Array.isArray(
          teamData.data?.experts
        )
          ? teamData.data.experts
          : []
      );

      setDepartments(
        Array.isArray(
          teamData.data?.departments
        )
          ? teamData.data.departments
          : []
      );

      setAchievements(
        Array.isArray(
          teamData.data?.achievements
        )
          ? teamData.data.achievements
          : []
      );

      setTestimonials(
        Array.isArray(
          teamData.data?.testimonials
        )
          ? teamData.data.testimonials
          : []
      );

      setGallery(
        Array.isArray(
          teamData.data?.gallery
        )
          ? teamData.data.gallery
          : []
      );
    } else {
      setLeadership([]);
      setExperts([]);
      setDepartments([]);
      setAchievements([]);
      setTestimonials([]);
      setGallery([]);
    }

    /* ================= CAREERS API ================= */

    const careerContentType =
      careerResponse.headers.get(
        "content-type"
      );

    let careerData: any = null;

    if (
      careerContentType?.includes(
        "application/json"
      )
    ) {
      careerData =
        await careerResponse.json();
    } else {
      const careerText =
        await careerResponse.text();

      console.error(
        "CAREERS API RETURNED NON-JSON:",
        careerText
      );
    }

    if (
      careerResponse.ok &&
      careerData?.success &&
      Array.isArray(
        careerData.data
      )
    ) {
      setCareers(
        careerData.data
      );
    } else {
      setCareers([]);
    }
  } catch (error) {
    console.error(
      "TEAM PAGE LOAD ERROR:",
      error
    );

    setLeadership([]);
    setExperts([]);
    setDepartments([]);
    setAchievements([]);
    setTestimonials([]);
    setGallery([]);
    setCareers([]);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    loadPageData();
  }, []);

  /* ======================================================
     FILTER EXPERTS
  ====================================================== */

  const filteredExperts =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return experts.filter(
        (member) => {
          const matchesSearch =
            !query ||
            member.name
              .toLowerCase()
              .includes(query) ||
            member.position
              .toLowerCase()
              .includes(query) ||
            member.department?.name
              .toLowerCase()
              .includes(query) ||
            member.skills.some(
              (skill) =>
                skill
                  .toLowerCase()
                  .includes(query)
            );

          const matchesDepartment =
            departmentFilter ===
              "ALL" ||
            member.department?.id ===
              departmentFilter;

          return (
            matchesSearch &&
            matchesDepartment
          );
        }
      );
    }, [
      experts,
      search,
      departmentFilter,
    ]);

  /* ======================================================
     STATIC CONTENT
  ====================================================== */

  const philosophy = [
    {
      icon: Users,
      title:
        "Collaboration",
      text:
        "We combine ideas, perspectives and expertise to build better solutions together.",
    },

    {
      icon: Lightbulb,
      title:
        "Innovation",
      text:
        "We encourage experimentation, creative thinking and smarter ways to solve real problems.",
    },

    {
      icon: BookOpen,
      title:
        "Continuous Learning",
      text:
        "Technology evolves constantly, so learning and knowledge sharing are part of how we work.",
    },

    {
      icon: HeartHandshake,
      title:
        "Customer First",
      text:
        "We stay focused on meaningful outcomes and experiences that create real value for clients.",
    },

    {
      icon: Target,
      title:
        "Problem Solving",
      text:
        "We approach challenges with curiosity, ownership and a practical solution-focused mindset.",
    },
  ];

  const workflow = [
    "Client",
    "Business Analysis",
    "UI / UX",
    "Development",
    "Testing",
    "Deployment",
    "Support",
  ];

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-white">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-amber-100 border-t-amber-500" />

          <p className="mt-4 text-sm font-semibold text-slate-500">
            Loading our team...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      {/* ==================================================
          HERO
      ================================================== */}

      <section className="relative overflow-hidden bg-[#11120f] px-5 pb-20 pt-16 md:px-8 lg:pb-28 lg:pt-20">
        <div className="pointer-events-none absolute left-1/2 top-[-250px] h-[650px] w-[900px] -translate-x-1/2 rounded-full bg-amber-500/15 blur-[160px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
              <Sparkles size={14} />

              Our People
            </div>

            <h1 className="mt-8 text-4xl font-black leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
              Meet the People Behind
              <span className="block bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 bg-clip-text text-transparent">
                Easy Master
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-400 md:text-lg">
              A team of passionate
              leaders, developers,
              designers, analysts and
              problem-solvers working
              together to create
              meaningful digital
              experiences and reliable
              technology solutions.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={() =>
                  document
                    .getElementById(
                      "experts"
                    )
                    ?.scrollIntoView({
                      behavior:
                        "smooth",
                    })
                }
                className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1"
              >
                Meet Our Experts

                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </button>

              <Link
                href="/company/careers"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/10"
              >
                Join Our Team
              </Link>
            </div>
          </div>

          {/* Hero team preview */}

          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
            {[...leadership, ...experts]
              .slice(0, 4)
              .map((member) => (
                <div
                  key={member.id}
                  className="relative aspect-[4/5] overflow-hidden rounded-[26px] border border-white/10 bg-white/5"
                >
                  {member.imageUrl ? (
                    <AdjustedPersonImage
                      src={
                        member.imageUrl
                      }
                      alt={
                        member.name
                      }
                      x={
                        member.imagePositionX
                      }
                      y={
                        member.imagePositionY
                      }
                      zoom={
                        member.imageZoom
                      }
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <UsersRound
                        size={42}
                        className="text-white/20"
                      />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-sm font-bold text-white">
                      {member.name}
                    </p>

                    <p className="mt-1 text-[11px] text-white/60">
                      {
                        member.position
                      }
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          PHILOSOPHY
      ================================================== */}

      <section className="px-5 py-24 md:px-8">
        <SectionHeading
          eyebrow="Our Team Philosophy"
          title="How we think. How we work."
          description="Great digital solutions come from people who communicate openly, challenge ideas constructively and keep learning together."
        />

        <div className="mx-auto mt-14 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {philosophy.map(
            (item) => {
              const Icon =
                item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-2 hover:border-amber-100 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                    <Icon
                      size={21}
                    />
                  </div>

                  <h3 className="mt-5 font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>
                </div>
              );
            }
          )}
        </div>
      </section>

      {/* ==================================================
          LEADERSHIP
      ================================================== */}

      <section className="bg-slate-50 px-5 py-24 md:px-8">
        <SectionHeading
          eyebrow="Leadership Team"
          title="Guided by experience and vision."
          description="Meet the people leading EasyMaster's strategy, technology, operations and delivery."
        />

        <div className="mx-auto mt-14 grid max-w-7xl gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {leadership.length >
          0 ? (
            leadership.map(
              (member) => (
                <LeadershipCard
                  key={
                    member.id
                  }
                  member={
                    member
                  }
                />
              )
            )
          ) : (
            <EmptySection
              text="Leadership profiles will be available soon."
            />
          )}
        </div>
      </section>

      {/* ==================================================
          DEPARTMENTS
      ================================================== */}

      <section className="px-5 py-24 md:px-8">
        <SectionHeading
          eyebrow="Our Departments"
          title="One company. Different strengths."
          description="Our departments bring together specialized skills while collaborating as one integrated team."
        />

        <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {departments.map(
            (department) => (
              <div
                key={
                  department.id
                }
                className="group rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-amber-100 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                    <BuildingIcon />
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                    {department
                      ._count
                      ?.members ??
                      0}{" "}
                    members
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {
                    department.name
                  }
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {
                    department.description
                  }
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* ==================================================
          EXPERTS
      ================================================== */}

      <section
        id="experts"
        className="bg-[#11120f] px-5 py-24 md:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeadingDark
            eyebrow="Meet Our Experts"
            title="The specialists behind the work."
            description="Explore the people, skills and expertise that power our projects."
          />

          {/* Search / Filter */}

          <div className="mt-12 flex flex-col gap-3 lg:flex-row lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                value={search}
                onChange={(
                  event
                ) =>
                  setSearch(
                    event.target
                      .value
                  )
                }
                placeholder="Search name, role or skill..."
                className="w-full rounded-xl border border-white/10 bg-white/[0.06] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-amber-500/40"
              />
            </div>

            <select
              value={
                departmentFilter
              }
              onChange={(
                event
              ) =>
                setDepartmentFilter(
                  event.target
                    .value
                )
              }
              className="rounded-xl border border-white/10 bg-[#1b1c18] px-4 py-3 text-sm font-semibold text-slate-300 outline-none"
            >
              <option value="ALL">
                All Departments
              </option>

              {departments.map(
                (
                  department
                ) => (
                  <option
                    key={
                      department.id
                    }
                    value={
                      department.id
                    }
                  >
                    {
                      department.name
                    }
                  </option>
                )
              )}
            </select>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredExperts.length >
            0 ? (
              filteredExperts.map(
                (member) => (
                  <ExpertCard
                    key={
                      member.id
                    }
                    member={
                      member
                    }
                  />
                )
              )
            ) : (
              <div className="col-span-full rounded-3xl border border-white/10 bg-white/[0.04] p-10 text-center text-sm text-slate-400">
                No matching team
                members found.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==================================================
          HOW WE WORK
      ================================================== */}

      <section className="px-5 py-24 md:px-8">
        <SectionHeading
          eyebrow="How We Work Together"
          title="Connected from idea to support."
          description="Every project moves through a collaborative workflow where each team contributes at the right stage."
        />

        <div className="mx-auto mt-14 max-w-7xl">
          <div className="grid gap-3 md:grid-cols-7">
            {workflow.map(
              (
                item,
                index
              ) => (
                <div
                  key={item}
                  className="relative"
                >
                  <div className="flex min-h-[130px] flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
                    <span className="text-xs font-black text-amber-500">
                      0
                      {index + 1}
                    </span>

                    <p className="mt-3 text-sm font-bold text-slate-800">
                      {item}
                    </p>
                  </div>

                  {index <
                    workflow.length -
                      1 && (
                    <ArrowRight
                      size={18}
                      className="absolute -right-[12px] top-1/2 z-10 hidden -translate-y-1/2 text-amber-400 md:block"
                    />
                  )}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ==================================================
          CULTURE
      ================================================== */}

      <section className="bg-slate-50 px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-500">
              Team Culture
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
              A culture built for
              people to do their
              best work.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-500">
              We value open
              communication,
              continuous learning,
              teamwork, knowledge
              sharing and a healthy
              approach to professional
              growth.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Learning",
                "Teamwork",
                "Innovation",
                "Knowledge Sharing",
                "Open Communication",
                "Work-Life Balance",
              ].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-amber-500"
                    />

                    <span className="text-sm font-bold text-slate-700">
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          <GalleryFeature
            gallery={gallery}
          />
        </div>
      </section>

      {/* ==================================================
          GROWTH
      ================================================== */}

      <section className="px-5 py-24 md:px-8">
        <SectionHeading
          eyebrow="Employee Growth & Learning"
          title="Grow your skills. Grow your career."
          description="We invest in people through practical learning opportunities and continued professional development."
        />

        <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-3">
          <GrowthCard
            icon={
              GraduationCap
            }
            title="Training & Certifications"
            text="Develop new technical and professional skills through structured learning and certifications."
          />

          <GrowthCard
            icon={
              HeartHandshake
            }
            title="Mentorship"
            text="Learn from experienced colleagues through practical guidance and knowledge sharing."
          />

          <GrowthCard
            icon={Rocket}
            title="Career Growth"
            text="Take on new responsibilities, projects and challenges as your capabilities grow."
          />
        </div>
      </section>

      {/* ==================================================
          ACHIEVEMENTS
      ================================================== */}

      <section className="bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">
              Team Achievements
            </p>

            <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">
              Progress worth
              celebrating.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map(
              (
                achievement
              ) => (
                <div
                  key={
                    achievement.id
                  }
                  className="rounded-3xl border border-white/20 bg-white/10 p-6 text-center backdrop-blur"
                >
                  <Award
                    size={25}
                    className="mx-auto text-white"
                  />

                  <p className="mt-5 text-4xl font-black text-white">
                    {
                      achievement.value
                    }
                  </p>

                  <p className="mt-2 text-sm font-bold text-white">
                    {
                      achievement.title
                    }
                  </p>

                  {achievement.description && (
                    <p className="mt-2 text-xs leading-6 text-white/70">
                      {
                        achievement.description
                      }
                    </p>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ==================================================
          LIFE AT EASYMASTER
      ================================================== */}

      <section className="px-5 py-24 md:px-8">
        <SectionHeading
          eyebrow="Life at EasyMaster"
          title="Beyond projects and deadlines."
          description="A look at workshops, team activities, events, celebrations and moments behind the scenes."
        />

        {gallery.length > 0 ? (
          <div className="mx-auto mt-14 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery
              .slice(0, 9)
              .map((item) => (
                <div
                  key={item.id}
                  className="group overflow-hidden rounded-3xl bg-slate-100"
                >
                  <div className="relative aspect-[4/3]">
                    {item.mediaType ===
                    "IMAGE" ? (
                      <Image
                        src={
                          item.mediaUrl
                        }
                        alt={
                          item.title ||
                          "Life at EasyMaster"
                        }
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <video
                        src={
                          item.mediaUrl
                        }
                        controls
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  {(item.title ||
                    item.category) && (
                    <div className="p-5">
                      <p className="text-xs font-bold uppercase tracking-wide text-amber-500">
                        {item.category ||
                          "Life at EasyMaster"}
                      </p>

                      {item.title && (
                        <p className="mt-1 font-bold text-slate-800">
                          {
                            item.title
                          }
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
          </div>
        ) : (
          <EmptySection
            text="Life at EasyMaster gallery is coming soon."
          />
        )}
      </section>

      {/* ==================================================
          TESTIMONIALS
      ================================================== */}

      <section className="bg-slate-50 px-5 py-24 md:px-8">
        <SectionHeading
          eyebrow="Employee Testimonials"
          title="What our people say."
          description="Real experiences from people building their careers and contributing to EasyMaster."
        />

        <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-3">
          {testimonials.map(
            (
              testimonial
            ) => (
              <div
                key={
                  testimonial.id
                }
                className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <PersonAvatar
                    imageUrl={
                      testimonial.imageUrl
                    }
                    name={
                      testimonial.employeeName
                    }
                    x={
                      testimonial.imagePositionX
                    }
                    y={
                      testimonial.imagePositionY
                    }
                    zoom={
                      testimonial.imageZoom
                    }
                  />

                  <div>
                    <p className="font-bold text-slate-800">
                      {
                        testimonial.employeeName
                      }
                    </p>

                    <p className="text-xs text-slate-400">
                      {testimonial.position ||
                        "EasyMaster Team"}
                    </p>
                  </div>
                </div>

                <div className="mt-6 text-5xl font-black leading-none text-amber-300">
                  “
                </div>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {
                    testimonial.quote
                  }
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* ==================================================
          WE'RE HIRING
      ================================================== */}

      <section className="px-5 py-24 md:px-8">
        <div className="mx-auto overflow-hidden rounded-[36px] bg-[#11120f] p-8 md:p-12 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-400">
                We&apos;re Hiring
              </p>

              <h2 className="mt-4 text-3xl font-black text-white md:text-5xl">
                Want to build with
                us?
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
                Explore open
                positions,
                internships and
                opportunities to
                grow your career
                with EasyMaster.
              </p>

              <Link
                href="/company/careers"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1"
              >
                View Careers

                <ArrowRight
                  size={17}
                />
              </Link>
            </div>

            <div className="space-y-3">
              {careers
                .slice(0, 3)
                .map(
                  (career) => (
                    <Link
                      key={
                        career.id
                      }
                      href="/company/careers"
                      className="block rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition hover:border-amber-400/20 hover:bg-white/[0.08]"
                    >
                      <p className="font-bold text-white">
                        {
                          career.title
                        }
                      </p>

                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-400">
                        <span>
                          {
                            career.department
                          }
                        </span>

                        <span>
                          •
                        </span>

                        <span className="flex items-center gap-1">
                          <MapPin
                            size={12}
                          />

                          {
                            career.location
                          }
                        </span>
                      </div>
                    </Link>
                  )
                )}

              {careers.length ===
                0 && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 text-sm leading-7 text-slate-400">
                  No open positions
                  right now, but
                  general applications
                  are welcome through
                  our Careers page.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          FINAL CTA
      ================================================== */}

      <section className="bg-slate-50 px-5 py-24 text-center md:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <UsersRound
              size={25}
            />
          </div>

          <h2 className="mt-6 text-3xl font-black text-slate-900 md:text-5xl">
            Want to work with
            passionate
            professionals?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-500">
            Join our team or get
            in touch to discover
            how EasyMaster can
            help turn your ideas
            into meaningful digital
            solutions.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/company/careers"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-1"
            >
              Join Our Team

              <ArrowRight
                size={17}
              />
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ======================================================
   COMPONENTS
====================================================== */

function AdjustedPersonImage({
  src,
  alt,
  x = 50,
  y = 50,
  zoom = 100,
}: {
  src: string;
  alt: string;
  x?: number;
  y?: number;
  zoom?: number;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      style={{
        objectPosition: `${x}% ${y}%`,
        transform: `scale(${zoom / 100})`,
      }}
    />
  );
}

function LeadershipCard({
  member,
}: {
  member: TeamMember;
}) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
        {member.imageUrl ? (
          <AdjustedPersonImage
            src={
              member.imageUrl
            }
            alt={member.name}
            x={
              member.imagePositionX
            }
            y={
              member.imagePositionY
            }
            zoom={
              member.imageZoom
            }
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <UsersRound
              size={46}
              className="text-slate-300"
            />
          </div>
        )}
      </div>

      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-500">
          {member.department
            ?.name ||
            "Leadership"}
        </p>

        <h3 className="mt-2 text-xl font-bold text-slate-900">
          {member.name}
        </h3>

        <p className="mt-1 text-sm font-semibold text-slate-500">
          {member.position}
        </p>

        <p className="mt-4 text-sm leading-7 text-slate-500">
          {member.shortBio}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-xs font-semibold text-slate-400">
            {
              member.experienceYears
            }{" "}
            years experience
          </span>

          {member.linkedinUrl && (
            <a
              href={
                member.linkedinUrl
              }
              target="_blank"
              rel="noopener noreferrer"
              title="View LinkedIn"
              className="text-slate-400 transition hover:text-amber-600"
            >
              <ExternalLink
                size={17}
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ExpertCard({
  member,
}: {
  member: TeamMember;
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05]">
      <div className="relative aspect-[4/5] overflow-hidden bg-white/[0.03]">
        {member.imageUrl ? (
          <AdjustedPersonImage
            src={
              member.imageUrl
            }
            alt={member.name}
            x={
              member.imagePositionX
            }
            y={
              member.imagePositionY
            }
            zoom={
              member.imageZoom
            }
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <UsersRound
              size={46}
              className="text-white/15"
            />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
            {member.department
              ?.name ||
              "EasyMaster"}
          </p>

          <h3 className="mt-1 text-xl font-bold text-white">
            {member.name}
          </h3>

          <p className="mt-1 text-sm text-white/60">
            {member.position}
          </p>
        </div>
      </div>

      <div className="p-5">
        {member.specialization && (
          <p className="text-xs font-semibold text-slate-400">
            Specialization:{" "}
            <span className="text-slate-200">
              {
                member.specialization
              }
            </span>
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {member.skills
            .slice(0, 6)
            .map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300"
              >
                {skill}
              </span>
            ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-xs text-slate-400">
            {
              member.experienceYears
            }{" "}
            years experience
          </span>

          {member.linkedinUrl && (
            <a
              href={
                member.linkedinUrl
              }
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 transition hover:text-amber-400"
            >
              <ExternalLink
                size={17}
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function PersonAvatar({
  imageUrl,
  name,
  x = 50,
  y = 50,
  zoom = 100,
}: {
  imageUrl?:
    | string
    | null;
  name: string;
  x?: number;
  y?: number;
  zoom?: number;
}) {
  return (
    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-amber-50">
      {imageUrl ? (
        <AdjustedPersonImage
          src={imageUrl}
          alt={name}
          x={x}
          y={y}
          zoom={zoom}
        />
      ) : (
        <div className="flex h-full items-center justify-center">
          <UsersRound
            size={20}
            className="text-amber-500"
          />
        </div>
      )}
    </div>
  );
}

function GalleryFeature({
  gallery,
}: {
  gallery: GalleryItem[];
}) {
  const image =
    gallery.find(
      (item) =>
        item.mediaType ===
        "IMAGE"
    );

  if (!image) {
    return (
      <div className="flex min-h-[470px] items-center justify-center rounded-[32px] bg-slate-200">
        <div className="text-center text-slate-400">
          <ImageIcon
            size={38}
            className="mx-auto"
          />

          <p className="mt-3 text-sm font-semibold">
            Team culture media
            coming soon
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[470px] overflow-hidden rounded-[32px]">
      <Image
        src={image.mediaUrl}
        alt={
          image.title ||
          "EasyMaster team culture"
        }
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      <div className="absolute bottom-7 left-7 right-7">
        <p className="text-xl font-bold text-white">
          {image.title ||
            "Life at EasyMaster"}
        </p>

        {image.description && (
          <p className="mt-2 max-w-md text-sm leading-6 text-white/70">
            {
              image.description
            }
          </p>
        )}
      </div>
    </div>
  );
}

function GrowthCard({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-amber-100 hover:shadow-xl">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
        <Icon size={22} />
      </div>

      <h3 className="mt-6 text-lg font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {text}
      </p>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-500">
        {eyebrow}
      </p>

      <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
        {title}
      </h2>

      <p className="mt-5 text-base leading-8 text-slate-500">
        {description}
      </p>
    </div>
  );
}

function SectionHeadingDark({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-400">
        {eyebrow}
      </p>

      <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl">
        {title}
      </h2>

      <p className="mt-5 text-base leading-8 text-slate-400">
        {description}
      </p>
    </div>
  );
}

function EmptySection({
  text,
}: {
  text: string;
}) {
  return (
    <div className="col-span-full mx-auto mt-10 max-w-3xl rounded-2xl bg-slate-100 p-8 text-center text-sm text-slate-500">
      {text}
    </div>
  );
}

function BuildingIcon() {
  return (
    <Workflow size={22} />
  );
}




