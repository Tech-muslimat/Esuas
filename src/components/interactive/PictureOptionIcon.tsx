"use client";

import React from "react";
import {
  Hand,
  HeartHandshake,
  ShieldCheck,
  EyeOff,
  UserCheck,
  Gift,
  OctagonAlert,
  LifeBuoy,
  Users,
} from "lucide-react";
import { PictureId } from "@/types/dashboard";

export function PictureOptionIcon({ id }: { id: PictureId }) {
  const map: Record<
    PictureId,
    { icon: React.ComponentType<{ className?: string }>; bg: string }
  > = {
    wave: { icon: Hand, bg: "bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300" },
    hug: { icon: HeartHandshake, bg: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300" },
    shield: { icon: ShieldCheck, bg: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300" },
    secret: { icon: EyeOff, bg: "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300" },
    adult: { icon: UserCheck, bg: "bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300" },
    gift: { icon: Gift, bg: "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300" },
    stop: { icon: OctagonAlert, bg: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300" },
    help: { icon: LifeBuoy, bg: "bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300" },
    respect: { icon: Users, bg: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300" },
  };
  const entry = map[id];
  const Icon = entry.icon;

  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${entry.bg}`}
      aria-hidden="true"
    >
      <Icon className="h-4.5 w-4.5" />
    </span>
  );
}
