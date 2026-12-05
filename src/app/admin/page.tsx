"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Building2,
  CheckCircle2,
  Edit3,
  Eye,
  FileText,
  Globe,
  Handshake,
  Home,
  Image as ImageIcon,
  Lock,
  Plus,
  Puzzle,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Video,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type AdminSection = "lessons" | "collaborations";
type LessonType = "Video" | "Text" | "Image Puzzle";
type PublishStatus = "published" | "draft";
type LessonAgeGroup = "Ages 5–10" | "Ages 11–18" | "Adults 18+";

interface AdminLesson {
  id: string;
  title: string;
  description: string;
  type: LessonType;
  category: string;
  ageGroup: LessonAgeGroup;
  thumbnail: string;
  content: string;
  status: PublishStatus;
  updatedAt: string;
}

type CollaborationCategory =
  | "Women's Products"
  | "Women's Services"
  | "NGO & Social Impact"
  | "Education"
  | "Other";

interface CollaborationPost {
  id: string;
  organizationName: string;
  logo: string;
  category: CollaborationCategory;
  description: string;
  promotionalImage: string;
  websiteOrContact: string;
  status: PublishStatus;
  updatedAt: string;
}

const LESSON_TYPES: LessonType[] = ["Video", "Text", "Image Puzzle"];
const LESSON_AGE_GROUPS: LessonAgeGroup[] = ["Ages 5–10", "Ages 11–18", "Adults 18+"];
const COLLAB_CATEGORIES: CollaborationCategory[] = [
  "Women's Products",
  "Women's Services",
  "NGO & Social Impact",
  "Education",
  "Other",
];

const INITIAL_LESSONS: AdminLesson[] = [
  {
    id: "les-1",
    title: "My Body Belongs to Me",
    description:
      "Animated story helping children understand personal boundaries, safe vs. unsafe touch, and who to tell.",
    type: "Video",
    category: "Body Autonomy",
    ageGroup: "Ages 5–10",
    thumbnail: "https://images.eswas.demo/thumbnails/body-autonomy-video.webp",
    content:
      "Video URL: https://media.eswas.demo/videos/level1-body-autonomy.mp4 • Duration: 3m 20s • Includes Amharic, Afaan Oromoo, and Somali narration captions.",
    status: "published",
    updatedAt: "2026-12-01",
  },
  {
    id: "les-2",
    title: "Safe Secrets vs. Unsafe Secrets",
    description:
      "Interactive picture-matching puzzle teaching children how to tell the difference between fun surprises and unsafe secrets.",
    type: "Image Puzzle",
    category: "Safety & Trust",
    ageGroup: "Ages 5–10",
    thumbnail: "https://images.eswas.demo/thumbnails/secrets-puzzle.webp",
    content:
      "Puzzle Grid: 4 matching pairs (Birthday Gift -> Safe, Scary Threat -> Tell a Trusted Adult, Surprise Song -> Safe, Hurtful Secret -> Tell Parent/Teacher).",
    status: "published",
    updatedAt: "2026-12-02",
  },
  {
    id: "les-3",
    title: "Understanding Consent & Healthy Boundaries",
    description:
      "Reading module explaining enthusiastic consent, peer pressure, and digital privacy in Ethiopian schools.",
    type: "Text",
    category: "Consent & Respect",
    ageGroup: "Ages 11–18",
    thumbnail: "https://images.eswas.demo/thumbnails/consent-guide.webp",
    content:
      "Consent is clear, freely given, and reversible at any time. Silence or fear never equals agreement. Includes 3 real-life reflection scenarios and a 3-question check.",
    status: "published",
    updatedAt: "2026-12-03",
  },
  {
    id: "les-4",
    title: "Campus & Workplace Rights Under Ethiopian Law",
    description:
      "Practical summary of constitutional protections, Criminal Code Art. 564, and reporting pathways.",
    type: "Text",
    category: "Rights & Law",
    ageGroup: "Adults 18+",
    thumbnail: "https://images.eswas.demo/thumbnails/ethiopian-law.webp",
    content:
      "Summarizes Articles 35 & 36 of the Ethiopian Constitution, Revised Family Code Art. 7 (minimum marriage age 18), and workplace harassment reporting steps.",
    status: "draft",
    updatedAt: "2026-12-04",
  },
  {
    id: "les-5",
    title: "Bystander Action: Supporting a Friend Safely",
    description:
      "Short scenario video demonstrating calm, non-judgmental ways to support a peer without escalating danger.",
    type: "Video",
    category: "Bystander Intervention",
    ageGroup: "Ages 11–18",
    thumbnail: "https://images.eswas.demo/thumbnails/bystander-video.webp",
    content:
      "Video URL: https://media.eswas.demo/videos/bystander-support.mp4 • Duration: 4m 10s • Covers Direct, Distract, Delegate, and Delay techniques.",
    status: "published",
    updatedAt: "2026-12-04",
  },
];

