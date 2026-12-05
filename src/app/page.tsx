"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Wifi,
  Globe,
  Heart,
  Scale,
  BookOpen,
  Users,
  MessageCircle,
  Accessibility,
  Check,
} from "lucide-react";
import heroWomenImg from "@assets/image.png";
import littleLearnersImg from "@assets/image copy.png";
import knowYourRightsImg from "@assets/image copy 2.png";
import campusWorkImg from "@assets/image copy 3.png";
import homeFamilyImg from "@assets/image copy 4.png";
import safetySunriseImg from "@assets/image copy 5.png";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { LOCALE_OPTIONS } from "@/lib/i18n";
import { LocaleCode } from "@/types/dashboard";
import {
  QuickExitOverlay,
  useQuickExit,
} from "@/components/landing/QuickExitCover";

interface LearningPathCardData {
  age: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  iconTone: "amber" | "plum" | "teal";
  image: StaticImageData;
  imageAlt: string;
}

const LEARNING_PATHS: LearningPathCardData[] = [
  {
    age: "Ages 5–10",
    title: "Little Learners",
    description:
      "An animated guide, stories, songs and games teach body safety, feelings and who to tell, covering every kind of abuse, for girls and boys.",
    ctaLabel: "20 lessons",
    href: "/login?path=child",
    icon: Heart,
    iconTone: "amber",
    image: littleLearnersImg,
    imageAlt: "Teacher reading a storybook to four young children sitting together",
  },
  {
    age: "Ages 11–18",
    title: "Know Your Rights",
    description:
      "Real stories and choose-your-path scenarios on consent, school life, online safety and Ethiopian law.",
    ctaLabel: "20 lessons + media safety",
    href: "/login?path=teen",
    icon: Scale,
    iconTone: "plum",
    image: knowYourRightsImg,
    imageAlt: "Youth seated around a table with open books and the scales of justice",
  },
  {
    age: "Adults 18+ · unmarried",
    title: "Campus and Work",
    description:
      "Consent, harassment, workplace rights, digital safety and how to report and support others.",
    ctaLabel: "20 lessons",
    href: "/login?path=adult-campus",
    icon: BookOpen,
    iconTone: "teal",
    image: campusWorkImg,
    imageAlt: "Two young adults with a book and a laptop under a graduation cap icon",
  },
  {
    age: "Adults 18+ · married",
    title: "Home and Family",
    description:
      "Healthy marriage, recognising abuse, family rights, parenting and a private safety plan.",
    ctaLabel: "20 lessons",
    href: "/login?path=adult-family",
    icon: Users,
    iconTone: "plum",
    image: homeFamilyImg,
    imageAlt: "Smiling Ethiopian family portrait with parents and children",
  },
];

function IconBox({
  icon: Icon,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  tone: "plum" | "teal" | "amber";
}) {
  const toneClass =
    tone === "teal"
      ? "bg-[#e0f3f4] text-[#0e7c86]"
      : tone === "amber"
        ? "bg-[#fde6df] text-[#e8664a]"
        : "bg-[#f1dff0] text-[#7a2e7e]";

  return (
    <div className={`mb-2.5 grid h-12 w-12 place-items-center rounded-[14px] ${toneClass}`}>
      <Icon className="h-5 w-5" />
    </div>
  );
}

function TickItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative flex items-start gap-3 py-1.5 text-[16px] leading-relaxed text-[#2b1a2e]">
      <span
        aria-hidden="true"
        className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e0f3f4] text-[#0e7c86]"
      >
        <Check className="h-3.5 w-3.5 stroke-[3]" />
      </span>
      <span>{children}</span>
    </li>
  );
}

