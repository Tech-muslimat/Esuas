"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Sidebar } from "./Sidebar";
import { TopNav } from "./TopNav";
import { PasscodeGateModal } from "@/components/interactive/PasscodeGateModal";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isLoggedOut } = useSafeSteps();

  const normalizedPath =
    pathname === "/" ? "/" : pathname?.replace(/\/+$/, "") ?? "";
  const isPublicRoute =
    normalizedPath === "/" ||
    normalizedPath === "/login" ||
    normalizedPath === "/register";
  const isAdminRoute =
    normalizedPath === "/admin" || normalizedPath.startsWith("/admin/");

  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    // Prevent stale service-worker caches from serving old routes during local dev.
    if (process.env.NODE_ENV !== "production") {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => undefined);
      if ("caches" in window) {
        caches
          .keys()
          .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
          .catch(() => undefined);
      }
      return;
    }

    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!isPublicRoute && !isAdminRoute && isLoggedOut) {
      router.replace("/login");
    }
  }, [isAdminRoute, isPublicRoute, isLoggedOut, router]);

  if (isPublicRoute || isAdminRoute) {
    return <>{children}</>;
  }

  if (isLoggedOut) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4 text-sm text-muted-foreground">
        Redirecting to login...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopNav />
        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8 max-w-[1200px] w-full mx-auto overflow-x-hidden">
          {children}
        </main>
      </div>
      <PasscodeGateModal />
    </div>
  );
}
