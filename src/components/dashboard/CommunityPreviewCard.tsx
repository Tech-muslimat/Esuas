"use client";

import React from "react";
import Link from "next/link";
import { Heart, MessageSquare, Flag, ArrowRight, Shield } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CommunityPreviewCard() {
  const { profile, ageGroup, togglePostReaction, reportCommunityPost } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-3">
        <div>
          <CardTitle className="text-base">{cfg.communityTitle}</CardTitle>
          <CardDescription>
            Anonymous, age-isolated demo discussions
          </CardDescription>
        </div>
        <Badge variant="outline" className="text-[10px]">
          <Shield className="h-3 w-3 text-teal-600" />
          Demo Feed
        </Badge>
      </CardHeader>

      <CardContent className="space-y-3">
        {profile.communityPosts.slice(0, 2).map((post) => (
          <div
            key={post.id}
            className="rounded-2xl border border-border/80 bg-muted/30 p-3.5 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${post.avatarColor}`}
                >
                  {post.anonymousAuthor.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-foreground">
                    {post.anonymousAuthor}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{post.timestamp}</p>
                </div>
              </div>
              <Badge variant="default" className="text-[10px]">
                {post.category}
              </Badge>
            </div>

            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
              {post.content}
            </p>

            <div className="flex items-center justify-between pt-1 border-t border-border/50 text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => togglePostReaction(post.id)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 transition-colors ${
                    post.userReacted
                      ? "bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300 font-semibold"
                      : "hover:bg-muted"
                  }`}
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${post.userReacted ? "fill-current" : ""}`}
                  />
                  {post.reactions}
                </button>
                <Link
                  href="/community"
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 hover:bg-muted"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  {post.commentCount}
                </Link>
              </div>

              <button
                type="button"
                disabled={post.reported}
                onClick={() => reportCommunityPost(post.id)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] hover:bg-muted disabled:opacity-60"
                title="Flag post for demo moderation review"
              >
                <Flag className="h-3 w-3" />
                {post.reported ? "Flagged (Demo)" : "Report"}
              </button>
            </div>
          </div>
        ))}

        <div className="pt-1 flex items-center justify-between gap-2">
          <p className="text-[10px] text-muted-foreground">
            Moderation actions are simulated locally in this demo.
          </p>
          <Button variant="outline" size="sm" asChild>
            <Link href="/community">
              Visit Community
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
