"use client";

import React from "react";
import { BarChart3, Users, CheckCircle2, AlertTriangle, Lock } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { getFamilyClubMessages } from "@/lib/i18n";
import { SafetyTopicFlag } from "@/types/dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const TOPIC_LABELS: Record<SafetyTopicFlag, string> = {
  unsafe_secrets: "Keeping unsafe secrets from parents",
  body_autonomy: "Body autonomy & safe greetings",
  saying_no: "Saying 'No!' to unsafe requests",
  respect_protector: "Respect & being a protector",
};

export default function AdminAggregateDashboardPage() {
  const { accessibility, missedTopicCounts, familyMissions } = useSafeSteps();
  const fc = getFamilyClubMessages(accessibility.language);

  const completedMissionsCount = familyMissions.filter((m) => m.completed).length;

  // Anonymous aggregate demo totals (combined with live session topic tallies)
  const totalFamilies = 42;
  const levelStats = [
    { level: 1, title: "My body belongs to me", completions: 38, total: totalFamilies },
    { level: 2, title: "Safe & unsafe secrets / saying no", completions: 29, total: totalFamilies },
    { level: 3, title: "Respect & being a protector", completions: 19, total: totalFamilies },
  ];

  const sortedMissed = (Object.entries(missedTopicCounts) as [SafetyTopicFlag, number][])
    .sort((a, b) => b[1] - a[1]);

  return (
    <div className="max-w-4xl space-y-6 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {fc.admin.title}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">{fc.admin.subtitle}</p>
        </div>
        <Badge variant="outline">
          <Lock className="h-3 w-3 text-secondary" />
          Demo • Anonymous Aggregates Only
        </Badge>
      </div>

      {/* Top Aggregate Metrics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{fc.admin.totalFamilies}</p>
              <p className="font-display text-2xl font-bold mt-1">{totalFamilies}</p>
            </div>
            <Users className="h-6 w-6 text-primary" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Level 1–3 Completions</p>
              <p className="font-display text-2xl font-bold mt-1">86</p>
            </div>
            <CheckCircle2 className="h-6 w-6 text-secondary" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Weekly Missions Done (Session)</p>
              <p className="font-display text-2xl font-bold mt-1">{completedMissionsCount}</p>
            </div>
            <BarChart3 className="h-6 w-6 text-eswas-coral" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 items-start">
        {/* Completions per Level */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{fc.admin.levelCompletions}</CardTitle>
            <CardDescription>Aggregate progress across participating families</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {levelStats.map((item) => {
              const pct = Math.round((item.completions / item.total) * 100);
              return (
                <div key={item.level} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span>
                      Level {item.level}: {item.title}
                    </span>
                    <span className="text-muted-foreground">
                      {item.completions}/{item.total} ({pct}%)
                    </span>
                  </div>
                  <Progress value={pct} />
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Most-Missed Safety Topics */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-eswas-coral" />
              {fc.admin.mostMissed}
            </CardTitle>
            <CardDescription>
              Helps educators spot which concepts need extra community focus
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {sortedMissed.map(([topic, count]) => (
              <div
                key={topic}
                className="flex items-center justify-between rounded-xl border border-border p-3 text-xs sm:text-sm"
              >
                <span className="font-medium">{TOPIC_LABELS[topic]}</span>
                <Badge variant="amber">{count} misses</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Next Steps (Explicitly Not Built Yet) */}
      <Card className="bg-muted/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Next Steps (Planned Beyond MVP)</CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          <ul className="list-disc list-inside space-y-1">
            <li>Premium 1-to-1 educator coaching sessions</li>
            <li>Family rewards store</li>
            <li>Expanded story packs in Somali, Tigrinya, and Arabic</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
