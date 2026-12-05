"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ExtrasDisabledNotice({ featureName }: { featureName: string }) {
  return (
    <Card className="max-w-lg mx-auto mt-8">
      <CardContent className="p-6 space-y-3 text-center">
        <Info className="h-7 w-7 mx-auto text-primary" />
        <h2 className="font-display text-lg font-bold">{featureName} is Hidden</h2>
        <p className="text-sm text-muted-foreground">
          The app is currently focused on the core Family Club journey. Set{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
            NEXT_PUBLIC_SHOW_EXTRAS=true
          </code>{" "}
          to restore secondary features.
        </p>
        <Button asChild size="sm">
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" /> Back to Family Club
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
