"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Map,
  Bot,
  Users,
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
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { useTranslations } from "next-intl";
import { AgeGroup } from "@/types/dashboard";

function getNavItemsForAge(
  ageGroup: AgeGroup,
  t: (key: string) => string
) {
  if (ageGroup === "child") {
    return [
      { href: "/dashboard", label: t("myHome"), icon: LayoutDashboard },
      { href: "/learning-path", label: t("storyPath"), icon: Map },
      { href: "/ai-tutor", label: t("askLumi"), icon: Bot },
      { href: "/community", label: t("kindnessCorner"), icon: Users },
      { href: "/help-support", label: t("safeHelpers"), icon: LifeBuoy },
      { href: "/settings", label: t("settings"), icon: Settings },
    ];
  }

  return [
    { href: "/dashboard", label: t("overview"), icon: LayoutDashboard },
    {
      href: "/learning-path",
      label: ageGroup === "adult" ? t("curriculum") : t("learningPath"),
      icon: Map,
    },
    { href: "/ai-tutor", label: t("aiCompanion"), icon: Bot },
    { href: "/community", label: t("community"), icon: Users },
    { href: "/rights-laws", label: t("rightsLaws"), icon: Scale },
    { href: "/events", label: t("campaigns"), icon: CalendarHeart },
    { href: "/help-support", label: t("helpSupport"), icon: LifeBuoy },
    { href: "/settings", label: t("settings"), icon: Settings },
  ];
}

export const ROLE_ITEMS = [
  { href: "/accessibility", key: "accessibility", label: "Accessibility", icon: Accessibility },
  { href: "/parent-educator", key: "parentEducator", label: "Parent & Educator", icon: UserCheck },
  { href: "/moderator", key: "moderator", label: "Moderator", icon: ShieldAlert },
  { href: "/admin", key: "admin", label: "Admin", icon: BarChart3 },
] as const;

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("sidebar");
  const {
    profile,
    ageGroup,
    sidebarCollapsed,
    toggleSidebarCollapsed,
    mobileMenuOpen,
    setMobileMenuOpen,
    logout,
  } = useSafeSteps();

  const isRoleRoute = ROLE_ITEMS.some((i) => pathname.startsWith(i.href));
  const [moreOpen, setMoreOpen] = useState(isRoleRoute);

  const ageConfig = AGE_CONFIGS[ageGroup];
  const navItems = getNavItemsForAge(ageGroup, (k) => t(k));

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  const renderSidebarContent = (isMobile = false) => {
    const collapsed = isMobile ? false : sidebarCollapsed;

    return (
      <div className="flex h-full flex-col justify-between bg-card border-r border-border">
        <div>
          <div className="flex items-center justify-between gap-2 px-4 py-4 border-b border-border/70">
            <Link
              href="/dashboard"
              onClick={() => isMobile && setMobileMenuOpen(false)}
              className="flex items-center gap-3 min-w-0"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <ShieldCheck className="h-5 w-5" />
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <p className="font-display text-base font-bold tracking-tight text-foreground truncate">
                    እሷስ
                  </p>
                  <p className="text-[11px] font-medium text-secondary truncate">
                    {t("tagline")}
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
                className="hidden lg:inline-flex rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {collapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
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
                  <Icon className="h-4.5 w-4.5 shrink-0" />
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
                  <span>{t("toolsRoles")}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      moreOpen && "rotate-180"
                    )}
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
                            "flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                            active
                              ? "bg-primary/15 text-primary font-semibold"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{t(item.key)}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </nav>
        </div>

        {/* Bottom Profile & Logout */}
        <div className="border-t border-border/70 p-3 space-y-2">
          {!collapsed && (
            <div className="flex items-center gap-2.5 rounded-xl bg-muted/60 px-2.5 py-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                {profile.learnerFirstName.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold truncate">
                  {profile.learnerFirstName}
                </p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {ageConfig.label} ({ageConfig.ageRange})
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              if (isMobile) setMobileMenuOpen(false);
              logout();
              router.push("/login");
            }}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors",
              collapsed && "justify-center px-2"
            )}
            title={t("logout")}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{t("logout")}</span>}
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
          sidebarCollapsed ? "w-[76px]" : "w-64"
        )}
      >
        {renderSidebarContent(false)}
      </aside>

      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-eswas-ink/55 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="relative z-10 w-72 max-w-[85vw] h-full"
            >
              {renderSidebarContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
