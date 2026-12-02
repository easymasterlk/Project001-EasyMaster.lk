"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import Image from "next/image";

import {
  Award,
  BriefcaseBusiness,
  Building2,
  Camera,
  ChevronRight,
  Eye,
  EyeOff,
  ImageIcon,
  ExternalLink,
  Loader2,
  Medal,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  Upload,
  UserRound,
  UsersRound,
  Video,
  X,
} from "lucide-react";

/* ======================================================
   TYPES
====================================================== */

type TeamTab =
  | "OVERVIEW"
  | "LEADERSHIP"
  | "DEPARTMENTS"
  | "MEMBERS"
  | "ACHIEVEMENTS"
  | "TESTIMONIALS"
  | "GALLERY";

type Department = {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName?: string | null;
  isPublished: boolean;
  sortOrder: number;

  _count?: {
    members: number;
  };

  createdAt: string;
  updatedAt: string;
};

type TeamMember = {
  id: string;
  name: string;
  position: string;

  type: "LEADERSHIP" | "EXPERT";

  departmentId?: string | null;
  department?: Department | null;

  experienceYears: number;

  shortBio: string;
  specialization?: string | null;

  skills: string[];

  linkedinUrl?: string | null;

  imageUrl?: string | null;
  imagePublicId?: string | null;

  imagePositionX: number;
  imagePositionY: number;
  imageZoom: number;

  isPublished: boolean;
  sortOrder: number;

  createdAt: string;
  updatedAt: string;
};

type Achievement = {
  id: string;
  title: string;
  value: string;
  description?: string | null;
  iconName?: string | null;
  isPublished: boolean;
  sortOrder: number;
};

type Testimonial = {
  id: string;

  employeeName: string;
  position?: string | null;
  quote: string;

  imageUrl?: string | null;
  imagePublicId?: string | null;

  imagePositionX: number;
  imagePositionY: number;
  imageZoom: number;

  isPublished: boolean;
  sortOrder: number;
};

type GalleryItem = {
  id: string;

  title?: string | null;
  description?: string | null;

  mediaType: "IMAGE" | "VIDEO";

  mediaUrl: string;
  mediaPublicId: string;

  category?: string | null;

  isPublished: boolean;
  sortOrder: number;
};

/* ======================================================
   FORM TYPES
====================================================== */

type DepartmentForm = {
  name: string;
  description: string;
  iconName: string;
  sortOrder: string;
  isPublished: boolean;
};

type MemberForm = {
  name: string;
  position: string;

  type: "LEADERSHIP" | "EXPERT";

  departmentId: string;

  experienceYears: string;

  shortBio: string;
  specialization: string;

  skills: string;

  linkedinUrl: string;

  imageUrl: string;
  imagePublicId: string;

  imagePositionX: number;
  imagePositionY: number;
  imageZoom: number;

  sortOrder: string;
  isPublished: boolean;
};

type AchievementForm = {
  title: string;
  value: string;
  description: string;
  iconName: string;
  sortOrder: string;
  isPublished: boolean;
};

type TestimonialForm = {
  employeeName: string;
  position: string;
  quote: string;

  imageUrl: string;
  imagePublicId: string;

  imagePositionX: number;
  imagePositionY: number;
  imageZoom: number;

  sortOrder: string;
  isPublished: boolean;
};

type GalleryForm = {
  title: string;
  description: string;

  mediaType: "IMAGE" | "VIDEO";

  mediaUrl: string;
  mediaPublicId: string;

  category: string;

  sortOrder: string;
  isPublished: boolean;
};

/* ======================================================
   EMPTY FORMS
====================================================== */

const emptyDepartmentForm: DepartmentForm = {
  name: "",
  description: "",
  iconName: "",
  sortOrder: "0",
  isPublished: true,
};

const emptyMemberForm: MemberForm = {
  name: "",
  position: "",

  type: "EXPERT",

  departmentId: "",

  experienceYears: "0",

  shortBio: "",
  specialization: "",

  skills: "",

  linkedinUrl: "",

  imageUrl: "",
  imagePublicId: "",

  imagePositionX: 50,
  imagePositionY: 50,
  imageZoom: 100,

  sortOrder: "0",
  isPublished: true,
};

const emptyAchievementForm: AchievementForm = {
  title: "",
  value: "",
  description: "",
  iconName: "",
  sortOrder: "0",
  isPublished: true,
};

const emptyTestimonialForm: TestimonialForm = {
  employeeName: "",
  position: "",
  quote: "",

  imageUrl: "",
  imagePublicId: "",

  imagePositionX: 50,
  imagePositionY: 50,
  imageZoom: 100,

  sortOrder: "0",
  isPublished: true,
};

const emptyGalleryForm: GalleryForm = {
  title: "",
  description: "",

  mediaType: "IMAGE",

  mediaUrl: "",
  mediaPublicId: "",

  category: "",

  sortOrder: "0",
  isPublished: true,
};

/* ======================================================
   PAGE
====================================================== */

