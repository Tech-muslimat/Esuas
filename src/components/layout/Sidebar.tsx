"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Map,
  Bot,
  Users,
  MessageSquareText,
  Scale,
  CalendarHeart,
  LifeBuoy,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  X,
  Accessibility,
  UserCheck,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { LANGUAGE_STRINGS } from "@/lib/i18n";
import { AgeGroup } from "@/types/dashboard";

function getNavItemsForAge(ageGroup: AgeGroup) {
  if (ageGroup === "child") {
    return [
      { href: "/", label: "My Home", icon: LayoutDashboard },
      { href: "/learning-path", label: "Story Path", icon: Map },
      { href: "/ai-tutor", label: "Ask Lumi", icon: Bot },
      { href: "/community", label: "Kindness Corner", icon: Users },
      { href: "/help-support", label: "Safe Helpers", icon: LifeBuoy },
      { href: "/settings", label: "Settings", icon: Settings },
    ];
  }

  return [
    { href: "/", label: "Overview", icon: LayoutDashboard },
    {
      href: "/learning-path",
      label: ageGroup === "adult" ? "Curriculum" : "Learning Path",
      icon: Map,
    },
    { href: "/ai-tutor", label: "AI Companion", icon: Bot },
    { href: "/community", label: "Community", icon: Users },
    { href: "/daily-sms", label: "Daily SMS", icon: MessageSquareText },
    { href: "/rights-laws", label: "Rights & Laws", icon: Scale },
    { href: "/events", label: "Campaigns", icon: CalendarHeart },
    { href: "/help-support", label: "Help & Support", icon: LifeBuoy },
    { href: "/settings", label: "Settings", icon: Settings },
  ];
}

export const ROLE_ITEMS = [
  { href: "/accessibility", label: "Accessibility", icon: Accessibility },
  { href: "/parent-educator", label: "Parent & Educator", icon: UserCheck },
  { href: "/moderator", label: "Moderator", icon: ShieldAlert },
];

export function Sidebar() {
  const pathname = usePathname();
  const {
    profile,
    ageGroup,
    accessibility,
    sidebarCollapsed,
    toggleSidebarCollapsed,
    mobileMenuOpen,
    setMobileMenuOpen,
    logout,
  } = useSafeSteps();

  const isRoleRoute = ROLE_ITEMS.some((i) => pathname.startsWith(i.href));
  const [moreOpen, setMoreOpen] = useState(isRoleRoute);

  const ageConfig = AGE_CONFIGS[ageGroup];
  const t = LANGUAGE_STRINGS[accessibility.language];
  const navItems = getNavItemsForAge(ageGroup);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const renderSidebarBody = (isMobile = false) => {
    const collapsed = isMobile ? false : sidebarCollapsed;

    return (
      <div className="flex h-full flex-col justify-between bg-card border-r border-border/80 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between gap-2 px-4 py-4 border-b border-border/60">
            <Link
              href="/"
              onClick={() => isMobile && setMobileMenuOpen(false)}
              className="flex items-center gap-3 min-w-0"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <ShieldCheck className="h-5 w-5" />
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <p className="font-display text-base font-bold tracking-tight text-foreground truncate">
                    Safe Steps
                  </p>
                  <p className="text-[11px] font-medium text-teal-600 dark:text-teal-400 truncate">
                    {t.tagline}
                  </p>
                </div>
              )}
            </Link>

            {isMobile ? (
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={toggleSidebarCollapsed}
                className="hidden lg:flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:bg-muted"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </button>
            )}
          </div>

          <nav className="space-y-1 p-3" aria-label="Main navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => isMobile && setMobileMenuOpen(false)}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    collapsed && "justify-center px-2"
                  )}
                >
                  <Icon size={18} className="shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}

            {!collapsed && ageGroup !== "child" && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setMoreOpen((o) => !o)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <span>Tools &amp; Roles</span>
                  <ChevronDown
                    className={cn("h-3.5 w-3.5 transition-transform", moreOpen && "rotate-180")}
                  />
                </button>

                {moreOpen && (
                  <div className="mt-1 space-y-1 pl-2">
                    {ROLE_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => isMobile && setMobileMenuOpen(false)}
                          className={cn(
                            "flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors",
                            active
                              ? "bg-secondary text-secondary-foreground"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          <Icon size={16} className="shrink-0" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </nav>
        </div>

        <div className="border-t border-border/70 p-3 space-y-2">
          <div
            className={cn(
              "flex items-center gap-3 rounded-xl bg-muted/60 p-2.5",
              collapsed && "justify-center p-2"
            )}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary font-display font-bold text-xs">
              {profile.avatarInitials}
            </div>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-foreground">
                  {profile.displayName}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {ageConfig.label} • {ageConfig.ageRange}
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (isMobile) setMobileMenuOpen(false);
              logout();
            }}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors",
              collapsed && "justify-center px-2"
            )}
            title="Logout"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      <aside
        className={cn(
          "hidden lg:block shrink-0 transition-all duration-300 sticky top-0 h-screen z-30",
          sidebarCollapsed ? "w-[74px]" : "w-[244px]"
        )}
      >
        {renderSidebarBody(false)}
      </aside>

      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 w-[265px] max-w-[85vw] z-50 shadow-2xl"
            >
              {renderSidebarBody(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
