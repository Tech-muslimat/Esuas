"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { LOCALE_OPTIONS } from "@/lib/i18n";
import { LocaleCode } from "@/types/dashboard";
import { cn } from "@/lib/utils";

interface LanguageSelectorProps {
  variant?: "select" | "cards";
  className?: string;
  showIcon?: boolean;
}

export function LanguageSelector({
  variant = "select",
  className,
  showIcon = true,
}: LanguageSelectorProps) {
  const { locale, setLocale } = useSafeSteps();
  const t = useTranslations("common");

  if (variant === "cards") {
    return (
      <div
        className={cn("grid grid-cols-2 sm:grid-cols-4 gap-2.5", className)}
        role="radiogroup"
        aria-label={t("selectLanguage")}
      >
        {LOCALE_OPTIONS.map((opt) => {
          const active = locale === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setLocale(opt.code)}
              className={cn(
                "flex flex-col items-start rounded-xl border p-3 text-left transition-all",
                active
                  ? "border-primary bg-primary/10 text-primary shadow-sm"
                  : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/40"
              )}
            >
              <span className="text-sm font-bold leading-snug">{opt.nativeName}</span>
              <span className="text-[11px] text-muted-foreground mt-0.5">
                {opt.englishName}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      {showIcon && (
        <Globe className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
      )}
      <label className="sr-only" htmlFor="safesteps-language-select">
        {t("languageLabel")}
      </label>
      <select
        id="safesteps-language-select"
        aria-label={t("selectLanguage")}
        value={locale}
        onChange={(e) => setLocale(e.target.value as LocaleCode)}
        className="h-9 rounded-xl border border-border bg-card px-2.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {LOCALE_OPTIONS.map((opt) => (
          <option key={opt.code} value={opt.code}>
            {opt.nativeName}
          </option>
        ))}
      </select>
    </div>
  );
}
