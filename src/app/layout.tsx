import type { Metadata } from "next";
import "./globals.css";
import { SafeStepsProvider } from "@/hooks/useSafeStepsStore";
import { DashboardShell } from "@/components/layout/DashboardShell";

export const metadata: Metadata = {
  title: "እሷስ — Learn. Prevent. Connect.",
  description:
    "Offline-first, multilingual gender-based violence (GBV) prevention and awareness learning dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className="font-sans">
        <SafeStepsProvider>
          <DashboardShell>{children}</DashboardShell>
        </SafeStepsProvider>
      </body>
    </html>
  );
}