export default function AdminTeamPage() {
  const [activeTab, setActiveTab] =
    useState<TeamTab>("OVERVIEW");

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [
    departments,
    setDepartments,
  ] = useState<Department[]>([]);

  const [members, setMembers] =
    useState<TeamMember[]>([]);

  const [
    achievements,
    setAchievements,
  ] = useState<Achievement[]>([]);

  const [
    testimonials,
    setTestimonials,
  ] = useState<Testimonial[]>([]);

  const [
    gallery,
    setGallery,
  ] = useState<GalleryItem[]>([]);

  /* ======================================================
     MODALS
  ====================================================== */

  const [
    showDepartmentModal,
    setShowDepartmentModal,
  ] = useState(false);

  const [
    editingDepartment,
    setEditingDepartment,
  ] = useState<Department | null>(null);

  const [
    departmentForm,
    setDepartmentForm,
  ] = useState<DepartmentForm>(
    emptyDepartmentForm
  );

  const [
    showMemberModal,
    setShowMemberModal,
  ] = useState(false);

  const [
    editingMember,
    setEditingMember,
  ] = useState<TeamMember | null>(null);

  const [memberForm, setMemberForm] =
    useState<MemberForm>(
      emptyMemberForm
    );

  const [
    showAchievementModal,
    setShowAchievementModal,
  ] = useState(false);

  const [
    editingAchievement,
    setEditingAchievement,
  ] = useState<Achievement | null>(null);

  const [
    achievementForm,
    setAchievementForm,
  ] = useState<AchievementForm>(
    emptyAchievementForm
  );

  const [
    showTestimonialModal,
    setShowTestimonialModal,
  ] = useState(false);

  const [
    editingTestimonial,
    setEditingTestimonial,
  ] = useState<Testimonial | null>(null);

  const [
    testimonialForm,
    setTestimonialForm,
  ] = useState<TestimonialForm>(
    emptyTestimonialForm
  );

  const [
    showGalleryModal,
    setShowGalleryModal,
  ] = useState(false);

  const [
    editingGallery,
    setEditingGallery,
  ] = useState<GalleryItem | null>(null);

  const [
    galleryForm,
    setGalleryForm,
  ] = useState<GalleryForm>(
    emptyGalleryForm
  );

  const [saving, setSaving] =
    useState(false);

  const [
    uploading,
    setUploading,
  ] = useState(false);

  /* ======================================================
     LOAD ALL DATA
  ====================================================== */

  async function loadAllData() {
    try {
      setLoading(true);

      const [
        departmentResponse,
        memberResponse,
        achievementResponse,
        testimonialResponse,
        galleryResponse,
      ] = await Promise.all([
        fetch(
          "/api/admin/team/departments",
          {
            cache: "no-store",
          }
        ),

        fetch(
          "/api/admin/team/members",
          {
            cache: "no-store",
          }
        ),

        fetch(
          "/api/admin/team/achievements",
          {
            cache: "no-store",
          }
        ),

        fetch(
          "/api/admin/team/testimonials",
          {
            cache: "no-store",
          }
        ),

        fetch(
          "/api/admin/team/gallery",
          {
            cache: "no-store",
          }
        ),
      ]);

      const [
        departmentData,
        memberData,
        achievementData,
        testimonialData,
        galleryData,
      ] = await Promise.all([
        departmentResponse.json(),
        memberResponse.json(),
        achievementResponse.json(),
        testimonialResponse.json(),
        galleryResponse.json(),
      ]);

      if (
        departmentData.success &&
        Array.isArray(
          departmentData.data
        )
      ) {
        setDepartments(
          departmentData.data
        );
      }

      if (
        memberData.success &&
        Array.isArray(
          memberData.data
        )
      ) {
        setMembers(
          memberData.data
        );
      }

      if (
        achievementData.success &&
        Array.isArray(
          achievementData.data
        )
      ) {
        setAchievements(
          achievementData.data
        );
      }

      if (
        testimonialData.success &&
        Array.isArray(
          testimonialData.data
        )
      ) {
        setTestimonials(
          testimonialData.data
        );
      }

      if (
        galleryData.success &&
        Array.isArray(
          galleryData.data
        )
      ) {
        setGallery(
          galleryData.data
        );
      }
    } catch (error) {
      console.error(
        "LOAD TEAM DATA ERROR:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAllData();
  }, []);

  /* ======================================================
     CLOUDINARY UPLOAD
  ====================================================== */

  async function uploadMedia(
    file: File,
    folder: string
  ) {
    try {
      setUploading(true);

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      formData.append(
        "folder",
        folder
      );

      const response =
        await fetch(
          "/api/admin/upload",
          {
            method: "POST",
            body: formData,
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Upload failed."
        );

        return null;
      }

      return data.data;
    } catch (error) {
      console.error(error);

      alert(
        "Unable to upload media."
      );

      return null;
    } finally {
      setUploading(false);
    }
  }

  /* ======================================================
     DEPARTMENT CRUD
  ====================================================== */

  function openAddDepartment() {
    setEditingDepartment(null);

    setDepartmentForm(
      emptyDepartmentForm
    );

    setShowDepartmentModal(true);
  }

  function openEditDepartment(
    department: Department
  ) {
    setEditingDepartment(
      department
    );

    setDepartmentForm({
      name:
        department.name,

      description:
        department.description,

      iconName:
        department.iconName ||
        "",

      sortOrder:
        String(
          department.sortOrder
        ),

      isPublished:
        department.isPublished,
    });

    setShowDepartmentModal(true);
  }

  async function saveDepartment(
    event: React.FormEvent
  ) {
    event.preventDefault();

    try {
      setSaving(true);

      const url =
        editingDepartment
          ? `/api/admin/team/departments/${editingDepartment.id}`
          : "/api/admin/team/departments";

      const response =
        await fetch(url, {
          method:
            editingDepartment
              ? "PUT"
              : "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body:
            JSON.stringify(
              departmentForm
            ),
        });

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to save department."
        );

        return;
      }

      setShowDepartmentModal(
        false
      );

      setEditingDepartment(
        null
      );

      await loadAllData();
    } catch (error) {
      console.error(error);

      alert(
        "Unable to save department."
      );
    } finally {
      setSaving(false);
    }
  }

  async function toggleDepartmentVisibility(
    department: Department
  ) {
    await fetch(
      `/api/admin/team/departments/${department.id}`,
      {
        method: "PATCH",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          isPublished:
            !department.isPublished,
        }),
      }
    );

    await loadAllData();
  }

  async function deleteDepartment(
    department: Department
  ) {
    const confirmed =
      window.confirm(
        `Delete "${department.name}" department?`
      );

    if (!confirmed) return;

    const response =
      await fetch(
        `/api/admin/team/departments/${department.id}`,
        {
          method: "DELETE",
        }
      );

    const data =
      await response.json();

    if (!response.ok) {
      alert(
        data.message ||
          "Unable to delete department."
      );

      return;
    }

    await loadAllData();
  }

  /* ======================================================
     MEMBER CRUD
  ====================================================== */

  function openAddMember(
    type:
      | "LEADERSHIP"
      | "EXPERT" = "EXPERT"
  ) {
    setEditingMember(null);

    setMemberForm({
      ...emptyMemberForm,
      type,
    });

    setShowMemberModal(true);
  }

  function openEditMember(member: TeamMember) {
  setEditingMember(member);

  setMemberForm({
    name: member.name,

    position: member.position,

    type: member.type,

    departmentId: member.departmentId || "",

    experienceYears: String(member.experienceYears),

    shortBio: member.shortBio,

    specialization: member.specialization || "",

    skills: member.skills.join(", "),

    linkedinUrl: member.linkedinUrl || "",

    imageUrl: member.imageUrl || "",

    imagePublicId: member.imagePublicId || "",

    imagePositionX: member.imagePositionX ?? 50,

    imagePositionY: member.imagePositionY ?? 50,

    imageZoom: member.imageZoom ?? 100,

    sortOrder: String(member.sortOrder),

    isPublished: member.isPublished,
  });

  setShowMemberModal(true);
}

  async function handleMemberImage(file: File) {
  const result = await uploadMedia(
    file,
    "easymaster/team-members"
  );

  if (!result) return;

  setMemberForm((previous) => ({
    ...previous,

    imageUrl: result.url,

    imagePublicId: result.publicId,

    imagePositionX: 50,
    imagePositionY: 50,
    imageZoom: 100,
  }));
}

  async function saveMember(
    event: React.FormEvent
  ) {
    event.preventDefault();

    try {
      setSaving(true);

      const payload = {
        ...memberForm,

        skills:
          memberForm.skills
            .split(",")
            .map(
              (skill) =>
                skill.trim()
            )
            .filter(Boolean),
      };

      const url =
        editingMember
          ? `/api/admin/team/members/${editingMember.id}`
          : "/api/admin/team/members";

      const response =
        await fetch(url, {
          method:
            editingMember
              ? "PUT"
              : "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body:
            JSON.stringify(
              payload
            ),
        });

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to save team member."
        );

        return;
      }

      setShowMemberModal(false);
      setEditingMember(null);

      await loadAllData();
    } catch (error) {
      console.error(error);

      alert(
        "Unable to save team member."
      );
    } finally {
      setSaving(false);
    }
  }

  async function toggleMemberVisibility(
    member: TeamMember
  ) {
    await fetch(
      `/api/admin/team/members/${member.id}`,
      {
        method: "PATCH",

        headers: {
          "Content-Type":
            "application/json",
        },

        body:
          JSON.stringify({
            isPublished:
              !member.isPublished,
          }),
      }
    );

    await loadAllData();
  }

  async function deleteMember(
    member: TeamMember
  ) {
    const confirmed =
      window.confirm(
        `Delete "${member.name}" from the team?`
      );

    if (!confirmed) return;

    await fetch(
      `/api/admin/team/members/${member.id}`,
      {
        method: "DELETE",
      }
    );

    await loadAllData();
  }

  /* ======================================================
     ACHIEVEMENT CRUD
  ====================================================== */

  function openAddAchievement() {
    setEditingAchievement(null);

    setAchievementForm(
      emptyAchievementForm
    );

    setShowAchievementModal(true);
  }

  function openEditAchievement(
    achievement: Achievement
  ) {
    setEditingAchievement(
      achievement
    );

    setAchievementForm({
      title:
        achievement.title,

      value:
        achievement.value,

      description:
        achievement.description ||
        "",

      iconName:
        achievement.iconName ||
        "",

      sortOrder:
        String(
          achievement.sortOrder
        ),

      isPublished:
        achievement.isPublished,
    });

    setShowAchievementModal(true);
  }

  async function saveAchievement(
    event: React.FormEvent
  ) {
    event.preventDefault();

    try {
      setSaving(true);

      const url =
        editingAchievement
          ? `/api/admin/team/achievements/${editingAchievement.id}`
          : "/api/admin/team/achievements";

      const response =
        await fetch(url, {
          method:
            editingAchievement
              ? "PUT"
              : "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body:
            JSON.stringify(
              achievementForm
            ),
        });

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to save achievement."
        );

        return;
      }

      setShowAchievementModal(
        false
      );

      setEditingAchievement(
        null
      );

      await loadAllData();
    } finally {
      setSaving(false);
    }
  }

  async function deleteAchievement(
    achievement: Achievement
  ) {
    const confirmed =
      window.confirm(
        `Delete "${achievement.title}"?`
      );

    if (!confirmed) return;

    await fetch(
      `/api/admin/team/achievements/${achievement.id}`,
      {
        method: "DELETE",
      }
    );

    await loadAllData();
  }

  /* ======================================================
     TESTIMONIAL CRUD
  ====================================================== */

  function openAddTestimonial() {
    setEditingTestimonial(null);

    setTestimonialForm(
      emptyTestimonialForm
    );

    setShowTestimonialModal(true);
  }

  function openEditTestimonial(testimonial: Testimonial) {
  setEditingTestimonial(testimonial);

  setTestimonialForm({
    employeeName: testimonial.employeeName,

    position: testimonial.position || "",

    quote: testimonial.quote,

    imageUrl: testimonial.imageUrl || "",

    imagePublicId: testimonial.imagePublicId || "",

    imagePositionX: testimonial.imagePositionX ?? 50,

    imagePositionY: testimonial.imagePositionY ?? 50,

    imageZoom: testimonial.imageZoom ?? 100,

    sortOrder: String(testimonial.sortOrder),

    isPublished: testimonial.isPublished,
  });

  setShowTestimonialModal(true);
}

  async function handleTestimonialImage(file: File) {
  const result = await uploadMedia(
    file,
    "easymaster/team-testimonials"
  );

  if (!result) return;

  setTestimonialForm((previous) => ({
    ...previous,

    imageUrl: result.url,

    imagePublicId: result.publicId,

    imagePositionX: 50,
    imagePositionY: 50,
    imageZoom: 100,
  }));
}

  async function saveTestimonial(
    event: React.FormEvent
  ) {
    event.preventDefault();

    try {
      setSaving(true);

      const url =
        editingTestimonial
          ? `/api/admin/team/testimonials/${editingTestimonial.id}`
          : "/api/admin/team/testimonials";

      const response =
        await fetch(url, {
          method:
            editingTestimonial
              ? "PUT"
              : "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body:
            JSON.stringify(
              testimonialForm
            ),
        });

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to save testimonial."
        );

        return;
      }

      setShowTestimonialModal(
        false
      );

      setEditingTestimonial(
        null
      );

      await loadAllData();
    } finally {
      setSaving(false);
    }
  }

  async function deleteTestimonial(
    testimonial: Testimonial
  ) {
    const confirmed =
      window.confirm(
        `Delete testimonial from "${testimonial.employeeName}"?`
      );

    if (!confirmed) return;

    await fetch(
      `/api/admin/team/testimonials/${testimonial.id}`,
      {
        method: "DELETE",
      }
    );

    await loadAllData();
  }

  /* ======================================================
     GALLERY CRUD
  ====================================================== */

  function openAddGallery() {
    setEditingGallery(null);

    setGalleryForm(
      emptyGalleryForm
    );

    setShowGalleryModal(true);
  }

  function openEditGallery(
    item: GalleryItem
  ) {
    setEditingGallery(item);

    setGalleryForm({
      title:
        item.title || "",

      description:
        item.description || "",

      mediaType:
        item.mediaType,

      mediaUrl:
        item.mediaUrl,

      mediaPublicId:
        item.mediaPublicId,

      category:
        item.category || "",

      sortOrder:
        String(
          item.sortOrder
        ),

      isPublished:
        item.isPublished,
    });

    setShowGalleryModal(true);
  }

  async function handleGalleryMedia(
    file: File
  ) {
    const result =
      await uploadMedia(
        file,
        "easymaster/team-gallery"
      );

    if (!result) return;

    setGalleryForm(
      (previous) => ({
        ...previous,

        mediaUrl:
          result.url,

        mediaPublicId:
          result.publicId,

        mediaType:
          result.resourceType ===
          "video"
            ? "VIDEO"
            : "IMAGE",
      })
    );
  }

  async function saveGallery(
    event: React.FormEvent
  ) {
    event.preventDefault();

    try {
      setSaving(true);

      const url =
        editingGallery
          ? `/api/admin/team/gallery/${editingGallery.id}`
          : "/api/admin/team/gallery";

      const response =
        await fetch(url, {
          method:
            editingGallery
              ? "PUT"
              : "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body:
            JSON.stringify(
              galleryForm
            ),
        });

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to save gallery item."
        );

        return;
      }

      setShowGalleryModal(
        false
      );

      setEditingGallery(null);

      await loadAllData();
    } finally {
      setSaving(false);
    }
  }

  async function deleteGalleryItem(
    item: GalleryItem
  ) {
    const confirmed =
      window.confirm(
        "Delete this media item?"
      );

    if (!confirmed) return;

    await fetch(
      `/api/admin/team/gallery/${item.id}`,
      {
        method: "DELETE",
      }
    );

    await loadAllData();
  }

  /* ======================================================
     COUNTS
  ====================================================== */

  const leadership =
    members.filter(
      (member) =>
        member.type ===
        "LEADERSHIP"
    );

  const experts =
    members.filter(
      (member) =>
        member.type === "EXPERT"
    );

  const publishedMembers =
    members.filter(
      (member) =>
        member.isPublished
    ).length;

  /* ======================================================
     SEARCH
  ====================================================== */

  const filteredMembers =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      if (!query) {
        return members;
      }

      return members.filter(
        (member) => {
          return (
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
            )
          );
        }
      );
    }, [members, search]);

  /* ======================================================
     TABS
  ====================================================== */

  const tabs: {
    id: TeamTab;
    label: string;
    icon: React.ElementType;
  }[] = [
    {
      id: "OVERVIEW",
      label: "Overview",
      icon: Sparkles,
    },
    {
      id: "LEADERSHIP",
      label: "Leadership",
      icon: BriefcaseBusiness,
    },
    {
      id: "DEPARTMENTS",
      label: "Departments",
      icon: Building2,
    },
    {
      id: "MEMBERS",
      label: "Team Members",
      icon: UsersRound,
    },
    {
      id: "ACHIEVEMENTS",
      label: "Achievements",
      icon: Award,
    },
    {
      id: "TESTIMONIALS",
      label: "Testimonials",
      icon: Star,
    },
    {
      id: "GALLERY",
      label: "Life at EasyMaster",
      icon: ImageIcon,
    },
  ];

  /* ======================================================
     LOADING
  ====================================================== */

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3 text-sm font-semibold text-slate-500">
          <Loader2
            size={20}
            className="animate-spin text-amber-500"
          />

          Loading team management...
        </div>
      </div>
    );
  }

  /* ======================================================
     PAGE UI
  ====================================================== */

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-8">
      {/* ==================================================
          HEADER
      ================================================== */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-amber-500">
            Website Management
          </p>

          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Our Team
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Manage EasyMaster leadership,
            departments, experts,
            achievements, employee
            testimonials and team media.
          </p>
        </div>

        <button
          onClick={() =>
            openAddMember(
              "EXPERT"
            )
          }
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <Plus size={18} />

          Add Team Member
        </button>
      </div>

      {/* ==================================================
          STATS
      ================================================== */}

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Team Members"
          value={members.length}
          icon={UsersRound}
        />

        <StatCard
          title="Leadership"
          value={
            leadership.length
          }
          icon={BriefcaseBusiness}
        />

        <StatCard
          title="Departments"
          value={
            departments.length
          }
          icon={Building2}
        />

        <StatCard
          title="Published"
          value={
            publishedMembers
          }
          icon={Eye}
        />

        <StatCard
          title="Gallery Items"
          value={gallery.length}
          icon={Camera}
        />
      </div>

      {/* ==================================================
          TABS
      ================================================== */}

      <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-100 bg-white p-2 shadow-sm">
        <div className="flex min-w-max gap-1">
          {tabs.map(
            (tab) => {
              const Icon =
                tab.icon;

              const active =
                activeTab ===
                tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() =>
                    setActiveTab(
                      tab.id
                    )
                  }
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                    active
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md"
                      : "text-slate-500 hover:bg-amber-50 hover:text-amber-600"
                  }`}
                >
                  <Icon
                    size={17}
                  />

                  {tab.label}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* ==================================================
          OVERVIEW
      ================================================== */}

      {activeTab ===
        "OVERVIEW" && (
        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          <OverviewPanel
            title="Leadership Team"
            description="Senior leaders representing EasyMaster's direction and management."
            buttonLabel="Manage Leadership"
            onClick={() =>
              setActiveTab(
                "LEADERSHIP"
              )
            }
          >
            {leadership.length ===
            0 ? (
              <EmptySmall
                text="No leadership members added yet."
              />
            ) : (
              <div className="space-y-3">
                {leadership
                  .slice(0, 4)
                  .map(
                    (member) => (
                      <MiniMember
                        key={
                          member.id
                        }
                        member={
                          member
                        }
                      />
                    )
                  )}
              </div>
            )}
          </OverviewPanel>

          <OverviewPanel
            title="Departments"
            description="The main teams that make up EasyMaster."
            buttonLabel="Manage Departments"
            onClick={() =>
              setActiveTab(
                "DEPARTMENTS"
              )
            }
          >
            {departments.length ===
            0 ? (
              <EmptySmall
                text="No departments added yet."
              />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {departments
                  .slice(0, 6)
                  .map(
                    (
                      department
                    ) => (
                      <div
                        key={
                          department.id
                        }
                        className="rounded-xl bg-slate-50 p-4"
                      >
                        <p className="font-bold text-slate-800">
                          {
                            department.name
                          }
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {department
                            ._count
                            ?.members ??
                            0}{" "}
                          team members
                        </p>
                      </div>
                    )
                  )}
              </div>
            )}
          </OverviewPanel>

          <OverviewPanel
            title="Team Achievements"
            description="Highlight major team milestones, certifications and delivery achievements."
            buttonLabel="Manage Achievements"
            onClick={() =>
              setActiveTab(
                "ACHIEVEMENTS"
              )
            }
          >
            {achievements.length ===
            0 ? (
              <EmptySmall
                text="No achievements added yet."
              />
            ) : (
              <div className="grid gap-3 sm:grid-cols-3">
                {achievements
                  .slice(0, 3)
                  .map(
                    (
                      achievement
                    ) => (
                      <div
                        key={
                          achievement.id
                        }
                        className="rounded-xl bg-amber-50 p-4"
                      >
                        <p className="text-2xl font-black text-amber-600">
                          {
                            achievement.value
                          }
                        </p>

                        <p className="mt-1 text-xs font-bold text-slate-700">
                          {
                            achievement.title
                          }
                        </p>
                      </div>
                    )
                  )}
              </div>
            )}
          </OverviewPanel>

          <OverviewPanel
            title="Life at EasyMaster"
            description="Office moments, workshops, events and team activities."
            buttonLabel="Manage Gallery"
            onClick={() =>
              setActiveTab(
                "GALLERY"
              )
            }
          >
            {gallery.length ===
            0 ? (
              <EmptySmall
                text="No media uploaded yet."
              />
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {gallery
                  .slice(0, 3)
                  .map((item) => (
                    <div
                      key={
                        item.id
                      }
                      className="relative h-24 overflow-hidden rounded-xl bg-slate-100"
                    >
                      {item.mediaType ===
                      "IMAGE" ? (
                        <Image
                          src={
                            item.mediaUrl
                          }
                          alt={
                            item.title ||
                            "EasyMaster gallery"
                          }
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-slate-900 text-white">
                          <Video
                            size={
                              24
                            }
                          />
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            )}
          </OverviewPanel>
        </div>
      )}

      {/* ==================================================
          LEADERSHIP
      ================================================== */}

      {activeTab ===
        "LEADERSHIP" && (
        <ContentPanel
          title="Leadership Team"
          description="Manage CEO, CTO, Operations Manager, Project Manager and other leadership profiles."
          buttonLabel="Add Leader"
          onButtonClick={() =>
            openAddMember(
              "LEADERSHIP"
            )
          }
        >
          <MemberGrid
            members={
              leadership
            }
            onEdit={
              openEditMember
            }
            onVisibility={
              toggleMemberVisibility
            }
            onDelete={
              deleteMember
            }
          />
        </ContentPanel>
      )}

      {/* ==================================================
          DEPARTMENTS
      ================================================== */}

      {activeTab ===
        "DEPARTMENTS" && (
        <ContentPanel
          title="Departments"
          description="Define the functional teams that make up EasyMaster."
          buttonLabel="Add Department"
          onButtonClick={
            openAddDepartment
          }
        >
          {departments.length ===
          0 ? (
            <EmptyState
              icon={Building2}
              title="No departments yet"
              description="Add your first department to start organizing the team."
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {departments.map(
                (
                  department
                ) => (
                  <div
                    key={
                      department.id
                    }
                    className="rounded-2xl border border-slate-100 bg-white p-5 transition hover:border-amber-100 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                        <Building2
                          size={20}
                        />
                      </div>

                      <VisibilityBadge
                        visible={
                          department.isPublished
                        }
                      />
                    </div>

                    <h3 className="mt-5 font-bold text-slate-800">
                      {
                        department.name
                      }
                    </h3>

                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
                      {
                        department.description
                      }
                    </p>

                    <div className="mt-4 rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500">
                      {department
                        ._count
                        ?.members ??
                        0}{" "}
                      team members
                    </div>

                    <div className="mt-5 flex items-center gap-2">
                      <ActionButton
                        title={
                          department.isPublished
                            ? "Hide"
                            : "Show"
                        }
                        onClick={() =>
                          toggleDepartmentVisibility(
                            department
                          )
                        }
                      >
                        {department.isPublished ? (
                          <EyeOff
                            size={
                              17
                            }
                          />
                        ) : (
                          <Eye
                            size={
                              17
                            }
                          />
                        )}
                      </ActionButton>

                      <ActionButton
                        title="Edit"
                        onClick={() =>
                          openEditDepartment(
                            department
                          )
                        }
                      >
                        <Pencil
                          size={17}
                        />
                      </ActionButton>

                      <ActionButton
                        title="Delete"
                        danger
                        onClick={() =>
                          deleteDepartment(
                            department
                          )
                        }
                      >
                        <Trash2
                          size={17}
                        />
                      </ActionButton>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </ContentPanel>
      )}

      {/* ==================================================
          TEAM MEMBERS
      ================================================== */}

      {activeTab ===
        "MEMBERS" && (
        <ContentPanel
          title="Meet Our Experts"
          description="Manage team profiles, departments, skills, experience and specializations."
          buttonLabel="Add Team Member"
          onButtonClick={() =>
            openAddMember(
              "EXPERT"
            )
          }
        >
          <div className="mb-5">
            <div className="relative max-w-md">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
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
                placeholder="Search name, position, department or skill..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100"
              />
            </div>
          </div>

          <MemberGrid
            members={filteredMembers.filter(
              (member) =>
                member.type ===
                "EXPERT"
            )}
            onEdit={
              openEditMember
            }
            onVisibility={
              toggleMemberVisibility
            }
            onDelete={
              deleteMember
            }
          />
        </ContentPanel>
      )}

      {/* ==================================================
          ACHIEVEMENTS
      ================================================== */}

      {activeTab ===
        "ACHIEVEMENTS" && (
        <ContentPanel
          title="Team Achievements"
          description="Manage team statistics, certifications, awards and milestone figures."
          buttonLabel="Add Achievement"
          onButtonClick={
            openAddAchievement
          }
        >
          {achievements.length ===
          0 ? (
            <EmptyState
              icon={Award}
              title="No achievements yet"
              description="Add milestones such as projects delivered, certifications and awards."
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {achievements.map(
                (
                  achievement
                ) => (
                  <div
                    key={
                      achievement.id
                    }
                    className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                        <Medal
                          size={20}
                        />
                      </div>

                      <VisibilityBadge
                        visible={
                          achievement.isPublished
                        }
                      />
                    </div>

                    <p className="mt-6 text-3xl font-black text-slate-900">
                      {
                        achievement.value
                      }
                    </p>

                    <h3 className="mt-1 font-bold text-slate-700">
                      {
                        achievement.title
                      }
                    </h3>

                    {achievement.description && (
                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {
                          achievement.description
                        }
                      </p>
                    )}

                    <div className="mt-5 flex gap-2">
                      <ActionButton
                        title="Edit"
                        onClick={() =>
                          openEditAchievement(
                            achievement
                          )
                        }
                      >
                        <Pencil
                          size={17}
                        />
                      </ActionButton>

                      <ActionButton
                        title="Delete"
                        danger
                        onClick={() =>
                          deleteAchievement(
                            achievement
                          )
                        }
                      >
                        <Trash2
                          size={17}
                        />
                      </ActionButton>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </ContentPanel>
      )}

      {/* ==================================================
          TESTIMONIALS
      ================================================== */}

      {activeTab ===
        "TESTIMONIALS" && (
        <ContentPanel
          title="Employee Testimonials"
          description="Share authentic employee experiences and growth stories."
          buttonLabel="Add Testimonial"
          onButtonClick={
            openAddTestimonial
          }
        >
          {testimonials.length ===
          0 ? (
            <EmptyState
              icon={Star}
              title="No testimonials yet"
              description="Add employee feedback to bring the team story to life."
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {testimonials.map(
                (
                  testimonial
                ) => (
                  <div
                    key={
                      testimonial.id
                    }
                    className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar
  imageUrl={testimonial.imageUrl}
  name={testimonial.employeeName}
  positionX={testimonial.imagePositionX}
  positionY={testimonial.imagePositionY}
  zoom={testimonial.imageZoom}
/>

                      <div>
                        <p className="font-bold text-slate-800">
                          {
                            testimonial.employeeName
                          }
                        </p>

                        <p className="text-xs text-slate-400">
                          {
                            testimonial.position ||
                            "EasyMaster Team"
                          }
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 text-4xl font-black leading-none text-amber-300">
                      “
                    </div>

                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {
                        testimonial.quote
                      }
                    </p>

                    <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
                      <ActionButton
                        title="Edit"
                        onClick={() =>
                          openEditTestimonial(
                            testimonial
                          )
                        }
                      >
                        <Pencil
                          size={17}
                        />
                      </ActionButton>

                      <ActionButton
                        title="Delete"
                        danger
                        onClick={() =>
                          deleteTestimonial(
                            testimonial
                          )
                        }
                      >
                        <Trash2
                          size={17}
                        />
                      </ActionButton>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </ContentPanel>
      )}

      {/* ==================================================
          GALLERY
      ================================================== */}

      {activeTab ===
        "GALLERY" && (
        <ContentPanel
          title="Life at EasyMaster"
          description="Manage office photos, workshops, events, celebrations, hackathons and behind-the-scenes media."
          buttonLabel="Upload Media"
          onButtonClick={
            openAddGallery
          }
        >
          {gallery.length ===
          0 ? (
            <EmptyState
              icon={ImageIcon}
              title="No gallery media yet"
              description="Upload an image or video to start building the Life at EasyMaster gallery."
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {gallery.map(
                (item) => (
                  <div
                    key={
                      item.id
                    }
                    className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
                  >
                    <div className="relative h-56 bg-slate-100">
                      {item.mediaType ===
                      "IMAGE" ? (
                        <Image
                          src={
                            item.mediaUrl
                          }
                          alt={
                            item.title ||
                            "EasyMaster gallery"
                          }
                          fill
                          className="object-cover"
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

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-bold text-slate-800">
                            {item.title ||
                              "Untitled Media"}
                          </p>

                          <p className="mt-1 text-xs text-amber-600">
                            {item.category ||
                              "General"}
                          </p>
                        </div>

                        <VisibilityBadge
                          visible={
                            item.isPublished
                          }
                        />
                      </div>

                      {item.description && (
                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                          {
                            item.description
                          }
                        </p>
                      )}

                      <div className="mt-5 flex gap-2">
                        <ActionButton
                          title="Edit"
                          onClick={() =>
                            openEditGallery(
                              item
                            )
                          }
                        >
                          <Pencil
                            size={17}
                          />
                        </ActionButton>

                        <ActionButton
                          title="Delete"
                          danger
                          onClick={() =>
                            deleteGalleryItem(
                              item
                            )
                          }
                        >
                          <Trash2
                            size={17}
                          />
                        </ActionButton>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </ContentPanel>
      )}

      {/* ==================================================
          DEPARTMENT MODAL
      ================================================== */}

      {showDepartmentModal && (
        <Modal
          title={
            editingDepartment
              ? "Update Department"
              : "Add Department"
          }
          eyebrow="Team Management"
          onClose={() =>
            setShowDepartmentModal(
              false
            )
          }
        >
          <form
            onSubmit={
              saveDepartment
            }
            className="space-y-5"
          >
            <Input
              label="Department Name"
              required
              value={
                departmentForm.name
              }
              onChange={(
                value
              ) =>
                setDepartmentForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    name: value,
                  })
                )
              }
              placeholder="e.g. Software Engineering"
            />

            <TextArea
              label="Description"
              required
              rows={5}
              value={
                departmentForm.description
              }
              onChange={(
                value
              ) =>
                setDepartmentForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    description:
                      value,
                  })
                )
              }
              placeholder="Describe this department and what it contributes to EasyMaster..."
            />

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Icon Name"
                value={
                  departmentForm.iconName
                }
                onChange={(
                  value
                ) =>
                  setDepartmentForm(
                    (
                      previous
                    ) => ({
                      ...previous,
                      iconName:
                        value,
                    })
                  )
                }
                placeholder="Optional"
              />

              <Input
                label="Display Order"
                type="number"
                value={
                  departmentForm.sortOrder
                }
                onChange={(
                  value
                ) =>
                  setDepartmentForm(
                    (
                      previous
                    ) => ({
                      ...previous,
                      sortOrder:
                        value,
                    })
                  )
                }
              />
            </div>

            <VisibilityControl
              value={
                departmentForm.isPublished
              }
              onChange={(
                value
              ) =>
                setDepartmentForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    isPublished:
                      value,
                  })
                )
              }
            />

            <ModalActions
              saving={saving}
              submitLabel={
                editingDepartment
                  ? "Update Department"
                  : "Add Department"
              }
              onCancel={() =>
                setShowDepartmentModal(
                  false
                )
              }
            />
          </form>
        </Modal>
      )}

      {/* ==================================================
          MEMBER MODAL
      ================================================== */}

      {showMemberModal && (
        <Modal
          title={
            editingMember
              ? "Update Team Member"
              : memberForm.type ===
                  "LEADERSHIP"
              ? "Add Leadership Member"
              : "Add Team Member"
          }
          eyebrow="People Management"
          onClose={() =>
            setShowMemberModal(
              false
            )
          }
          wide
        >
          <form
            onSubmit={
              saveMember
            }
          >
            <FormSection
              title="Profile"
              description="Basic information shown on the Our Team page."
            >
              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  label="Full Name"
                  required
                  value={
                    memberForm.name
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        name: value,
                      })
                    )
                  }
                  placeholder="e.g. Nimal Perera"
                />

                <Input
                  label="Position"
                  required
                  value={
                    memberForm.position
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        position:
                          value,
                      })
                    )
                  }
                  placeholder="e.g. Chief Technology Officer"
                />

                <Select
                  label="Profile Type"
                  value={
                    memberForm.type
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        type:
                          value as
                            | "LEADERSHIP"
                            | "EXPERT",
                      })
                    )
                  }
                  options={[
                    {
                      value:
                        "LEADERSHIP",
                      label:
                        "Leadership",
                    },
                    {
                      value:
                        "EXPERT",
                      label:
                        "Team Expert",
                    },
                  ]}
                />

                <Select
                  label="Department"
                  value={
                    memberForm.departmentId
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        departmentId:
                          value,
                      })
                    )
                  }
                  options={[
                    {
                      value: "",
                      label:
                        "No Department",
                    },

                    ...departments.map(
                      (
                        department
                      ) => ({
                        value:
                          department.id,
                        label:
                          department.name,
                      })
                    ),
                  ]}
                />

                <Input
                  label="Years of Experience"
                  type="number"
                  value={
                    memberForm.experienceYears
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        experienceYears:
                          value,
                      })
                    )
                  }
                />

                <Input
                  label="Specialization"
                  value={
                    memberForm.specialization
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        specialization:
                          value,
                      })
                    )
                  }
                  placeholder="e.g. Cloud Architecture"
                />
              </div>
            </FormSection>

            <FormSection
              title="Introduction & Skills"
              description="Highlight experience, expertise and technologies."
            >
              <div className="space-y-5">
                <TextArea
                  label="Short Introduction"
                  required
                  rows={4}
                  value={
                    memberForm.shortBio
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        shortBio:
                          value,
                      })
                    )
                  }
                  placeholder="Write a short professional introduction..."
                />

                <Input
                  label="Skills"
                  value={
                    memberForm.skills
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        skills:
                          value,
                      })
                    )
                  }
                  placeholder="React, Next.js, TypeScript, AWS"
                />

                <Input
                  label="LinkedIn URL"
                  type="url"
                  value={
                    memberForm.linkedinUrl
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        linkedinUrl:
                          value,
                      })
                    )
                  }
                  placeholder="https://linkedin.com/in/..."
                />
              </div>
            </FormSection>

            <FormSection
  title="Profile Photo"
  description="Upload and adjust the photo so every team profile uses the same professional portrait format."
>
  <PersonImageEditor
    imageUrl={memberForm.imageUrl}
    name={memberForm.name || "Team Member"}
    positionX={memberForm.imagePositionX}
    positionY={memberForm.imagePositionY}
    zoom={memberForm.imageZoom}
    uploading={uploading}
    onFile={handleMemberImage}
    onPositionXChange={(value) =>
      setMemberForm((previous) => ({
        ...previous,
        imagePositionX: value,
      }))
    }
    onPositionYChange={(value) =>
      setMemberForm((previous) => ({
        ...previous,
        imagePositionY: value,
      }))
    }
    onZoomChange={(value) =>
      setMemberForm((previous) => ({
        ...previous,
        imageZoom: value,
      }))
    }
    onReset={() =>
      setMemberForm((previous) => ({
        ...previous,
        imagePositionX: 50,
        imagePositionY: 50,
        imageZoom: 100,
      }))
    }
  />
</FormSection>

            <FormSection
              title="Publishing"
              description="Control where this profile appears."
            >
              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  label="Display Order"
                  type="number"
                  value={
                    memberForm.sortOrder
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        sortOrder:
                          value,
                      })
                    )
                  }
                />

                <VisibilityControl
                  value={
                    memberForm.isPublished
                  }
                  onChange={(
                    value
                  ) =>
                    setMemberForm(
                      (
                        previous
                      ) => ({
                        ...previous,
                        isPublished:
                          value,
                      })
                    )
                  }
                />
              </div>
            </FormSection>

            <ModalActions
              saving={
                saving ||
                uploading
              }
              submitLabel={
                editingMember
                  ? "Update Profile"
                  : "Add Profile"
              }
              onCancel={() =>
                setShowMemberModal(
                  false
                )
              }
            />
          </form>
        </Modal>
      )}

      {/* ==================================================
          ACHIEVEMENT MODAL
      ================================================== */}

      {showAchievementModal && (
        <Modal
          title={
            editingAchievement
              ? "Update Achievement"
              : "Add Achievement"
          }
          eyebrow="Team Achievements"
          onClose={() =>
            setShowAchievementModal(
              false
            )
          }
        >
          <form
            onSubmit={
              saveAchievement
            }
            className="space-y-5"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Value"
                required
                value={
                  achievementForm.value
                }
                onChange={(
                  value
                ) =>
                  setAchievementForm(
                    (
                      previous
                    ) => ({
                      ...previous,
                      value,
                    })
                  )
                }
                placeholder="e.g. 50+"
              />

              <Input
                label="Title"
                required
                value={
                  achievementForm.title
                }
                onChange={(
                  value
                ) =>
                  setAchievementForm(
                    (
                      previous
                    ) => ({
                      ...previous,
                      title:
                        value,
                    })
                  )
                }
                placeholder="e.g. Projects Delivered"
              />
            </div>

            <TextArea
              label="Description"
              rows={4}
              value={
                achievementForm.description
              }
              onChange={(
                value
              ) =>
                setAchievementForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    description:
                      value,
                  })
                )
              }
              placeholder="Optional supporting description..."
            />

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Icon Name"
                value={
                  achievementForm.iconName
                }
                onChange={(
                  value
                ) =>
                  setAchievementForm(
                    (
                      previous
                    ) => ({
                      ...previous,
                      iconName:
                        value,
                    })
                  )
                }
                placeholder="Optional"
              />

              <Input
                label="Display Order"
                type="number"
                value={
                  achievementForm.sortOrder
                }
                onChange={(
                  value
                ) =>
                  setAchievementForm(
                    (
                      previous
                    ) => ({
                      ...previous,
                      sortOrder:
                        value,
                    })
                  )
                }
              />
            </div>

            <VisibilityControl
              value={
                achievementForm.isPublished
              }
              onChange={(
                value
              ) =>
                setAchievementForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    isPublished:
                      value,
                  })
                )
              }
            />

            <ModalActions
              saving={saving}
              submitLabel={
                editingAchievement
                  ? "Update Achievement"
                  : "Add Achievement"
              }
              onCancel={() =>
                setShowAchievementModal(
                  false
                )
              }
            />
          </form>
        </Modal>
      )}

      {/* ==================================================
          TESTIMONIAL MODAL
      ================================================== */}

      {showTestimonialModal && (
        <Modal
          title={
            editingTestimonial
              ? "Update Testimonial"
              : "Add Employee Testimonial"
          }
          eyebrow="Employee Stories"
          onClose={() =>
            setShowTestimonialModal(
              false
            )
          }
        >
          <form
            onSubmit={
              saveTestimonial
            }
            className="space-y-5"
          >
            <Input
              label="Employee Name"
              required
              value={
                testimonialForm.employeeName
              }
              onChange={(
                value
              ) =>
                setTestimonialForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    employeeName:
                      value,
                  })
                )
              }
            />

            <Input
              label="Position"
              value={
                testimonialForm.position
              }
              onChange={(
                value
              ) =>
                setTestimonialForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    position:
                      value,
                  })
                )
              }
              placeholder="e.g. Frontend Developer"
            />

            <TextArea
              label="Testimonial"
              required
              rows={6}
              value={
                testimonialForm.quote
              }
              onChange={(
                value
              ) =>
                setTestimonialForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    quote: value,
                  })
                )
              }
              placeholder="Share the employee's experience at EasyMaster..."
            />

           <PersonImageEditor
  imageUrl={testimonialForm.imageUrl}
  name={testimonialForm.employeeName || "Employee"}
  positionX={testimonialForm.imagePositionX}
  positionY={testimonialForm.imagePositionY}
  zoom={testimonialForm.imageZoom}
  uploading={uploading}
  onFile={handleTestimonialImage}
  onPositionXChange={(value) =>
    setTestimonialForm((previous) => ({
      ...previous,
      imagePositionX: value,
    }))
  }
  onPositionYChange={(value) =>
    setTestimonialForm((previous) => ({
      ...previous,
      imagePositionY: value,
    }))
  }
  onZoomChange={(value) =>
    setTestimonialForm((previous) => ({
      ...previous,
      imageZoom: value,
    }))
  }
  onReset={() =>
    setTestimonialForm((previous) => ({
      ...previous,
      imagePositionX: 50,
      imagePositionY: 50,
      imageZoom: 100,
    }))
  }
/>

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Display Order"
                type="number"
                value={
                  testimonialForm.sortOrder
                }
                onChange={(
                  value
                ) =>
                  setTestimonialForm(
                    (
                      previous
                    ) => ({
                      ...previous,
                      sortOrder:
                        value,
                    })
                  )
                }
              />

              <VisibilityControl
                value={
                  testimonialForm.isPublished
                }
                onChange={(
                  value
                ) =>
                  setTestimonialForm(
                    (
                      previous
                    ) => ({
                      ...previous,
                      isPublished:
                        value,
                    })
                  )
                }
              />
            </div>

            <ModalActions
              saving={
                saving ||
                uploading
              }
              submitLabel={
                editingTestimonial
                  ? "Update Testimonial"
                  : "Add Testimonial"
              }
              onCancel={() =>
                setShowTestimonialModal(
                  false
                )
              }
            />
          </form>
        </Modal>
      )}

      {/* ==================================================
          GALLERY MODAL
      ================================================== */}

      {showGalleryModal && (
        <Modal
          title={
            editingGallery
              ? "Update Gallery Item"
              : "Upload Team Media"
          }
          eyebrow="Life at EasyMaster"
          onClose={() =>
            setShowGalleryModal(
              false
            )
          }
        >
          <form
            onSubmit={
              saveGallery
            }
            className="space-y-5"
          >
            {!editingGallery && (
              <MediaUploader
                mediaUrl={
                  galleryForm.mediaUrl
                }
                mediaType={
                  galleryForm.mediaType
                }
                uploading={
                  uploading
                }
                onFile={
                  handleGalleryMedia
                }
                acceptVideo
              />
            )}

            {editingGallery &&
              galleryForm.mediaUrl && (
                <MediaPreview
                  url={
                    galleryForm.mediaUrl
                  }
                  type={
                    galleryForm.mediaType
                  }
                />
              )}

            <Input
              label="Title"
              value={
                galleryForm.title
              }
              onChange={(
                value
              ) =>
                setGalleryForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    title: value,
                  })
                )
              }
              placeholder="e.g. Team Workshop 2026"
            />

            <Select
              label="Category"
              value={
                galleryForm.category
              }
              onChange={(
                value
              ) =>
                setGalleryForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    category:
                      value,
                  })
                )
              }
              options={[
                {
                  value: "",
                  label:
                    "Select Category",
                },
                {
                  value:
                    "Office",
                  label:
                    "Office",
                },
                {
                  value:
                    "Meetings",
                  label:
                    "Meetings",
                },
                {
                  value:
                    "Workshops",
                  label:
                    "Workshops",
                },
                {
                  value:
                    "Events",
                  label:
                    "Events",
                },
                {
                  value:
                    "Hackathons",
                  label:
                    "Hackathons",
                },
                {
                  value:
                    "Celebrations",
                  label:
                    "Celebrations",
                },
                {
                  value:
                    "CSR",
                  label: "CSR",
                },
                {
                  value:
                    "Outdoor",
                  label:
                    "Outdoor",
                },
              ]}
            />

            <TextArea
              label="Description"
              rows={4}
              value={
                galleryForm.description
              }
              onChange={(
                value
              ) =>
                setGalleryForm(
                  (
                    previous
                  ) => ({
                    ...previous,
                    description:
                      value,
                  })
                )
              }
            />

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Display Order"
                type="number"
                value={
                  galleryForm.sortOrder
                }
                onChange={(
                  value
                ) =>
                  setGalleryForm(
                    (
                      previous
                    ) => ({
                      ...previous,
                      sortOrder:
                        value,
                    })
                  )
                }
              />

              <VisibilityControl
                value={
                  galleryForm.isPublished
                }
                onChange={(
                  value
                ) =>
                  setGalleryForm(
                    (
                      previous
                    ) => ({
                      ...previous,
                      isPublished:
                        value,
                    })
                  )
                }
              />
            </div>

            <ModalActions
              saving={
                saving ||
                uploading
              }
              submitLabel={
                editingGallery
                  ? "Update Media"
                  : "Add to Gallery"
              }
              onCancel={() =>
                setShowGalleryModal(
                  false
                )
              }
            />
          </form>
        </Modal>
      )}
    </div>
  );
}

/* ======================================================
   REUSABLE COMPONENTS
====================================================== */

function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="mt-2 text-3xl font-bold text-slate-900">
            {value}
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50">
          <Icon
            size={22}
            className="text-amber-500"
          />
        </div>
      </div>
    </div>
  );
}

function PersonImageEditor({
  imageUrl,
  name,
  positionX,
  positionY,
  zoom,
  uploading,
  onFile,
  onPositionXChange,
  onPositionYChange,
  onZoomChange,
  onReset,
}: {
  imageUrl: string;
  name: string;

  positionX: number;
  positionY: number;
  zoom: number;

  uploading: boolean;

  onFile: (file: File) => void;

  onPositionXChange: (value: number) => void;
  onPositionYChange: (value: number) => void;
  onZoomChange: (value: number) => void;

  onReset: () => void;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      {/* =========================================
          PREVIEW
      ========================================= */}

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700">
          Profile Preview
        </p>

        <div className="mx-auto w-full max-w-[280px]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={name}
                fill
                sizes="280px"
                className="object-cover"
                style={{
                  objectPosition: `${positionX}% ${positionY}%`,
                  transform: `scale(${zoom / 100})`,
                }}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-slate-300">
                <UserRound size={52} />

                <p className="mt-3 text-xs font-semibold">
                  No profile photo
                </p>
              </div>
            )}
          </div>

          <div className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-center text-xs font-semibold text-amber-700">
            Standard 4:5 portrait preview
          </div>
        </div>
      </div>

      {/* =========================================
          CONTROLS
      ========================================= */}

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700">
          Upload Photo
        </p>

        <label className="flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-5 transition hover:border-amber-300 hover:bg-amber-50/50">
          {uploading ? (
            <>
              <Loader2
                size={20}
                className="animate-spin text-amber-500"
              />

              <span className="text-sm font-semibold text-slate-600">
                Uploading to Cloudinary...
              </span>
            </>
          ) : (
            <>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Upload size={18} />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-700">
                  {imageUrl
                    ? "Choose another photo"
                    : "Choose profile photo"}
                </p>

                <p className="mt-0.5 text-xs text-slate-400">
                  JPG, PNG or WEBP
                </p>
              </div>
            </>
          )}

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={uploading}
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];

              if (file) {
                onFile(file);
              }

              event.target.value = "";
            }}
          />
        </label>

        {imageUrl && (
          <div className="mt-6 space-y-6">
            {/* Zoom */}

            <ImageSlider
              label="Zoom"
              value={zoom}
              min={100}
              max={200}
              displayValue={`${zoom}%`}
              onChange={onZoomChange}
            />

            {/* Horizontal */}

            <ImageSlider
              label="Horizontal Position"
              value={positionX}
              min={0}
              max={100}
              displayValue={`${positionX}%`}
              leftLabel="Left"
              rightLabel="Right"
              onChange={onPositionXChange}
            />

            {/* Vertical */}

            <ImageSlider
              label="Vertical Position"
              value={positionY}
              min={0}
              max={100}
              displayValue={`${positionY}%`}
              leftLabel="Top"
              rightLabel="Bottom"
              onChange={onPositionYChange}
            />

            <button
              type="button"
              onClick={onReset}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600"
            >
              Reset Image Position
            </button>

            <div className="rounded-xl border border-amber-100 bg-amber-50/60 p-4">
              <p className="text-xs font-bold text-amber-700">
                Photo guideline
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Keep the person&apos;s face around the upper-middle area of
                the preview. All team photos will be displayed using the
                same 4:5 portrait format.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ImageSlider({
  label,
  value,
  min,
  max,
  displayValue,
  leftLabel,
  rightLabel,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  displayValue: string;

  leftLabel?: string;
  rightLabel?: string;

  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-700">
          {label}
        </label>

        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
          {displayValue}
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
        className="w-full cursor-pointer accent-amber-500"
      />

      {(leftLabel || rightLabel) && (
        <div className="mt-1 flex justify-between text-[10px] font-medium text-slate-400">
          <span>{leftLabel}</span>
          <span>{rightLabel}</span>
        </div>
      )}
    </div>
  );
}

function ContentPanel({
  title,
  description,
  buttonLabel,
  onButtonClick,
  children,
}: {
  title: string;
  description: string;
  buttonLabel: string;
  onButtonClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            {title}
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {description}
          </p>
        </div>

        <button
          onClick={
            onButtonClick
          }
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <Plus size={17} />

          {buttonLabel}
        </button>
      </div>

      <div className="p-5">
        {children}
      </div>
    </div>
  );
}

function OverviewPanel({
  title,
  description,
  buttonLabel,
  onClick,
  children,
}: {
  title: string;
  description: string;
  buttonLabel: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-bold text-slate-800">
            {title}
          </h2>

          <p className="mt-1 text-xs leading-5 text-slate-400">
            {description}
          </p>
        </div>

        <button
          onClick={onClick}
          className="flex shrink-0 items-center gap-1 text-xs font-bold text-amber-600 transition hover:text-orange-600"
        >
          {buttonLabel}

          <ChevronRight
            size={14}
          />
        </button>
      </div>

      <div className="mt-6">
        {children}
      </div>
    </div>
  );
}

function MemberGrid({
  members,
  onEdit,
  onVisibility,
  onDelete,
}: {
  members: TeamMember[];
  onEdit: (
    member: TeamMember
  ) => void;
  onVisibility: (
    member: TeamMember
  ) => void;
  onDelete: (
    member: TeamMember
  ) => void;
}) {
  if (members.length === 0) {
    return (
      <EmptyState
        icon={UsersRound}
        title="No team members found"
        description="Add a new profile to start building the team section."
      />
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {members.map(
        (member) => (
          <div
            key={member.id}
            className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-amber-100 hover:shadow-lg"
          >
            <div className="relative h-64 bg-slate-100">
              {member.imageUrl ? (
                <Image
  src={member.imageUrl}
  alt={member.name}
  fill
  sizes="(max-width: 768px) 100vw, 33vw"
  className="object-cover"
  style={{
    objectPosition: `${member.imagePositionX ?? 50}% ${
      member.imagePositionY ?? 50
    }%`,
    transform: `scale(${(member.imageZoom ?? 100) / 100})`,
  }}
/>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <UserRound
                    size={48}
                    className="text-slate-300"
                  />
                </div>
              )}

              <div className="absolute right-3 top-3">
                <VisibilityBadge
                  visible={
                    member.isPublished
                  }
                />
              </div>
            </div>

            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-500">
                {member.department
                  ?.name ||
                  "EasyMaster"}
              </p>

              <h3 className="mt-2 text-lg font-bold text-slate-900">
                {member.name}
              </h3>

              <p className="mt-1 text-sm font-semibold text-slate-500">
                {
                  member.position
                }
              </p>

              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                {
                  member.shortBio
                }
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {member.skills
                  .slice(0, 4)
                  .map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700"
                    >
                      {skill}
                    </span>
                  ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-semibold text-slate-400">
                  {
                    member.experienceYears
                  }{" "}
                  years experience
                </span>

                {member.linkedinUrl && (
  <a
    href={member.linkedinUrl}
    target="_blank"
    rel="noopener noreferrer"
    title="View LinkedIn Profile"
    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
  >
    <ExternalLink size={17} />
  </a>
)}
              </div>

              <div className="mt-4 flex gap-2">
                <ActionButton
                  title={
                    member.isPublished
                      ? "Hide"
                      : "Show"
                  }
                  onClick={() =>
                    onVisibility(
                      member
                    )
                  }
                >
                  {member.isPublished ? (
                    <EyeOff
                      size={17}
                    />
                  ) : (
                    <Eye
                      size={17}
                    />
                  )}
                </ActionButton>

                <ActionButton
                  title="Edit"
                  onClick={() =>
                    onEdit(member)
                  }
                >
                  <Pencil
                    size={17}
                  />
                </ActionButton>

                <ActionButton
                  title="Delete"
                  danger
                  onClick={() =>
                    onDelete(
                      member
                    )
                  }
                >
                  <Trash2
                    size={17}
                  />
                </ActionButton>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}

function MiniMember({
  member,
}: {
  member: TeamMember;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
      <Avatar
  imageUrl={member.imageUrl}
  name={member.name}
  positionX={member.imagePositionX}
  positionY={member.imagePositionY}
  zoom={member.imageZoom}
/>

      <div>
        <p className="text-sm font-bold text-slate-800">
          {member.name}
        </p>

        <p className="text-xs text-slate-400">
          {member.position}
        </p>
      </div>
    </div>
  );
}

function Avatar({
  imageUrl,
  name,
  positionX = 50,
  positionY = 50,
  zoom = 100,
}: {
  imageUrl?: string | null;
  name: string;

  positionX?: number;
  positionY?: number;
  zoom?: number;
}) {
  return (
    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-amber-50">
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={name}
          fill
          sizes="44px"
          className="object-cover"
          style={{
            objectPosition: `${positionX}% ${positionY}%`,
            transform: `scale(${zoom / 100})`,
          }}
        />
      ) : (
        <UserRound
          size={20}
          className="text-amber-500"
        />
      )}
    </div>
  );
}

function VisibilityBadge({
  visible,
}: {
  visible: boolean;
}) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
        visible
          ? "bg-emerald-50 text-emerald-600"
          : "bg-slate-100 text-slate-500"
      }`}
    >
      {visible
        ? "Visible"
        : "Hidden"}
    </span>
  );
}

