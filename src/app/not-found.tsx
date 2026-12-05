import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
        <ShieldAlert className="h-7 w-7" />
      </div>
      <h2 className="font-display text-2xl font-bold">Page Not Found</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-md">
        The እሷስ page you requested could not be found. Return to your dashboard overview.
      </p>
      <Button className="mt-6" asChild>
        <Link href="/dashboard">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </Button>
    </div>
  );
}
