"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Flag,
  Heart,
  MessageSquare,
  Send,
  Lock,
  AlertCircle,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { STANDARD_COMMUNITY_CATEGORIES } from "@/stores/safesteps-helpers";
import { CommunityCategory } from "@/types/dashboard";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CommunityPage() {
  const tCommunity = useTranslations("community");
  const {
    profile,
    ageGroup,
    togglePostReaction,
    addCommunityPost,
    addCommunityComment,
    reportCommunityPost,
  } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];

  const [tab, setTab] = useState<"feed" | "compose">("feed");
  const [newPost, setNewPost] = useState("");
  const [category, setCategory] = useState<CommunityCategory>("Healthy Relationships");
  const [activeFilter, setActiveFilter] = useState<CommunityCategory | "All">("All");
  const [submitMsg, setSubmitMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addCommunityPost(category, newPost);
    if (!res.ok) {
      setSubmitMsg({ type: "err", text: res.error ?? "Unable to submit." });
      return;
    }
    setNewPost("");
    setSubmitMsg({
      type: "ok",
      text: "Sent for moderator review before public posting.",
    });
  };

  const approvedPosts = profile.communityPosts.filter((p) => {
    const isApproved = p.moderationStatus === "approved";
    const matchesCat = activeFilter === "All" || p.category === activeFilter;
    return isApproved && matchesCat;
  });

  return (
    <div className="max-w-3xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {tCommunity("title")}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {tCommunity("subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {ageGroup !== "child" && (
            <div className="inline-flex rounded-xl border border-border bg-card p-1 gap-1">
              <button
                type="button"
                onClick={() => setTab("feed")}
                className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  tab === "feed" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                }`}
              >
                Discussions
              </button>
              <button
                type="button"
                onClick={() => setTab("compose")}
                className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  tab === "compose"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                Share Post
              </button>
            </div>
          )}
          {ageGroup !== "child" && (
            <Button variant="outline" size="sm" asChild>
              <Link href="/moderator">Moderator</Link>
            </Button>
          )}
        </div>
      </div>

      {ageGroup === "child" && (
        <Card className="border-eswas-coral/35 dark:border-accent/35 bg-eswas-coralTint/50 dark:bg-accent/15">
          <CardContent className="p-4 flex items-center gap-3 text-xs">
            <Lock className="h-4 w-4 text-eswas-coral shrink-0" />
            <span>
              Protected Read-Only Space for Ages 5–10. Open posting is turned off to keep kids safe.
            </span>
          </CardContent>
        </Card>
      )}

      {tab === "compose" && ageGroup !== "child" ? (
        <Card>
          <CardContent className="p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="font-display text-base font-semibold">
                Share an Anonymous Reflection
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Posts are reviewed before appearing publicly. Never include names or phone numbers.
              </p>
            </div>

            <form onSubmit={handlePublish} className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {STANDARD_COMMUNITY_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      category === cat
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <Input
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Write a helpful question or tip..."
              />

              <div className="flex items-center justify-between gap-2">
                <Button type="button" variant="ghost" size="sm" onClick={() => setTab("feed")}>
                  Back to Feed
                </Button>
                <Button type="submit" size="sm">
                  <Send className="h-3.5 w-3.5" /> Submit for Review
                </Button>
              </div>

              {submitMsg && (
                <p
                  className={`flex items-center gap-1.5 text-xs ${
                    submitMsg.type === "err"
                      ? "text-destructive"
                      : "text-secondary"
                  }`}
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {submitMsg.text}
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="flex flex-wrap gap-1.5">
            {(["All", ...STANDARD_COMMUNITY_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  activeFilter === cat
                    ? "bg-secondary text-secondary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:bg-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {approvedPosts.map((post) => (
              <Card key={post.id}>
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white ${post.avatarColor}`}
                      >
                        {post.anonymousAuthor.slice(0, 2).toUpperCase()}
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{post.anonymousAuthor}</p>
                        <p className="text-[11px] text-muted-foreground">{post.timestamp}</p>
                      </div>
                    </div>
                    <Badge>{post.category}</Badge>
                  </div>

                  <p className="text-sm leading-relaxed">{post.content}</p>

                  <div className="flex items-center justify-between border-t border-border/60 pt-2.5 text-xs text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => togglePostReaction(post.id)}
                        className={`inline-flex items-center gap-1 ${
                          post.userReacted
                            ? "text-eswas-coral font-semibold"
                            : "hover:text-foreground"
                        }`}
                      >
                        <Heart className={`h-3.5 w-3.5 ${post.userReacted ? "fill-current" : ""}`} />
                        {post.reactions}
                      </button>
                      <span className="inline-flex items-center gap-1">
                        <MessageSquare className="h-3.5 w-3.5" />
                        {post.commentCount}
                      </span>
                    </div>

                    {ageGroup !== "child" && (
                      <button
                        type="button"
                        disabled={post.reported}
                        onClick={() => reportCommunityPost(post.id)}
                        className="inline-flex items-center gap-1 hover:text-foreground disabled:opacity-50"
                      >
                        <Flag className="h-3.5 w-3.5" />
                        {post.reported ? "Flagged" : "Report"}
                      </button>
                    )}
                  </div>

                  {post.comments.length > 0 && (
                    <div className="space-y-1.5 rounded-xl bg-muted/40 p-3 text-xs">
                      {post.comments.map((c) => (
                        <p key={c.id}>
                          <strong>{c.author}:</strong> {c.text}
                        </p>
                      ))}
                    </div>
                  )}

                  {ageGroup !== "child" && (
                    <div className="flex gap-2">
                      <Input
                        value={commentDrafts[post.id] ?? ""}
                        onChange={(e) =>
                          setCommentDrafts((p) => ({ ...p, [post.id]: e.target.value }))
                        }
                        placeholder="Add an anonymous reply..."
                        className="h-8 text-xs"
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const txt = commentDrafts[post.id] ?? "";
                          const res = addCommunityComment(post.id, txt);
                          if (res.ok) setCommentDrafts((p) => ({ ...p, [post.id]: "" }));
                        }}
                      >
                        Reply
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
