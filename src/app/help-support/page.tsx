"use client";

import React, { useState } from "react";
import { EyeOff, Eye, CheckCircle2, Lock, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { VoluntarySupportRequest } from "@/types/dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function HelpSupportPage() {
  const { profile, submitVoluntarySupportRequest } = useSafeSteps();
  const tSupport = useTranslations("support");
  const tCommon = useTranslations("common");
  const [hidden, setHidden] = useState(false);
  const [topic, setTopic] = useState("Trusted support directory question");
  const [channel, setChannel] =
    useState<VoluntarySupportRequest["preferredChannel"]>("Discreet In-App Guide");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    submitVoluntarySupportRequest(topic, channel, note);
    setNote("");
    setSaved(true);
  };

  return (
    <div className="max-w-3xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">{tSupport("helpTitle")}</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {tSupport("helpSubtitle")}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setHidden((p) => !p)}>
          {hidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {hidden ? tCommon("open") : tCommon("close")}
        </Button>
      </div>

      {hidden ? (
        <Card>
          <CardContent className="p-8 text-center space-y-2">
            <Lock className="h-7 w-7 mx-auto text-muted-foreground" />
            <p className="font-semibold">Support details hidden for privacy.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {profile.supportResources.map((res) => (
            <Card key={res.id}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{res.name}</CardTitle>
                  <Badge variant={res.isVerificationNotice ? "amber" : "secondary"}>
                    {res.role}
                  </Badge>
                </div>
                <CardDescription className="pt-1">{res.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-xl bg-muted/40 px-3.5 py-2.5 text-xs sm:text-sm font-medium flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" />
                  <span>{res.contactLabel}</span>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Voluntary Guidance Request (Demo)</CardTitle>
              <CardDescription>
                Save a private checklist note locally—optional and learner-initiated.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <form onSubmit={handleRequest} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="h-10 rounded-xl border border-input bg-background px-3 text-xs sm:text-sm"
                  >
                    <option>Trusted support directory question</option>
                    <option>Public hospital One-Stop Center guide</option>
                    <option>Rights &amp; legal literacy</option>
                  </select>
                  <select
                    value={channel}
                    onChange={(e) =>
                      setChannel(e.target.value as VoluntarySupportRequest["preferredChannel"])
                    }
                    className="h-10 rounded-xl border border-input bg-background px-3 text-xs sm:text-sm"
                  >
                    <option value="Discreet In-App Guide">Discreet In-App Guide</option>
                    <option value="Community Referral Desk (Demo)">
                      Community Referral Desk (Demo)
                    </option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <Input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note..."
                  />
                  <Button type="submit" size="sm">
                    <Send className="h-3.5 w-3.5" /> Save
                  </Button>
                </div>
                {saved && (
                  <p className="text-xs text-teal-700 dark:text-teal-300">
                    Saved locally to your voluntary request list.
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