export default function LandingPage() {
  const { locale, setLocale } = useSafeSteps();
  const t = useTranslations("landing");
  const tCommon = useTranslations("common");
  const { hiddenMode, restoreFromQuickExit } = useQuickExit();

  const translatedPaths: LearningPathCardData[] = [
    {
      age: t("paths.kidAge"),
      title: t("paths.kidTitle"),
      description: t("paths.kidDesc"),
      ctaLabel: t("paths.kidCta"),
      href: "/login?path=child",
      icon: Heart,
      iconTone: "amber",
      image: littleLearnersImg,
      imageAlt: LEARNING_PATHS[0].imageAlt,
    },
    {
      age: t("paths.teenAge"),
      title: t("paths.teenTitle"),
      description: t("paths.teenDesc"),
      ctaLabel: t("paths.teenCta"),
      href: "/login?path=teen",
      icon: Scale,
      iconTone: "plum",
      image: knowYourRightsImg,
      imageAlt: LEARNING_PATHS[1].imageAlt,
    },
    {
      age: t("paths.unAge"),
      title: t("paths.unTitle"),
      description: t("paths.unDesc"),
      ctaLabel: t("paths.unCta"),
      href: "/login?path=adult-campus",
      icon: BookOpen,
      iconTone: "teal",
      image: campusWorkImg,
      imageAlt: LEARNING_PATHS[2].imageAlt,
    },
    {
      age: t("paths.marAge"),
      title: t("paths.marTitle"),
      description: t("paths.marDesc"),
      ctaLabel: t("paths.marCta"),
      href: "/login?path=adult-family",
      icon: Users,
      iconTone: "plum",
      image: homeFamilyImg,
      imageAlt: LEARNING_PATHS[3].imageAlt,
    },
  ];

  const translatedFeatures = [
    { title: t("features.f1Title"), description: t("features.f1Desc"), icon: Wifi, tone: "plum" as const },
    { title: t("features.f2Title"), description: t("features.f2Desc"), icon: Globe, tone: "teal" as const },
    { title: t("features.f3Title"), description: t("features.f3Desc"), icon: MessageCircle, tone: "amber" as const },
    { title: t("features.f4Title"), description: t("features.f4Desc"), icon: ShieldCheck, tone: "plum" as const },
    { title: t("features.f5Title"), description: t("features.f5Desc"), icon: Accessibility, tone: "teal" as const },
    { title: t("features.f6Title"), description: t("features.f6Desc"), icon: Scale, tone: "amber" as const },
  ];

  return (
    <div className="min-h-screen bg-[#fdf8fc] text-[#2b1a2e] antialiased selection:bg-[#f1dff0] selection:text-[#7a2e7e]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[99] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#2b1a2e] focus:shadow"
      >
        Skip to content
      </a>

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#ead8e8] bg-[#fdf8fc]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="flex flex-wrap items-center gap-2.5 py-2.5">
            <a
              href="#top"
              aria-label="እሷስ home"
              className="flex items-center gap-2 text-[1.2rem] font-extrabold tracking-tight text-[#7a2e7e] no-underline"
            >
              <ShieldCheck className="h-7 w-7 stroke-[2.2]" />
              <span>እሷስ</span>
            </a>

            <div className="ml-auto flex flex-wrap items-center gap-2">
              <label htmlFor="landing-lang" className="sr-only">
                {tCommon("languageLabel")}
              </label>
              <select
                id="landing-lang"
                aria-label={tCommon("selectLanguage")}
                value={locale}
                onChange={(e) => setLocale(e.target.value as LocaleCode)}
                className="rounded-xl border border-[#ead8e8] bg-white px-3 py-2 text-[0.92rem] font-medium text-[#2b1a2e] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
              >
                {LOCALE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.nativeName}
                  </option>
                ))}
              </select>

              <Link
                href="/login"
                className="inline-flex items-center rounded-xl border border-[#7a2e7e] bg-[#7a2e7e] px-4 py-2 text-[0.95rem] font-semibold text-white no-underline transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
              >
                {tCommon("quickStart")}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section
          id="top"
          className="bg-gradient-to-b from-[#f6e9f4] to-[#fdf8fc] pb-8 pt-12"
        >
          <div className="mx-auto grid max-w-[1120px] items-center gap-8 px-5 md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
                {t("hero.pill")}
              </span>
              <h1 className="my-3 text-[clamp(2.1rem,5.2vw,3.4rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#2b1a2e]">
                {t("hero.h1Before")}
                <em className="not-italic text-[#7a2e7e]">{t("hero.h1Highlight")}</em>
                {t("hero.h1After")}
              </h1>
              <p className="max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
                {t("hero.sub")}
              </p>

              <div className="mb-2.5 mt-6 flex flex-wrap gap-3">
                <Link
                  href="/login"
                  className="inline-block rounded-xl border border-[#7a2e7e] bg-[#7a2e7e] px-6 py-3.5 text-[1.05rem] font-semibold text-white no-underline transition-opacity hover:opacity-95"
                >
                  {t("hero.ctaPrimary")}
                </Link>
                <a
                  href="#safety"
                  className="inline-block rounded-xl border border-[#ead8e8] bg-white px-6 py-3.5 text-[1.05rem] font-medium text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]/60"
                >
                  {t("hero.ctaSecondary")}
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-[0.9rem] text-[#6a566d]">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-[#7a2e7e]" />
                  {t("hero.trustPrivate")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wifi className="h-4 w-4 text-[#7a2e7e]" />
                  {t("hero.trustOffline")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-[#7a2e7e]" />
                  {t("hero.trustLanguages")}
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-[#ead8e8] bg-white/70 p-2 shadow-sm">
              <Image
                src={heroWomenImg}
                alt="Illustration of seven women of different backgrounds standing together"
                priority
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </section>

        {/* Statistics Band */}
        <section aria-label="Why this matters" className="bg-[#7a2e7e] py-9 text-white">
          <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-5 px-5 text-center sm:grid-cols-3">
            <div>
              <b className="block text-[3rem] font-extrabold leading-[1.1]">{t("stats.stat1Value")}</b>
              <p className="mt-1 text-[1rem] text-white/95">{t("stats.stat1Text")}</p>
            </div>
            <div>
              <b className="block text-[3rem] font-extrabold leading-[1.1]">{t("stats.stat2Value")}</b>
              <p className="mt-1 text-[1rem] text-white/95">{t("stats.stat2Text")}</p>
            </div>
            <div>
              <b className="block text-[3rem] font-extrabold leading-[1.1]">{t("stats.stat3Value")}</b>
              <p className="mt-1 text-[1rem] text-white/95">{t("stats.stat3Text")}</p>
            </div>
            <small className="col-span-full mt-2 block text-center text-[0.88rem] opacity-85">
              {t("stats.footnote")}
            </small>
          </div>
        </section>

        {/* Four Learning Paths */}
        <section id="paths" className="py-16">
          <div className="mx-auto max-w-[1120px] px-5 text-center">
            <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
              {t("paths.pill")}
            </span>
            <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
              {t("paths.title")}
            </h2>
            <p className="mx-auto mt-2 max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
              {t("paths.subtitle")}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
              {translatedPaths.map((path) => (
                <div
                  key={path.title}
                  className="flex flex-col justify-between rounded-[20px] border border-[#ead8e8] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(122,46,126,0.12)]"
                >
                  <div>
                    <div className="mb-4 overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc]">
                      <Image
                        src={path.image}
                        alt={path.imageAlt}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                    <IconBox icon={path.icon} tone={path.iconTone} />
                    <div className="text-[0.8rem] font-bold uppercase tracking-[0.06em] text-[#0e7c86]">
                      {path.age}
                    </div>
                    <h3 className="mt-1 text-[1.2rem] font-bold text-[#2b1a2e]">{path.title}</h3>
                    <p className="mb-4 mt-1.5 text-[0.96rem] leading-relaxed text-[#6a566d]">
                      {path.description}
                    </p>
                  </div>
                  <Link
                    href={path.href}
                    className="inline-block w-fit rounded-xl border border-[#ead8e8] bg-white px-4 py-2 text-[0.92rem] font-semibold text-[#2b1a2e] no-underline transition-colors hover:border-[#7a2e7e] hover:bg-[#f1dff0]/60"
                  >
                    {path.ctaLabel}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community */}
        <section id="community" className="bg-[#f6e9f4] py-16">
          <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-5 md:grid-cols-2">
            <div>
              <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
                {t("community.pill")}
              </span>
              <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
                {t("community.title")}
              </h2>
              <p className="mt-2 max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
                {t("community.subtitle")}
              </p>
              <ul className="mt-4 list-none space-y-1 p-0">
                <TickItem>{t("community.point1")}</TickItem>
                <TickItem>{t("community.point2")}</TickItem>
                <TickItem>{t("community.point3")}</TickItem>
              </ul>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#ead8e8] bg-white p-2 shadow-sm">
              <Image
                src={homeFamilyImg}
                alt="Illustration of a diverse Ethiopian family of different ages standing together"
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-16">
          <div className="mx-auto max-w-[1120px] px-5 text-center">
            <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
              {t("features.pill")}
            </span>
            <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
              {t("features.title")}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
              {translatedFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-[20px] border border-[#ead8e8] bg-white p-5"
                >
                  <IconBox icon={feat.icon} tone={feat.tone} />
                  <h3 className="text-[1.15rem] font-bold text-[#2b1a2e]">{feat.title}</h3>
                  <p className="mt-1.5 text-[0.97rem] leading-relaxed text-[#6a566d]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Safety */}
        <section id="safety" className="bg-[#f6e9f4] py-16">
          <div className="mx-auto max-w-[1120px] px-5">
            <div className="grid items-center gap-10 rounded-[24px] border-2 border-[#f1dff0] bg-white p-7 sm:p-9 md:grid-cols-2">
              <div>
                <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
                  {t("safety.pill")}
                </span>
                <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
                  {t("safety.title")}
                </h2>
                <p className="mt-2 max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
                  {t("safety.subtitle")}
                </p>

                <ul className="mt-4 list-none space-y-1 p-0">
                  <TickItem>{t("safety.p1")}</TickItem>
                  <TickItem>{t("safety.p2")}</TickItem>
                  <TickItem>{t("safety.p3")}</TickItem>
                  <TickItem>{t("safety.p4")}</TickItem>
                </ul>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc] p-2">
                <Image
                  src={safetySunriseImg}
                  alt="Illustration of five women standing arm in arm facing a rising sun"
                  className="h-auto w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how" className="py-16">
          <div className="mx-auto max-w-[1120px] px-5 text-center">
            <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
              {t("how.pill")}
            </span>
            <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
              {t("how.title")}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                { num: "1", title: t("how.s1Title"), body: t("how.s1Desc") },
                { num: "2", title: t("how.s2Title"), body: t("how.s2Desc") },
                { num: "3", title: t("how.s3Title"), body: t("how.s3Desc") },
              ].map((step) => (
                <div key={step.num} className="p-3 text-center">
                  <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#7a2e7e] text-lg font-extrabold text-white">
                    {step.num}
                  </div>
                  <h3 className="text-[1.15rem] font-bold text-[#2b1a2e]">{step.title}</h3>
                  <p className="mt-1.5 text-[0.97rem] leading-relaxed text-[#6a566d]">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>

            <div
              aria-label={tCommon("languageLabel")}
              className="mt-6 flex flex-wrap justify-center gap-2.5"
            >
              {LOCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLocale(opt.code)}
                  className={`rounded-full border px-5 py-2 text-[0.95rem] font-semibold transition-colors ${
                    locale === opt.code
                      ? "border-[#7a2e7e] bg-[#7a2e7e] text-white"
                      : "border-[#ead8e8] bg-white text-[#2b1a2e] hover:border-[#7a2e7e]"
                  }`}
                >
                  {opt.nativeName}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-[1120px] px-5">
          <div className="rounded-[28px] bg-gradient-to-br from-[#7a2e7e] to-[#9b3f8f] px-7 py-12 text-center text-white">
            <div className="mx-auto mb-4 max-w-[420px] overflow-hidden rounded-2xl bg-white p-2.5 shadow-md">
              <Image
                src={safetySunriseImg}
                alt="Illustration of five women holding each other together under a rising sun"
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>
            <h2 className="text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2]">
              {t("finalCta.title")}
            </h2>
            <p className="mx-auto mb-5 mt-2 max-w-[34em] text-[1.05rem] opacity-95">
              {t("finalCta.subtitle")}
            </p>
            <Link
              href="/login"
              className="inline-block rounded-xl bg-white px-7 py-3.5 text-[1.05rem] font-bold text-[#7a2e7e] no-underline transition-opacity hover:opacity-95"
            >
              {t("finalCta.button")}
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-[#2b1a2e] pb-6 pt-10 text-[#e9dcea]">
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-base font-bold text-white">እሷስ</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e9dcea]/90">
                {t("footer.about")}
              </p>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{t("footer.explore")}</h3>
              <div className="mt-2 flex flex-col gap-1 text-sm">
                <a href="#paths" className="text-[#e6c6e4] no-underline hover:underline">
                  {t("nav.paths")}
                </a>
                <a href="#features" className="text-[#e6c6e4] no-underline hover:underline">
                  {t("nav.features")}
                </a>
                <a href="#safety" className="text-[#e6c6e4] no-underline hover:underline">
                  {t("nav.safety")}
                </a>
                <a href="#how" className="text-[#e6c6e4] no-underline hover:underline">
                  {t("nav.how")}
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{t("footer.helpTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e9dcea]/90">
                {t("footer.helpText")}
              </p>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{t("footer.a11yTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e9dcea]/90">
                {t("footer.a11yText")}
              </p>
            </div>
          </div>
          <p className="mt-8 border-t border-white/10 pt-4 text-xs text-[#e9dcea]/75">
            {t("footer.disclaimer")}
          </p>
        </div>
      </footer>

      <QuickExitOverlay visible={hiddenMode} onRestore={restoreFromQuickExit} />
    </div>
  );
}
