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
    wave: { icon: Hand, bg: "bg-eswas-tealTint text-eswas-teal dark:bg-secondary/20 dark:text-[#7ee2ec]" },
    hug: { icon: HeartHandshake, bg: "bg-eswas-lavenderTint text-eswas-plum dark:bg-primary/20 dark:text-primary" },
    shield: { icon: ShieldCheck, bg: "bg-eswas-lavenderTint text-eswas-plum dark:bg-primary/20 dark:text-primary" },
    secret: { icon: EyeOff, bg: "bg-eswas-coralTint text-[#9b311b] dark:bg-accent/20 dark:text-[#ffb4a2]" },
    adult: { icon: UserCheck, bg: "bg-eswas-tealTint text-eswas-teal dark:bg-secondary/20 dark:text-[#7ee2ec]" },
    gift: { icon: Gift, bg: "bg-eswas-coralTint text-[#9b311b] dark:bg-accent/20 dark:text-[#ffb4a2]" },
    stop: { icon: OctagonAlert, bg: "bg-destructive/15 text-destructive dark:bg-destructive/20" },
    help: { icon: LifeBuoy, bg: "bg-eswas-tealTint text-eswas-teal dark:bg-secondary/20 dark:text-[#7ee2ec]" },
    respect: { icon: Users, bg: "bg-eswas-lavenderTint text-eswas-plum dark:bg-primary/20 dark:text-primary" },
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
