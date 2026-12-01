"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Accessibility,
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
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { LANGUAGE_STRINGS } from "@/lib/i18n";
import { AgeGroup } from "@/types/dashboard";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

export function TopNav() {
  const router = useRouter();
  const {
    profile,
    ageGroup,
    accessibility,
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
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node))
        setProfileOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node))
        setSearchFocused(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = profile.notifications.filter((n) => !n.read).length;
  const t = LANGUAGE_STRINGS[accessibility.language];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const lessonHits = profile.lessons
      .filter(
        (l) =>
          l.title.toLowerCase().includes(q) || l.moduleTag.toLowerCase().includes(q)
      )
      .map((l) => ({
        id: l.id,
        title: l.title,
        subtitle: l.moduleTag,
        href: l.status === "locked" ? "/learning-path" : `/lessons/${l.id}`,
        kind: "lesson" as const,
      }));

    const rightsHits = profile.rightsResources
      .filter((r) => r.title.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q))
      .map((r) => ({
        id: r.id,
        title: r.title,
        subtitle: r.category,
        href: "/rights-laws",
        kind: "rights" as const,
      }));

    return [...lessonHits, ...rightsHits].slice(0, 5);
  }, [profile.lessons, profile.rightsResources, searchQuery]);

  return (
    <header className="sticky top-0 z-20 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-border bg-card"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight truncate">
            {t.greetingPrefix}, {profile.learnerFirstName}!
          </h1>
        </div>

        <div className="flex items-center gap-2 flex-1 justify-end max-w-xl">
          <div ref={searchRef} className="relative hidden md:block w-full max-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              placeholder="Search..."
              className="pl-9 h-9 bg-card text-sm"
              aria-label="Search lessons and topics"
            />
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-11 z-40 rounded-xl border border-border bg-card p-2 shadow-lg">
                {searchResults.length === 0 ? (
                  <p className="px-3 py-2 text-xs text-muted-foreground">No matches found.</p>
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
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left hover:bg-muted"
                      >
                        {hit.kind === "lesson" ? (
                          <BookOpen className="h-4 w-4 shrink-0 text-primary" />
                        ) : (
                          <Scale className="h-4 w-4 shrink-0 text-secondary" />
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold">{hit.title}</p>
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

          <button
            type="button"
            onClick={toggleOnlineMode}
            title="Toggle online / offline mode"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold",
              isOnline
                ? "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-500/30 dark:bg-teal-500/15 dark:text-teal-300"
                : "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/20 dark:text-amber-300"
            )}
          >
            {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{isOnline ? "Online" : "Offline"}</span>
          </button>

          <Link
            href="/accessibility"
            aria-label={t.accessibilityLabel}
            title={t.accessibilityLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card hover:bg-muted"
          >
            <Accessibility className="h-4 w-4 text-primary" />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card hover:bg-muted"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-primary" />
            )}
          </button>

          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card hover:bg-muted"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-slate-950">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-11 z-40 w-72 rounded-2xl border border-border bg-card p-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-border/70 pb-2 mb-2">
                  <span className="text-sm font-semibold">Notifications</span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    <CheckCheck className="h-3.5 w-3.5" /> Read all
                  </button>
                </div>
                <div className="space-y-1.5 max-h-60 overflow-y-auto">
                  {profile.notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className={cn(
                        "w-full rounded-xl p-2 text-left text-xs",
                        n.read ? "hover:bg-muted/60" : "bg-primary/5 hover:bg-primary/10"
                      )}
                    >
                      <p className="font-semibold">{n.title}</p>
                      <p className="text-muted-foreground mt-0.5">{n.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-2 py-1.5 hover:bg-muted"
              aria-label="Open profile menu"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                {profile.avatarInitials}
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-11 z-40 w-64 rounded-2xl border border-border bg-card p-3 shadow-xl space-y-2.5">
                <div className="border-b border-border/70 pb-2">
                  <p className="text-sm font-semibold">{profile.displayName}</p>
                  <p className="text-xs text-muted-foreground">
                    Level {profile.level} • {AGE_CONFIGS[ageGroup].label}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-1">
                  {(["child", "teen", "adult"] as AgeGroup[]).map((group) => (
                    <button
                      key={group}
                      type="button"
                      onClick={() => {
                        setAgeGroup(group);
                        setProfileOpen(false);
                      }}
                      className={cn(
                        "rounded-lg border py-1.5 text-xs font-medium",
                        ageGroup === group
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {AGE_CONFIGS[group].label}
                    </button>
                  ))}
                </div>

                <div className="space-y-1 border-t border-border/70 pt-2">
                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-muted"
                  >
                    <Settings className="h-3.5 w-3.5" /> Settings
                  </Link>
                  <Link
                    href="/help-support"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-teal-600 hover:bg-muted"
                  >
                    <UserCheck className="h-3.5 w-3.5" /> Help &amp; Support
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      logout();
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Logout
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