function ActionButton({
  title,
  onClick,
  children,
  danger = false,
}: {
  title: string;
  onClick: () => void;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
        danger
          ? "border-slate-200 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
          : "border-slate-200 text-slate-500 hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600"
      }`}
    >
      {children}
    </button>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
        <Icon size={26} />
      </div>

      <h3 className="mt-4 font-bold text-slate-700">
        {title}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
        {description}
      </p>
    </div>
  );
}

function EmptySmall({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-400">
      {text}
    </div>
  );
}

/* ======================================================
   MODAL COMPONENTS
====================================================== */

function Modal({
  title,
  eyebrow,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  eyebrow: string;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
      <div
        className={`max-h-[92vh] w-full overflow-y-auto rounded-3xl bg-white shadow-2xl ${
          wide
            ? "max-w-4xl"
            : "max-w-2xl"
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-500">
              {eyebrow}
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition hover:bg-slate-200"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 md:p-7">
          {children}
        </div>
      </div>
    </div>
  );
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <div className="mb-5 border-b border-slate-100 pb-3">
        <h3 className="font-bold text-slate-800">
          {title}
        </h3>

        <p className="mt-1 text-xs text-slate-400">
          {description}
        </p>
      </div>

      {children}
    </div>
  );
}

function ModalActions({
  saving,
  submitLabel,
  onCancel,
}: {
  saving: boolean;
  submitLabel: string;
  onCancel: () => void;
}) {
  return (
    <div className="mt-8 flex justify-end gap-3 border-t border-slate-100 pt-6">
      <button
        type="button"
        onClick={onCancel}
        className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
      >
        Cancel
      </button>

      <button
        type="submit"
        disabled={saving}
        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving && (
          <Loader2
            size={16}
            className="animate-spin"
          />
        )}

        {saving
          ? "Saving..."
          : submitLabel}
      </button>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (
    value: string
  ) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <input
        type={type}
        value={value}
        required={required}
        placeholder={
          placeholder
        }
        onChange={(
          event
        ) =>
          onChange(
            event.target.value
          )
        }
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-300 focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (
    value: string
  ) => void;
  placeholder?: string;
  rows: number;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      <textarea
        value={value}
        required={required}
        rows={rows}
        placeholder={
          placeholder
        }
        onChange={(
          event
        ) =>
          onChange(
            event.target.value
          )
        }
        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-300 focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
      />
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (
    value: string
  ) => void;
  options: {
    value: string;
    label: string;
  }[];
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <select
        value={value}
        onChange={(
          event
        ) =>
          onChange(
            event.target.value
          )
        }
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
      >
        {options.map(
          (option) => (
            <option
              key={
                option.value
              }
              value={
                option.value
              }
            >
              {option.label}
            </option>
          )
        )}
      </select>
    </div>
  );
}

