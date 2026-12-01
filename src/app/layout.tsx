import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { SafeStepsProvider } from "@/hooks/useSafeStepsStore";
import { DashboardShell } from "@/components/layout/DashboardShell";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Safe Steps — Learn. Prevent. Connect.",
  description:
    "Offline-first, AI-powered gender-based violence (GBV) prevention and awareness learning dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${plusJakarta.variable} ${outfit.variable} font-sans`}>
        <SafeStepsProvider>
          <DashboardShell>{children}</DashboardShell>
        </SafeStepsProvider>
      </body>
    </html>
  );
}
