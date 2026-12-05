"use client";

import React from "react";
import { CalendarHeart, MapPin, Radio, CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function EventsPage() {
  const { profile, ageGroup, toggleEventRsvp } = useSafeSteps();
  const tCommunity = useTranslations("community");
  const cfg = AGE_CONFIGS[ageGroup];

  return (
    <div className="max-w-3xl space-y-6 pb-8">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">
          {tCommunity("eventsTitle")}
        </h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          {cfg.label} ({cfg.ageRange})
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {profile.events.map((ev) => (
          <Card key={ev.id} className="flex flex-col justify-between shadow-soft">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="default">
                  <Radio className="h-3 w-3" /> {ev.format}
                </Badge>
                {ev.rsvped && (
                  <Badge variant="success">
                    <CheckCircle2 className="h-3 w-3" /> Registered
                  </Badge>
                )}
              </div>
              <CardTitle className="pt-2 text-lg">{ev.title}</CardTitle>
              <CardDescription className="space-y-1 pt-1">
                <span className="flex items-center gap-1.5 text-xs">
                  <CalendarHeart className="h-3.5 w-3.5 text-primary" /> {ev.dateLabel}
                </span>
                <span className="flex items-center gap-1.5 text-xs">
                  <MapPin className="h-3.5 w-3.5 text-secondary" /> {ev.location}
                </span>
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{ev.description}</p>
              <Button
                variant={ev.rsvped ? "outline" : "default"}
                size="sm"
                className="w-full"
                onClick={() => toggleEventRsvp(ev.id)}
              >
                {ev.rsvped ? "Cancel Demo RSVP" : "Reserve Spot (Demo)"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
