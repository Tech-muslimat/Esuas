"use client";

import React from "react";
import Link from "next/link";
import { Heart, MessageSquare, ArrowRight } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CommunityPreviewCard() {
  const { profile, ageGroup, togglePostReaction } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];
  const topPost = profile.communityPosts.find((p) => p.moderationStatus === "approved");

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2.5">
        <CardTitle className="text-base">{cfg.communityTitle}</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/community">
            Visit <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </CardHeader>

      <CardContent>
        {topPost ? (
          <div className="rounded-xl bg-muted/35 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">
                {topPost.anonymousAuthor}
              </span>
              <Badge className="text-[10px]">{topPost.category}</Badge>
            </div>
            <p className="text-xs text-foreground/85 leading-relaxed line-clamp-2">
              {topPost.content}
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <button
                type="button"
                onClick={() => togglePostReaction(topPost.id)}
                className={`inline-flex items-center gap-1 ${
                  topPost.userReacted ? "text-rose-600 font-semibold" : "hover:text-foreground"
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${topPost.userReacted ? "fill-current" : ""}`} />
                {topPost.reactions}
              </button>
              <span className="inline-flex items-center gap-1">
                <MessageSquare className="h-3.5 w-3.5" />
                {topPost.commentCount}
              </span>
            </div>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">No posts yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
