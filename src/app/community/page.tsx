"use client";

import React, { useState } from "react";
import { Flag, Heart, MessageSquare, Send, ShieldCheck } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CommunityPage() {
  const {
    profile,
    ageGroup,
    togglePostReaction,
    addCommunityPost,
    addCommunityComment,
    reportCommunityPost,
  } = useSafeSteps();
  const cfg = AGE_CONFIGS[ageGroup];

  const [newPost, setNewPost] = useState("");
  const [category, setCategory] = useState(
    ageGroup === "child"
      ? "Kindness Corner"
      : ageGroup === "adult"
      ? "Rights Literacy"
      : "Healthy Relationships"
  );
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const categories =
    ageGroup === "child"
      ? ["Kindness Corner", "Story Time", "Safe Helpers"]
      : ageGroup === "adult"
      ? ["Rights Literacy", "Healthy Partnerships", "Community Prevention"]
      : ["Healthy Relationships", "Digital Boundaries", "Peer Pressure"];

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    addCommunityPost(category, newPost);
    setNewPost("");
  };

  return (
    <div className="space-y-6 pb-8 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {cfg.communityTitle}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Isolated to {cfg.label} ({cfg.ageRange}). Posts use generated anonymous handles.
          </p>
        </div>
        <Badge variant="secondary">
          <ShieldCheck className="h-3.5 w-3.5" />
          Demo Moderated Preview
        </Badge>
      </div>

      {/* Create Anonymous Post */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Share an Anonymous Reflection</CardTitle>
          <CardDescription>
            Demo notice: Submissions stay inside your local browser session and are not
            transmitted to a live moderation server.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePublish} className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    category === cat
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share a helpful insight or supportive question anonymously..."
              />
              <Button type="submit">
                <Send className="h-4 w-4" /> Post
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Posts Feed */}
      <div className="space-y-4">
        {profile.communityPosts.map((post) => (
          <Card key={post.id}>
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white ${post.avatarColor}`}
                  >
                    {post.anonymousAuthor.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{post.anonymousAuthor}</p>
                    <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                  </div>
                </div>
                <Badge>{post.category}</Badge>
              </div>

              <p className="text-sm leading-relaxed text-foreground">{post.content}</p>

              <div className="flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => togglePostReaction(post.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition-colors ${
                      post.userReacted
                        ? "bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300 font-semibold"
                        : "hover:bg-muted"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${post.userReacted ? "fill-current" : ""}`} />
                    {post.reactions} Supportive
                  </button>
                  <span className="inline-flex items-center gap-1.5 px-2 py-1">
                    <MessageSquare className="h-4 w-4" />
                    {post.commentCount} Replies
                  </span>
                </div>

                <button
                  type="button"
                  disabled={post.reported}
                  onClick={() => reportCommunityPost(post.id)}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 hover:bg-muted disabled:opacity-60"
                >
                  <Flag className="h-3.5 w-3.5" />
                  {post.reported ? "Flagged for Demo Review" : "Report"}
                </button>
              </div>

              {post.comments.length > 0 && (
                <div className="space-y-2 rounded-xl bg-muted/40 p-3">
                  {post.comments.map((c) => (
                    <div key={c.id} className="text-xs space-y-0.5">
                      <span className="font-semibold text-foreground">{c.author}</span>{" "}
                      <span className="text-muted-foreground">• {c.timestamp}</span>
                      <p className="text-foreground/90">{c.text}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-2 pt-1">
                <Input
                  value={commentDrafts[post.id] ?? ""}
                  onChange={(e) =>
                    setCommentDrafts((p) => ({ ...p, [post.id]: e.target.value }))
                  }
                  placeholder="Write an anonymous supportive reply..."
                  className="h-9 text-xs"
                />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const txt = commentDrafts[post.id] ?? "";
                    if (!txt.trim()) return;
                    addCommunityComment(post.id, txt);
                    setCommentDrafts((p) => ({ ...p, [post.id]: "" }));
                  }}
                >
                  Reply
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
