import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary/10 text-primary dark:bg-primary/20",
        secondary: "border-transparent bg-secondary/12 text-secondary dark:bg-secondary/20",
        amber:
          "border-eswas-coral/30 bg-eswas-coralTint text-[#9b311b] dark:border-accent/40 dark:bg-accent/20 dark:text-[#ffb4a2]",
        outline: "border-border text-muted-foreground",
        success:
          "border-secondary/25 bg-eswas-tealTint text-secondary dark:border-secondary/35 dark:bg-secondary/20 dark:text-[#7ee2ec]",
        destructive:
          "border-destructive/25 bg-destructive/10 text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
