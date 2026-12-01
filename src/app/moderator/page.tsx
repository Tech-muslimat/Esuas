"use client";

import React, { useState } from "react";
import { CheckCircle2, Trash2, Lock } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ModeratorDashboardPage() {
  const { allCommunityPostsForModerator, moderatorLogs, moderateCommunityPost } = useSafeSteps();

  const [roleEnabled, setRoleEnabled] = useState(true);
  const [activeTab, setActiveTab] = useState<"pending" | "flagged" | "approved">("pending");
  const [modNotes, setModNotes] = useState<Record<string, string>>({});

  const pendingItems = allCommunityPostsForModerator.filter(
    (item) => item.post.moderationStatus === "pending"
  );
  const flaggedItems = allCommunityPostsForModerator.filter(
    (item) => item.post.moderationStatus === "flagged" || item.post.reported
  );
  const approvedItems = allCommunityPostsForModerator.filter(
    (item) => item.post.moderationStatus === "approved"
  );

  const displayed =
    activeTab === "pending"
      ? pendingItems
      : activeTab === "flagged"
      ? flaggedItems
      : approvedItems;

  return (
    <div className="max-w-4xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Moderator Dashboard
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Review pending and reported posts before public visibility.
          </p>
        </div>
        <Button
          variant={roleEnabled ? "secondary" : "outline"}
          size="sm"
          onClick={() => setRoleEnabled((v) => !v)}
        >
          {roleEnabled ? "Moderator Active" : "Enable Moderator"}
        </Button>
      </div>

      {!roleEnabled ? (
        <Card>
          <CardContent className="p-8 text-center space-y-2">
            <Lock className="h-7 w-7 mx-auto text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Moderator view paused.</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="inline-flex rounded-xl border border-border bg-card p-1 gap-1">
            {(
              [
                { id: "pending", label: `Pending (${pendingItems.length})` },
                { id: "flagged", label: `Reported (${flaggedItems.length})` },
                { id: "approved", label: `Approved (${approvedItems.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-4">
              {displayed.length === 0 ? (
                <Card>
                  <CardContent className="p-6 text-center text-sm text-muted-foreground">
                    No posts in this queue.
                  </CardContent>
                </Card>
              ) : (
                displayed.map(({ ageGroup: grp, post }) => (
                  <Card key={`${grp}-${post.id}`}>
                    <CardContent className="p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold">
                          {post.anonymousAuthor} • {AGE_CONFIGS[grp].label}
                        </span>
                        <Badge>{post.category}</Badge>
                      </div>
                      <p className="text-sm leading-relaxed">{post.content}</p>
                      <Input
                        value={modNotes[post.id] ?? ""}
                        onChange={(e) =>
                          setModNotes((p) => ({ ...p, [post.id]: e.target.value }))
                        }
                        placeholder="Optional decision note..."
                        className="h-8 text-xs"
                      />
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() =>
                            moderateCommunityPost(
                              grp,
                              post.id,
                              "approved",
                              modNotes[post.id] ?? ""
                            )
                          }
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() =>
                            moderateCommunityPost(
                              grp,
                              post.id,
                              "removed",
                              modNotes[post.id] ?? ""
                            )
                          }
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            <Card className="lg:col-span-5">
              <CardHeader className="pb-2.5">
                <CardTitle className="text-base">Activity Log</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 max-h-[380px] overflow-y-auto">
                {moderatorLogs.map((log) => (
                  <div key={log.id} className="rounded-xl bg-muted/40 p-3 text-xs space-y-1">
                    <div className="flex justify-between font-semibold">
                      <span>{log.action}</span>
                      <span className="text-muted-foreground">{log.timestamp}</span>
                    </div>
                    <p className="text-muted-foreground">{log.postExcerpt}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