function VisibilityControl({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (
    value: boolean
  ) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        Website Visibility
      </label>

      <button
        type="button"
        onClick={() =>
          onChange(!value)
        }
        className={`flex h-[46px] w-full items-center justify-between rounded-xl border px-4 transition ${
          value
            ? "border-emerald-200 bg-emerald-50"
            : "border-slate-200 bg-slate-50"
        }`}
      >
        <span
          className={`text-sm font-semibold ${
            value
              ? "text-emerald-700"
              : "text-slate-500"
          }`}
        >
          {value
            ? "Visible on website"
            : "Hidden from website"}
        </span>

        {value ? (
          <Eye
            size={18}
            className="text-emerald-600"
          />
        ) : (
          <EyeOff
            size={18}
            className="text-slate-400"
          />
        )}
      </button>
    </div>
  );
}

function MediaUploader({
  mediaUrl,
  mediaType,
  uploading,
  onFile,
  acceptVideo = false,
}: {
  mediaUrl: string;
  mediaType:
    | "IMAGE"
    | "VIDEO";
  uploading: boolean;
  onFile: (
    file: File
  ) => void;
  acceptVideo?: boolean;
}) {
  return (
    <div>
      {mediaUrl && (
        <div className="mb-4">
          <MediaPreview
            url={mediaUrl}
            type={mediaType}
          />
        </div>
      )}

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-center transition hover:border-amber-300 hover:bg-amber-50/40">
        {uploading ? (
          <>
            <Loader2
              size={28}
              className="animate-spin text-amber-500"
            />

            <p className="mt-3 text-sm font-bold text-slate-600">
              Uploading to
              Cloudinary...
            </p>
          </>
        ) : (
          <>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Upload
                size={22}
              />
            </div>

            <p className="mt-3 text-sm font-bold text-slate-700">
              Choose{" "}
              {acceptVideo
                ? "image or video"
                : "image"}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              JPG, PNG, WEBP
              {acceptVideo
                ? ", MP4 or WEBM"
                : ""}
            </p>
          </>
        )}

        <input
          type="file"
          disabled={uploading}
          accept={
            acceptVideo
              ? "image/jpeg,image/png,image/webp,video/mp4,video/webm"
              : "image/jpeg,image/png,image/webp"
          }
          onChange={(
            event
          ) => {
            const file =
              event.target
                .files?.[0];

            if (file) {
              onFile(file);
            }
          }}
          className="hidden"
        />
      </label>
    </div>
  );
}

function MediaPreview({
  url,
  type,
}: {
  url: string;
  type:
    | "IMAGE"
    | "VIDEO";
}) {
  return (
    <div className="relative h-56 overflow-hidden rounded-2xl bg-slate-100">
      {type === "IMAGE" ? (
        <Image
          src={url}
          alt="Media preview"
          fill
          className="object-cover"
        />
      ) : (
        <video
          src={url}
          controls
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}