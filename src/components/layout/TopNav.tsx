"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Accessibility,
  Menu,
  ChevronDown,
  Settings,
  LogOut,
  UserCheck,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { LANGUAGE_STRINGS, SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { AgeGroup, SupportedLanguage } from "@/types/dashboard";
import { cn } from "@/lib/utils";

export function TopNav() {
  const router = useRouter();
  const {
    profile,
    ageGroup,
    accessibility,
    updateAccessibility,
    setAgeGroup,
    setMobileMenuOpen,
    logout,
  } = useSafeSteps();

  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const t = LANGUAGE_STRINGS[accessibility.language];

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-border bg-card"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight truncate">
            {t.greetingPrefix}, {profile.learnerFirstName}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick Language Switcher */}
          <select
            aria-label="Language"
            value={accessibility.language}
            onChange={(e) =>
              updateAccessibility({ language: e.target.value as SupportedLanguage })
            }
            className="h-9 rounded-xl border border-border bg-card px-2.5 text-xs font-medium"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>

          <Link
            href="/accessibility"
            aria-label={t.accessibilityLabel}
            title={t.accessibilityLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card hover:bg-muted"
          >
            <Accessibility className="h-4 w-4 text-primary" />
          </Link>

          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 py-1.5 hover:bg-muted"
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
                    {AGE_CONFIGS[ageGroup].label} ({AGE_CONFIGS[ageGroup].ageRange})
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
                    href="/parent-educator"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-muted"
                  >
                    <UserCheck className="h-3.5 w-3.5 text-primary" /> Parent View
                  </Link>
                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-muted"
                  >
                    <Settings className="h-3.5 w-3.5" /> Settings
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      logout();
                      router.push("/login");
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Sign out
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