const INITIAL_COLLABORATIONS: CollaborationPost[] = [
  {
    id: "col-1",
    organizationName: "Zema Dignity Pads",
    logo: "ZD",
    category: "Women's Products",
    description:
      "Locally manufactured reusable menstrual hygiene kits supporting girls' school attendance across rural and urban Ethiopia.",
    promotionalImage: "https://images.eswas.demo/partners/zema-kits.webp",
    websiteOrContact: "https://zemadignity.example.org • partner@zemadignity.example.org",
    status: "published",
    updatedAt: "2026-12-01",
  },
  {
    id: "col-2",
    organizationName: "Addis Women's Legal Aid Network",
    logo: "AW",
    category: "NGO & Social Impact",
    description:
      "Free, confidential legal consultation and family-law orientation for women and girls navigating safety and custody rights.",
    promotionalImage: "https://images.eswas.demo/partners/legal-aid.webp",
    websiteOrContact: "https://addislegalaid.example.org • +251 11 000 0190 (Demo)",
    status: "published",
    updatedAt: "2026-12-02",
  },
  {
    id: "col-3",
    organizationName: "Biruh Career & Digital Skills Hub",
    logo: "BC",
    category: "Education",
    description:
      "Scholarship-supported coding, financial literacy, and entrepreneurship bootcamps designed for young women.",
    promotionalImage: "https://images.eswas.demo/partners/biruh-skills.webp",
    websiteOrContact: "https://biruhhub.example.org • admissions@biruhhub.example.org",
    status: "published",
    updatedAt: "2026-12-03",
  },
  {
    id: "col-4",
    organizationName: "Selam Maternal & Counseling Clinic",
    logo: "SM",
    category: "Women's Services",
    description:
      "Trauma-informed wellness checkups, maternal care, and private counseling referrals led by female clinicians.",
    promotionalImage: "https://images.eswas.demo/partners/selam-clinic.webp",
    websiteOrContact: "https://selamclinic.example.org • care@selamclinic.example.org",
    status: "draft",
    updatedAt: "2026-12-04",
  },
  {
    id: "col-5",
    organizationName: "Enat Cooperative Artisans",
    logo: "EC",
    category: "Other",
    description:
      "Fair-trade weaving and artisan cooperative providing independent income pathways for women-led households.",
    promotionalImage: "https://images.eswas.demo/partners/enat-artisans.webp",
    websiteOrContact: "https://enatcoop.example.org • hello@enatcoop.example.org",
    status: "published",
    updatedAt: "2026-12-05",
  },
];

function LessonTypeIcon({ type }: { type: LessonType }) {
  if (type === "Video") return <Video className="h-3.5 w-3.5" />;
  if (type === "Image Puzzle") return <Puzzle className="h-3.5 w-3.5" />;
  return <FileText className="h-3.5 w-3.5" />;
}

