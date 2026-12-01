"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Menu,
  Moon,
  Search,
  Sun,
  Wifi,
  WifiOff,
  ChevronDown,
  UserCheck,
  Settings,
  LogOut,
  CheckCheck,
  BookOpen,
  Scale,
  Shield,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AgeGroup } from "@/types/dashboard";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export function TopNav() {
  const router = useRouter();
  const {
    profile,
    ageGroup,
    setAgeGroup,
    isDark,
    toggleTheme,
    isOnline,
    toggleOnlineMode,
    setMobileMenuOpen,
    searchQuery,
    setSearchQuery,
    markNotificationRead,
    markAllNotificationsRead,
    logout,
  } = useSafeSteps();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = profile.notifications.filter((n) => !n.read).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const lessonHits = profile.lessons
      .filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.moduleTag.toLowerCase().includes(q) ||
          l.shortDescription.toLowerCase().includes(q)
      )
      .map((l) => ({
        id: l.id,
        title: l.title,
        subtitle: `Lesson • ${l.moduleTag}`,
        href: l.status === "locked" ? "/learning-path" : `/lessons/${l.id}`,
        kind: "lesson" as const,
      }));

    const rightsHits = profile.rightsResources
      .filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.legalBasis.toLowerCase().includes(q)
      )
      .map((r) => ({
        id: r.id,
        title: r.title,
        subtitle: `Rights & Laws • ${r.category}`,
        href: "/rights-laws",
        kind: "rights" as const,
      }));

    return [...lessonHits, ...rightsHits].slice(0, 6);
  }, [profile.lessons, profile.rightsResources, searchQuery]);

  const ageConfig = AGE_CONFIGS[ageGroup];

  return (
    <header className="sticky top-0 z-20 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Greeting */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground truncate">
                Good morning, {profile.learnerFirstName}!
              </h1>
              <Badge
                variant="outline"
                className={cn("hidden md:inline-flex text-[11px]", ageConfig.pillClass)}
              >
                {ageConfig.label} ({ageConfig.ageRange})
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground hidden sm:block">
              Safe Steps • Offline-first awareness &amp; safety workspace
            </p>
          </div>
        </div>

        {/* Center/Right: Search + Status + Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-1 justify-end max-w-2xl">
          {/* Search Input */}
          <div ref={searchRef} className="relative hidden md:block w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              placeholder="Search lessons, rights, topics..."
              className="pl-9 h-9 bg-card/90 text-sm"
              aria-label="Search lessons and topics"
            />
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-11 z-40 rounded-xl border border-border bg-card p-2 shadow-lg">
                {searchResults.length === 0 ? (
                  <p className="px-3 py-2 text-xs text-muted-foreground">
                    No matching lessons or rights topics for this age group.
                  </p>
                ) : (
                  <div className="space-y-1">
                    {searchResults.map((hit) => (
                      <button
                        key={hit.id}
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          setSearchQuery("");
                          router.push(hit.href);
                        }}
                        className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-muted transition-colors"
                      >
                        {hit.kind === "lesson" ? (
                          <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        ) : (
                          <Scale className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {hit.title}
                          </p>
                          <p className="truncate text-[11px] text-muted-foreground">
                            {hit.subtitle}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Online / Offline-First Indicator Toggle */}
          <button
            type="button"
            onClick={toggleOnlineMode}
            title="Toggle simulated online / offline-first mode"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors",
              isOnline
                ? "border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100 dark:border-teal-500/30 dark:bg-teal-500/15 dark:text-teal-300"
                : "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/20 dark:text-amber-300"
            )}
          >
            {isOnline ? (
              <>
                <Wifi className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Online</span>
              </>
            ) : (
              <>
                <WifiOff className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Offline Mode</span>
              </>
            )}
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted transition-colors"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-primary" />
            )}
          </button>

          {/* Notifications Dropdown */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted transition-colors"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-slate-950">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-11 z-40 w-80 max-w-[90vw] rounded-2xl border border-border bg-card p-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-border/70 pb-2 mb-2">
                  <span className="font-display text-sm font-semibold">Notifications</span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                    Mark all read
                  </button>
                </div>
                <div className="space-y-1.5 max-h-64 overflow-y-auto">
                  {profile.notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className={cn(
                        "w-full rounded-xl p-2.5 text-left transition-colors",
                        n.read ? "bg-transparent hover:bg-muted/60" : "bg-primary/5 hover:bg-primary/10"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-foreground">{n.title}</span>
                        {!n.read && <span className="h-2 w-2 rounded-full bg-primary shrink-0" />}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">{n.description}</p>
                      <p className="mt-1 text-[10px] text-muted-foreground/80">{n.timeAgo}</p>
                    </button>
                  ))}
                </div>
                <p className="mt-2 border-t border-border/70 pt-2 text-[10px] text-muted-foreground">
                  Demo notifications — isolated to {ageConfig.label} ({ageConfig.ageRange}).
                </p>
              </div>
            )}
          </div>

          {/* Profile & Age-Group Switcher Menu */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-2.5 py-1.5 hover:bg-muted transition-colors"
              aria-label="Open profile menu"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                {profile.avatarInitials}
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-foreground">
                {profile.learnerFirstName}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-11 z-40 w-72 rounded-2xl border border-border bg-card p-3 shadow-xl">
                <div className="border-b border-border/70 pb-2.5 mb-2.5">
                  <p className="text-sm font-semibold text-foreground">{profile.displayName}</p>
                  <p className="text-xs text-muted-foreground">
                    Level {profile.level} • {profile.levelTitle}
                  </p>
                </div>

                <div className="mb-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                    <Shield className="h-3 w-3 text-teal-600" />
                    Switch Isolated Age Profile
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(["child", "teen", "adult"] as AgeGroup[]).map((group) => {
                      const cfg = AGE_CONFIGS[group];
                      const active = ageGroup === group;
                      return (
                        <button
                          key={group}
                          type="button"
                          onClick={() => {
                            setAgeGroup(group);
                            setProfileOpen(false);
                          }}
                          className={cn(
                            "rounded-lg border px-2 py-1.5 text-center transition-all",
                            active
                              ? "border-primary bg-primary/10 text-primary font-semibold"
                              : "border-border bg-background text-muted-foreground hover:bg-muted"
                          )}
                        >
                          <div className="text-xs">{cfg.label}</div>
                          <div className="text-[10px] opacity-80">{cfg.ageRange}</div>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-1.5 text-[10px] text-muted-foreground">
                    Each age group keeps completely separate progress, tutor chats, and community data.
                  </p>
                </div>

                <div className="space-y-1 border-t border-border/70 pt-2">
                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
                  >
                    <Settings className="h-3.5 w-3.5 text-muted-foreground" />
                    Preferences &amp; Privacy
                  </Link>
                  <Link
                    href="/help-support"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/30"
                  >
                    <UserCheck className="h-3.5 w-3.5" />
                    Verified Support Info
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      logout();
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
