"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Candy, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const CANDY_POSITIONS = [
  { cx: 58, cy: 168, color: "#e8664a", stripe: "#ffd5ca" },
  { cx: 90, cy: 170, color: "#7a2e7e", stripe: "#f1dff0" },
  { cx: 122, cy: 168, color: "#0e7c86", stripe: "#d5eff1" },
  { cx: 74, cy: 147, color: "#f59e0b", stripe: "#fef3c7" },
  { cx: 108, cy: 147, color: "#d9468f", stripe: "#fce7f3" },
  { cx: 56, cy: 126, color: "#0e7c86", stripe: "#d5eff1" },
  { cx: 90, cy: 128, color: "#e8664a", stripe: "#ffd5ca" },
  { cx: 124, cy: 126, color: "#7a2e7e", stripe: "#f1dff0" },
  { cx: 72, cy: 106, color: "#f59e0b", stripe: "#fef3c7" },
  { cx: 108, cy: 106, color: "#d9468f", stripe: "#fce7f3" },
  { cx: 60, cy: 86, color: "#7a2e7e", stripe: "#f1dff0" },
  { cx: 92, cy: 88, color: "#0e7c86", stripe: "#d5eff1" },
  { cx: 120, cy: 86, color: "#e8664a", stripe: "#ffd5ca" },
  { cx: 88, cy: 68, color: "#f59e0b", stripe: "#fef3c7" },
];

export function CandyJarWidget({
  totalCandies,
  totalGoalCandies,
  completedModulesCount,
  totalModulesCount,
  variant = "girls",
  childName,
}: {
  totalCandies: number;
  totalGoalCandies: number;
  completedModulesCount: number;
  totalModulesCount: number;
  variant?: "girls" | "boys" | "shared";
  childName?: string;
}) {
  const safeGoal = Math.max(1, totalGoalCandies);
  const fillPct = Math.min(100, Math.round((totalCandies / safeGoal) * 100));
  const visibleCandies = CANDY_POSITIONS.slice(
    0,
    Math.min(totalCandies, CANDY_POSITIONS.length)
  );
  const nextMilestoneTarget = Math.min(safeGoal, Math.floor(totalCandies / 3) * 3 + 3);
  const candiesToNextMilestone = Math.max(0, nextMilestoneTarget - totalCandies);

  const isBoys = variant === "boys";

  return (
    <Card
      className={cn(
        "rounded-3xl border-2 shadow-soft overflow-hidden",
        isBoys
          ? "border-eswas-teal/30 bg-gradient-to-br from-[#e0f3f4]/55 via-white to-[#fdf8fc]"
          : "border-eswas-plum/25 bg-gradient-to-br from-[#f6e9f4]/65 via-white to-[#fde6df]/40"
      )}
    >
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span
              className={cn(
                "inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider",
                isBoys ? "text-eswas-teal" : "text-eswas-plum"
              )}
            >
              <Candy className="h-3.5 w-3.5" />
              Reward Jar
            </span>
            <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
              {childName ? `${childName}'s Candy Jar` : "My Candy Jar"}
            </h3>
          </div>
          <Badge variant="amber" className="font-bold text-xs px-2.5 py-1">
            <Sparkles className="h-3 w-3" />
            {totalCandies} {totalCandies === 1 ? "Candy" : "Candies"}
          </Badge>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Eswas Glass Candy Jar SVG */}
          <div className="relative flex h-44 w-36 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 180 210"
              className="h-full w-full drop-shadow-sm"
              aria-label={`Candy jar with ${totalCandies} candies`}
            >
              {/* Jar lid */}
              <rect
                x="52"
                y="14"
                width="76"
                height="16"
                rx="6"
                fill={isBoys ? "#0e7c86" : "#7a2e7e"}
              />
              <rect
                x="46"
                y="26"
                width="88"
                height="10"
                rx="5"
                fill={isBoys ? "#149aa6" : "#96409b"}
              />

              {/* Jar body */}
              <rect
                x="32"
                y="38"
                width="116"
                height="152"
                rx="28"
                fill="#ffffff"
                stroke={isBoys ? "#0e7c86" : "#7a2e7e"}
                strokeWidth="4"
              />

              {/* Subtle bottom fill tint matching progress */}
              <rect
                x="36"
                y={186 - Math.round((140 * fillPct) / 100)}
                width="108"
                height={Math.round((140 * fillPct) / 100)}
                rx="22"
                fill={isBoys ? "#e0f3f4" : "#f6e9f4"}
                opacity="0.7"
              />

              {/* Candies inside jar */}
              {visibleCandies.map((candy, idx) => (
                <motion.g
                  key={`${candy.cx}-${candy.cy}`}
                  initial={{ scale: 0, y: -24, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                    delay: idx * 0.03,
                  }}
                >
                  {/* Wrapper ends */}
                  <polygon
                    points={`${candy.cx - 14},${candy.cy - 4} ${candy.cx - 8},${candy.cy} ${candy.cx - 14},${candy.cy + 4}`}
                    fill={candy.color}
                  />
                  <polygon
                    points={`${candy.cx + 14},${candy.cy - 4} ${candy.cx + 8},${candy.cy} ${candy.cx + 14},${candy.cy + 4}`}
                    fill={candy.color}
                  />
                  <circle cx={candy.cx} cy={candy.cy} r="10.5" fill={candy.color} />
                  <path
                    d={`M ${candy.cx - 6} ${candy.cy - 5} Q ${candy.cx} ${candy.cy} ${candy.cx + 6} ${candy.cy + 5}`}
                    stroke={candy.stripe}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </motion.g>
              ))}

              {/* Glass highlight */}
              <path
                d="M 48 56 V 168"
                stroke="#ffffff"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.75"
              />
            </svg>
          </div>

          <div className="flex-1 space-y-3 w-full">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">
                  Jar Progress ({totalCandies}/{safeGoal})
                </span>
                <span className="font-bold text-primary">{fillPct}%</span>
              </div>
              <Progress value={fillPct} />
            </div>

            <div className="rounded-2xl bg-white/90 border border-border/70 p-3 space-y-1.5 text-xs">
              <p className="font-semibold text-foreground flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-eswas-coral shrink-0" />
                {completedModulesCount}/{totalModulesCount} Module Stars Earned
              </p>
              <p className="text-muted-foreground leading-snug">
                {candiesToNextMilestone > 0 && totalCandies < safeGoal
                  ? `${candiesToNextMilestone} more ${
                      candiesToNextMilestone === 1 ? "module" : "modules"
                    } to reach ${nextMilestoneTarget} candies!`
                  : "Every finished module drops a new candy in your jar!"}
              </p>
            </div>

            <p className="text-[11px] text-muted-foreground leading-snug">
              Finish every lesson in a module to earn 1 candy in your jar. You can retry quizzes
              anytime—mistakes never take candies away!
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