export default function AdminDashboardPage() {
  const [activeSection, setActiveSection] = useState<AdminSection>("lessons");

  // Lesson Management State
  const [lessons, setLessons] = useState<AdminLesson[]>(INITIAL_LESSONS);
  const [lessonSearch, setLessonSearch] = useState("");
  const [lessonTypeFilter, setLessonTypeFilter] = useState<"All" | LessonType>("All");
  const [lessonAgeFilter, setLessonAgeFilter] = useState<"All" | LessonAgeGroup>("All");
  const [lessonStatusFilter, setLessonStatusFilter] = useState<"All" | PublishStatus>("All");

  const [lessonFormOpen, setLessonFormOpen] = useState(false);
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [viewingLesson, setViewingLesson] = useState<AdminLesson | null>(null);
  const [deletingLesson, setDeletingLesson] = useState<AdminLesson | null>(null);
  const [lessonFormError, setLessonFormError] = useState("");
  const [lessonForm, setLessonForm] = useState<{
    title: string;
    description: string;
    type: LessonType;
    category: string;
    ageGroup: LessonAgeGroup;
    thumbnail: string;
    content: string;
    status: PublishStatus;
  }>({
    title: "",
    description: "",
    type: "Text",
    category: "Body Autonomy",
    ageGroup: "Ages 5–10",
    thumbnail: "",
    content: "",
    status: "draft",
  });

  // Collaborations State
  const [collaborations, setCollaborations] =
    useState<CollaborationPost[]>(INITIAL_COLLABORATIONS);
  const [collabSearch, setCollabSearch] = useState("");
  const [collabCategoryFilter, setCollabCategoryFilter] = useState<
    "All" | CollaborationCategory
  >("All");
  const [collabStatusFilter, setCollabStatusFilter] = useState<"All" | PublishStatus>("All");

  const [collabFormOpen, setCollabFormOpen] = useState(false);
  const [editingCollabId, setEditingCollabId] = useState<string | null>(null);
  const [viewingCollab, setViewingCollab] = useState<CollaborationPost | null>(null);
  const [deletingCollab, setDeletingCollab] = useState<CollaborationPost | null>(null);
  const [collabFormError, setCollabFormError] = useState("");
  const [collabForm, setCollabForm] = useState<{
    organizationName: string;
    logo: string;
    category: CollaborationCategory;
    description: string;
    promotionalImage: string;
    websiteOrContact: string;
    status: PublishStatus;
  }>({
    organizationName: "",
    logo: "",
    category: "Women's Products",
    description: "",
    promotionalImage: "",
    websiteOrContact: "",
    status: "draft",
  });

  const filteredLessons = useMemo(() => {
    const q = lessonSearch.trim().toLowerCase();
    return lessons.filter((l) => {
      if (lessonTypeFilter !== "All" && l.type !== lessonTypeFilter) return false;
      if (lessonAgeFilter !== "All" && l.ageGroup !== lessonAgeFilter) return false;
      if (lessonStatusFilter !== "All" && l.status !== lessonStatusFilter) return false;
      if (!q) return true;
      return (
        l.title.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q)
      );
    });
  }, [lessons, lessonSearch, lessonTypeFilter, lessonAgeFilter, lessonStatusFilter]);

  const filteredCollaborations = useMemo(() => {
    const q = collabSearch.trim().toLowerCase();
    return collaborations.filter((c) => {
      if (collabCategoryFilter !== "All" && c.category !== collabCategoryFilter) return false;
      if (collabStatusFilter !== "All" && c.status !== collabStatusFilter) return false;
      if (!q) return true;
      return (
        c.organizationName.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [collaborations, collabSearch, collabCategoryFilter, collabStatusFilter]);

  const publishedLessonsCount = lessons.filter((l) => l.status === "published").length;
  const publishedCollabsCount = collaborations.filter((c) => c.status === "published").length;

  // Lesson handlers
  const openCreateLesson = () => {
    setEditingLessonId(null);
    setLessonFormError("");
    setLessonForm({
      title: "",
      description: "",
      type: "Text",
      category: "Body Autonomy",
      ageGroup: "Ages 5–10",
      thumbnail: "https://images.eswas.demo/thumbnails/new-lesson.webp",
      content: "",
      status: "draft",
    });
    setLessonFormOpen(true);
  };

  const openEditLesson = (lesson: AdminLesson) => {
    setEditingLessonId(lesson.id);
    setLessonFormError("");
    setLessonForm({
      title: lesson.title,
      description: lesson.description,
      type: lesson.type,
      category: lesson.category,
      ageGroup: lesson.ageGroup,
      thumbnail: lesson.thumbnail,
      content: lesson.content,
      status: lesson.status,
    });
    setLessonFormOpen(true);
  };

  const handleSaveLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonForm.title.trim() || !lessonForm.description.trim() || !lessonForm.content.trim()) {
      setLessonFormError("Please fill in title, description, and lesson content.");
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    if (editingLessonId) {
      setLessons((prev) =>
        prev.map((l) =>
          l.id === editingLessonId
            ? {
                ...l,
                ...lessonForm,
                title: lessonForm.title.trim(),
                description: lessonForm.description.trim(),
                category: lessonForm.category.trim() || "General",
                thumbnail: lessonForm.thumbnail.trim() || "Preview thumbnail",
                content: lessonForm.content.trim(),
                updatedAt: today,
              }
            : l
        )
      );
    } else {
      const created: AdminLesson = {
        id: `les-${Date.now()}`,
        title: lessonForm.title.trim(),
        description: lessonForm.description.trim(),
        type: lessonForm.type,
        category: lessonForm.category.trim() || "General",
        ageGroup: lessonForm.ageGroup,
        thumbnail: lessonForm.thumbnail.trim() || "Preview thumbnail",
        content: lessonForm.content.trim(),
        status: lessonForm.status,
        updatedAt: today,
      };
      setLessons((prev) => [created, ...prev]);
    }
    setLessonFormOpen(false);
  };

  const toggleLessonPublish = (id: string) => {
    setLessons((prev) =>
      prev.map((l) =>
        l.id === id
          ? { ...l, status: l.status === "published" ? "draft" : "published" }
          : l
      )
    );
  };

  const confirmDeleteLesson = () => {
    if (!deletingLesson) return;
    setLessons((prev) => prev.filter((l) => l.id !== deletingLesson.id));
    setDeletingLesson(null);
  };

  // Collaboration handlers
  const openCreateCollab = () => {
    setEditingCollabId(null);
    setCollabFormError("");
    setCollabForm({
      organizationName: "",
      logo: "",
      category: "Women's Products",
      description: "",
      promotionalImage: "https://images.eswas.demo/partners/partner-promo.webp",
      websiteOrContact: "",
      status: "draft",
    });
    setCollabFormOpen(true);
  };

  const openEditCollab = (post: CollaborationPost) => {
    setEditingCollabId(post.id);
    setCollabFormError("");
    setCollabForm({
      organizationName: post.organizationName,
      logo: post.logo,
      category: post.category,
      description: post.description,
      promotionalImage: post.promotionalImage,
      websiteOrContact: post.websiteOrContact,
      status: post.status,
    });
    setCollabFormOpen(true);
  };

  const handleSaveCollab = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !collabForm.organizationName.trim() ||
      !collabForm.description.trim() ||
      !collabForm.websiteOrContact.trim()
    ) {
      setCollabFormError(
        "Please fill in organization name, product/service description, and website/contact."
      );
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const derivedLogo =
      collabForm.logo.trim() ||
      collabForm.organizationName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? "")
        .join("");

    if (editingCollabId) {
      setCollaborations((prev) =>
        prev.map((c) =>
          c.id === editingCollabId
            ? {
                ...c,
                organizationName: collabForm.organizationName.trim(),
                logo: derivedLogo,
                category: collabForm.category,
                description: collabForm.description.trim(),
                promotionalImage:
                  collabForm.promotionalImage.trim() || "Promotional banner",
                websiteOrContact: collabForm.websiteOrContact.trim(),
                status: collabForm.status,
                updatedAt: today,
              }
            : c
        )
      );
    } else {
      const created: CollaborationPost = {
        id: `col-${Date.now()}`,
        organizationName: collabForm.organizationName.trim(),
        logo: derivedLogo,
        category: collabForm.category,
        description: collabForm.description.trim(),
        promotionalImage:
          collabForm.promotionalImage.trim() || "Promotional banner",
        websiteOrContact: collabForm.websiteOrContact.trim(),
        status: collabForm.status,
        updatedAt: today,
      };
      setCollaborations((prev) => [created, ...prev]);
    }
    setCollabFormOpen(false);
  };

  const toggleCollabPublish = (id: string) => {
    setCollaborations((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "published" ? "draft" : "published" }
          : c
      )
    );
  };

  const confirmDeleteCollab = () => {
    if (!deletingCollab) return;
    setCollaborations((prev) => prev.filter((c) => c.id !== deletingCollab.id));
    setDeletingCollab(null);
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* Dedicated Admin Sidebar (Desktop) */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r border-border bg-card sticky top-0 h-screen">
        <div>
          <div className="flex items-center gap-3 px-4 py-4 border-b border-border/70">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base font-bold tracking-tight truncate">
                እሷስ Admin
              </p>
              <p className="text-[11px] font-medium text-secondary truncate">
                Content &amp; Partner Hub
              </p>
            </div>
          </div>

          <nav className="space-y-1 p-3" aria-label="Admin sections">
            <button
              type="button"
              onClick={() => setActiveSection("lessons")}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                activeSection === "lessons"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              <span className="truncate">Lesson Management</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("collaborations")}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                activeSection === "collaborations"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Handshake className="h-4 w-4 shrink-0" />
              <span className="truncate">Premium / Collaborations</span>
            </button>
          </nav>
        </div>

        <div className="border-t border-border/70 p-3 space-y-1">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>Learner Dashboard</span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <Home className="h-4 w-4 shrink-0" />
            <span>Home Page</span>
          </Link>
        </div>
      </aside>

      {/* Main Admin Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Compact Admin Top Bar */}
        <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            <div className="flex items-center gap-2.5 lg:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <span className="font-display text-base font-bold">እሷስ Admin</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5 text-secondary" />
              <span>Admin Workspace • Local Frontend Demo</span>
            </div>
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium hover:bg-muted"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Dashboard
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium hover:bg-muted"
              >
                <Home className="h-3.5 w-3.5" /> Home
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-6xl w-full mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Esuas Admin Dashboard
            </h2>
            <Badge variant="outline">
              <Lock className="h-3 w-3 text-secondary" />
              Admin Only · Local Demo
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Manage curriculum lessons and women-supporting partner collaborations.
          </p>
        </div>

        {/* Section Switcher */}
        <div
          className="inline-flex rounded-2xl border border-border bg-card p-1 gap-1 shadow-sm"
          role="tablist"
          aria-label="Admin dashboard sections"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === "lessons"}
            onClick={() => setActiveSection("lessons")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
              activeSection === "lessons"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Lesson Management
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === "collaborations"}
            onClick={() => setActiveSection("collaborations")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
              activeSection === "collaborations"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Handshake className="h-4 w-4" />
            Premium / Collaborations
          </button>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Total Demo Lessons</p>
              <p className="font-display text-2xl font-bold mt-1">{lessons.length}</p>
            </div>
            <BookOpen className="h-6 w-6 text-primary" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Published Lessons</p>
              <p className="font-display text-2xl font-bold mt-1">{publishedLessonsCount}</p>
            </div>
            <CheckCircle2 className="h-6 w-6 text-secondary" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Collaboration Posts</p>
              <p className="font-display text-2xl font-bold mt-1">{collaborations.length}</p>
            </div>
            <Building2 className="h-6 w-6 text-primary" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Active Partner Posts</p>
              <p className="font-display text-2xl font-bold mt-1">{publishedCollabsCount}</p>
            </div>
            <Sparkles className="h-6 w-6 text-secondary" />
          </CardContent>
        </Card>
      </div>

      {/* SECTION 1: LESSON MANAGEMENT */}
      {activeSection === "lessons" && (
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-lg">Lesson Management</CardTitle>
                  <CardDescription>
                    Create, preview, edit, publish, or remove Video, Text, and Image Puzzle lessons.
                  </CardDescription>
                </div>
                <Button onClick={openCreateLesson}>
                  <Plus className="h-4 w-4" />
                  Add Lesson
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search & Filters */}
              <div className="grid gap-3 md:grid-cols-4">
                <div className="relative md:col-span-1">
                  <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-3" />
                  <Input
                    value={lessonSearch}
                    onChange={(e) => setLessonSearch(e.target.value)}
                    placeholder="Search lessons..."
                    aria-label="Search lessons"
                    className="pl-9"
                  />
                </div>
                <select
                  aria-label="Filter by lesson type"
                  value={lessonTypeFilter}
                  onChange={(e) => setLessonTypeFilter(e.target.value as "All" | LessonType)}
                  className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="All">All Types</option>
                  {LESSON_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by age group"
                  value={lessonAgeFilter}
                  onChange={(e) =>
                    setLessonAgeFilter(e.target.value as "All" | LessonAgeGroup)
                  }
                  className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="All">All Age Groups</option>
                  {LESSON_AGE_GROUPS.map((age) => (
                    <option key={age} value={age}>
                      {age}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by publish status"
                  value={lessonStatusFilter}
                  onChange={(e) =>
                    setLessonStatusFilter(e.target.value as "All" | PublishStatus)
                  }
                  className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="All">All Statuses</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>

              {/* Lessons List */}
              {filteredLessons.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  No lessons match your current search or filters.
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredLessons.map((lesson) => (
                    <Card key={lesson.id} className="border-border/80 shadow-sm">
                      <CardContent className="p-5 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                              <LessonTypeIcon type={lesson.type} />
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-display font-bold text-base truncate">
                                {lesson.title}
                              </h3>
                              <p className="text-xs text-muted-foreground truncate">
                                {lesson.category} • Updated {lesson.updatedAt}
                              </p>
                            </div>
                          </div>
                          <Badge
                            variant={lesson.status === "published" ? "success" : "amber"}
                            className="shrink-0"
                          >
                            {lesson.status === "published" ? "Published" : "Draft"}
                          </Badge>
                        </div>

                        <p className="text-xs text-foreground/85 leading-relaxed line-clamp-2">
                          {lesson.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge variant="outline">
                            <LessonTypeIcon type={lesson.type} />
                            {lesson.type}
                          </Badge>
                          <Badge variant="default">{lesson.ageGroup}</Badge>
                          <Badge variant="outline" className="max-w-[200px] truncate">
                            <ImageIcon className="h-3 w-3" />
                            {lesson.thumbnail}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                          <div className="flex items-center gap-1.5">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setViewingLesson(lesson)}
                            >
                              <Eye className="h-3.5 w-3.5" />
                              View
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => openEditLesson(lesson)}
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setDeletingLesson(lesson)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Delete
                            </Button>
                          </div>

                          <Button
                            size="sm"
                            variant={lesson.status === "published" ? "secondary" : "default"}
                            onClick={() => toggleLessonPublish(lesson.id)}
                          >
                            {lesson.status === "published" ? "Unpublish" : "Publish"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* SECTION 2: PREMIUM / COLLABORATIONS */}
      {activeSection === "collaborations" && (
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg">Premium / Collaborations</CardTitle>
                    <Badge variant="secondary">Admin-Only Partner Hub</Badge>
                  </div>
                  <CardDescription>
                    Manage promotional collaborations with companies, NGOs, and organizations
                    supporting women.
                  </CardDescription>
                </div>
                <Button onClick={openCreateCollab}>
                  <Plus className="h-4 w-4" />
                  Add Collaboration
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search & Filters */}
              <div className="grid gap-3 md:grid-cols-3">
                <div className="relative">
                  <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-3" />
                  <Input
                    value={collabSearch}
                    onChange={(e) => setCollabSearch(e.target.value)}
                    placeholder="Search organizations..."
                    aria-label="Search collaborations"
                    className="pl-9"
                  />
                </div>
                <select
                  aria-label="Filter by collaboration category"
                  value={collabCategoryFilter}
                  onChange={(e) =>
                    setCollabCategoryFilter(e.target.value as "All" | CollaborationCategory)
                  }
                  className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="All">All Categories</option>
                  {COLLAB_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by collaboration status"
                  value={collabStatusFilter}
                  onChange={(e) =>
                    setCollabStatusFilter(e.target.value as "All" | PublishStatus)
                  }
                  className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="All">All Statuses</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>

              {/* Collaboration Cards */}
              {filteredCollaborations.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  No collaboration posts match your current search or filters.
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredCollaborations.map((post) => (
                    <Card key={post.id} className="border-border/80 shadow-sm">
                      <CardContent className="p-5 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground font-display text-sm font-bold">
                              {post.logo.slice(0, 3)}
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-display font-bold text-base truncate">
                                {post.organizationName}
                              </h3>
                              <p className="text-xs text-muted-foreground truncate">
                                {post.category} • Updated {post.updatedAt}
                              </p>
                            </div>
                          </div>
                          <Badge
                            variant={post.status === "published" ? "success" : "amber"}
                            className="shrink-0"
                          >
                            {post.status === "published" ? "Published" : "Draft"}
                          </Badge>
                        </div>

                        <p className="text-xs text-foreground/85 leading-relaxed line-clamp-2">
                          {post.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                          <Badge variant="outline" className="max-w-[260px] truncate">
                            <Globe className="h-3 w-3" />
                            {post.websiteOrContact}
                          </Badge>
                          <Badge variant="outline" className="max-w-[200px] truncate">
                            <ImageIcon className="h-3 w-3" />
                            {post.promotionalImage}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                          <div className="flex items-center gap-1.5">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setViewingCollab(post)}
                            >
                              <Eye className="h-3.5 w-3.5" />
                              View
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => openEditCollab(post)}
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setDeletingCollab(post)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Delete
                            </Button>
                          </div>

                          <Button
                            size="sm"
                            variant={post.status === "published" ? "secondary" : "default"}
                            onClick={() => toggleCollabPublish(post.id)}
                          >
                            {post.status === "published" ? "Unpublish" : "Publish"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* DIALOG: Add / Edit Lesson */}
      <Dialog open={lessonFormOpen} onOpenChange={setLessonFormOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingLessonId ? "Edit Lesson" : "Add New Lesson"}</DialogTitle>
            <DialogDescription>
              Configure a Video, Text, or Image Puzzle lesson for the local demo catalog.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveLesson} className="space-y-3.5">
            <div>
              <label className="text-xs font-semibold block mb-1">Lesson Title</label>
              <Input
                value={lessonForm.title}
                onChange={(e) => setLessonForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g., Safe Secrets & Trusted Adults"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold block mb-1">Lesson Type</label>
                <select
                  value={lessonForm.type}
                  onChange={(e) =>
                    setLessonForm((p) => ({ ...p, type: e.target.value as LessonType }))
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                >
                  {LESSON_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Age Group</label>
                <select
                  value={lessonForm.ageGroup}
                  onChange={(e) =>
                    setLessonForm((p) => ({ ...p, ageGroup: e.target.value as LessonAgeGroup }))
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                >
                  {LESSON_AGE_GROUPS.map((age) => (
                    <option key={age} value={age}>
                      {age}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold block mb-1">Category</label>
                <Input
                  value={lessonForm.category}
                  onChange={(e) => setLessonForm((p) => ({ ...p, category: e.target.value }))}
                  placeholder="e.g., Body Autonomy"
                />
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Status</label>
                <select
                  value={lessonForm.status}
                  onChange={(e) =>
                    setLessonForm((p) => ({ ...p, status: e.target.value as PublishStatus }))
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1">Thumbnail URL / Reference</label>
              <Input
                value={lessonForm.thumbnail}
                onChange={(e) => setLessonForm((p) => ({ ...p, thumbnail: e.target.value }))}
                placeholder="https://images.eswas.demo/thumbnails/lesson.webp"
              />
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1">Description</label>
              <textarea
                rows={2}
                value={lessonForm.description}
                onChange={(e) => setLessonForm((p) => ({ ...p, description: e.target.value }))}
                placeholder="Short overview of what learners practice in this lesson..."
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1">
                {lessonForm.type === "Video"
                  ? "Video Link & Narration Notes"
                  : lessonForm.type === "Image Puzzle"
                  ? "Puzzle Pairs & Clues"
                  : "Lesson Text Content"}
              </label>
              <textarea
                rows={3}
                value={lessonForm.content}
                onChange={(e) => setLessonForm((p) => ({ ...p, content: e.target.value }))}
                placeholder="Enter the lesson content, video URL, or puzzle items..."
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            {lessonFormError && (
              <p className="text-xs font-medium text-destructive">{lessonFormError}</p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setLessonFormOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">{editingLessonId ? "Save Changes" : "Create Lesson"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* DIALOG: View Lesson */}
      <Dialog open={Boolean(viewingLesson)} onOpenChange={() => setViewingLesson(null)}>
        <DialogContent className="max-w-lg">
          {viewingLesson && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline">
                    <LessonTypeIcon type={viewingLesson.type} />
                    {viewingLesson.type}
                  </Badge>
                  <Badge variant="default">{viewingLesson.ageGroup}</Badge>
                  <Badge variant={viewingLesson.status === "published" ? "success" : "amber"}>
                    {viewingLesson.status === "published" ? "Published" : "Draft"}
                  </Badge>
                </div>
                <DialogTitle>{viewingLesson.title}</DialogTitle>
                <DialogDescription>
                  {viewingLesson.category} • Updated {viewingLesson.updatedAt}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <div className="rounded-xl border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
                  <strong className="text-foreground">Thumbnail:</strong> {viewingLesson.thumbnail}
                </div>
                <p className="text-foreground/90 leading-relaxed">{viewingLesson.description}</p>
                <div className="rounded-xl border border-border bg-card p-3.5 text-xs leading-relaxed">
                  <p className="font-semibold text-foreground mb-1">Lesson Content</p>
                  <p className="text-muted-foreground whitespace-pre-line">{viewingLesson.content}</p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* DIALOG: Confirm Delete Lesson */}
      <Dialog open={Boolean(deletingLesson)} onOpenChange={() => setDeletingLesson(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Lesson?</DialogTitle>
            <DialogDescription>
              Are you sure you want to remove &ldquo;{deletingLesson?.title}&rdquo; from the demo
              catalog? This only affects local state.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setDeletingLesson(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDeleteLesson}>
              Delete Lesson
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* DIALOG: Add / Edit Collaboration */}
      <Dialog open={collabFormOpen} onOpenChange={setCollabFormOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingCollabId ? "Edit Collaboration Post" : "Add Collaboration Post"}
            </DialogTitle>
            <DialogDescription>
              Feature a verified partner organization, NGO, or women-focused service.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveCollab} className="space-y-3.5">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="text-xs font-semibold block mb-1">Organization Name</label>
                <Input
                  value={collabForm.organizationName}
                  onChange={(e) =>
                    setCollabForm((p) => ({ ...p, organizationName: e.target.value }))
                  }
                  placeholder="e.g., Zema Dignity Pads"
                />
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Logo / Initials</label>
                <Input
                  value={collabForm.logo}
                  onChange={(e) => setCollabForm((p) => ({ ...p, logo: e.target.value }))}
                  placeholder="ZD"
                  maxLength={6}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold block mb-1">Category</label>
                <select
                  value={collabForm.category}
                  onChange={(e) =>
                    setCollabForm((p) => ({
                      ...p,
                      category: e.target.value as CollaborationCategory,
                    }))
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                >
                  {COLLAB_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Status</label>
                <select
                  value={collabForm.status}
                  onChange={(e) =>
                    setCollabForm((p) => ({ ...p, status: e.target.value as PublishStatus }))
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1">
                Product / Service Description
              </label>
              <textarea
                rows={3}
                value={collabForm.description}
                onChange={(e) => setCollabForm((p) => ({ ...p, description: e.target.value }))}
                placeholder="Describe how this partner supports women and families..."
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1">
                Promotional Image URL / Reference
              </label>
              <Input
                value={collabForm.promotionalImage}
                onChange={(e) =>
                  setCollabForm((p) => ({ ...p, promotionalImage: e.target.value }))
                }
                placeholder="https://images.eswas.demo/partners/promo.webp"
              />
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1">
                Website / Contact Information
              </label>
              <Input
                value={collabForm.websiteOrContact}
                onChange={(e) =>
                  setCollabForm((p) => ({ ...p, websiteOrContact: e.target.value }))
                }
                placeholder="https://partner.example.org • contact@partner.example.org"
              />
            </div>

            {collabFormError && (
              <p className="text-xs font-medium text-destructive">{collabFormError}</p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setCollabFormOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingCollabId ? "Save Changes" : "Create Collaboration"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* DIALOG: View Collaboration */}
      <Dialog open={Boolean(viewingCollab)} onOpenChange={() => setViewingCollab(null)}>
        <DialogContent className="max-w-lg">
          {viewingCollab && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground font-display text-sm font-bold">
                    {viewingCollab.logo.slice(0, 3)}
                  </div>
                  <div>
                    <DialogTitle>{viewingCollab.organizationName}</DialogTitle>
                    <DialogDescription>
                      {viewingCollab.category} • Updated {viewingCollab.updatedAt}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Badge variant={viewingCollab.status === "published" ? "success" : "amber"}>
                    {viewingCollab.status === "published" ? "Published" : "Draft"}
                  </Badge>
                </div>
                <p className="text-foreground/90 leading-relaxed">{viewingCollab.description}</p>
                <div className="rounded-xl border border-border bg-muted/40 p-3 text-xs space-y-1.5">
                  <p>
                    <strong className="text-foreground">Promotional Image:</strong>{" "}
                    <span className="text-muted-foreground">{viewingCollab.promotionalImage}</span>
                  </p>
                  <p>
                    <strong className="text-foreground">Website / Contact:</strong>{" "}
                    <span className="text-muted-foreground">{viewingCollab.websiteOrContact}</span>
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* DIALOG: Confirm Delete Collaboration */}
      <Dialog open={Boolean(deletingCollab)} onOpenChange={() => setDeletingCollab(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Collaboration Post?</DialogTitle>
            <DialogDescription>
              Are you sure you want to remove &ldquo;{deletingCollab?.organizationName}&rdquo;? This
              only affects local demo state.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setDeletingCollab(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDeleteCollab}>
              Delete Post
            </Button>
          </div>
        </DialogContent>
      </Dialog>
        </main>
      </div>
    </div>
  );
}
