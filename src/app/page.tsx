"use client";

import React, { useState } from "react";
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
  Menu,
  X,
} from "lucide-react";
import heroWomenImg from "@assets/image.png";
import littleLearnersImg from "@assets/image copy.png";
import knowYourRightsImg from "@assets/image copy 2.png";
import campusWorkImg from "@assets/image copy 3.png";
import homeFamilyImg from "@assets/image copy 4.png";
import safetySunriseImg from "@assets/image copy 5.png";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { SupportedLanguage } from "@/types/dashboard";
import {
  QuickExitButton,
  QuickExitOverlay,
  useQuickExit,
} from "@/components/landing/QuickExitCover";

type LandingLang = "en" | "om" | "am" | "ti" | "so" | "aa";

interface HeroTranslation {
  h1Before: string;
  h1Highlight: string;
  h1After: string;
  sub: string;
  cta: string;
}

const LANDING_TRANSLATIONS: Record<LandingLang, HeroTranslation> = {
  en: {
    h1Before: "Learn to stay safe. ",
    h1Highlight: "Speak up.",
    h1After: " Get help.",
    sub: "Free, private learning about gender-based violence, your rights and the law, made for children, teens and adults, in your language, online and offline.",
    cta: "Start learning",
  },
  om: {
    h1Before: "Nagaan jiraachuu baradhu. ",
    h1Highlight: "Sagalee kee dhageessisi.",
    h1After: " Gargaarsa argadhu.",
    sub: "Barnoota bilisaa fi dhoksaa, miidhaa saalaa irratti hundaa’e, mirgaa fi seera ilaalchisee, daa’immanii, dargaggootaa fi guddattootaaf.",
    cta: "Barachuu jalqabi",
  },
  am: {
    h1Before: "ደህንነትዎን ይማሩ። ",
    h1Highlight: "ድምጽዎን ያሰሙ።",
    h1After: " እርዳታ ያግኙ።",
    sub: "ስለ ጾታዊ ጥቃት፣ መብቶችና ሕግ ነጻና ግላዊ ትምህርት፣ ለሕጻናት፣ ለታዳጊዎችና ለአዋቂዎች።",
    cta: "መማር ጀምር",
  },
  ti: {
    h1Before: "ውሑስ ምዃን ተማሃሩ። ",
    h1Highlight: "ድምጽኩም ኣስምዑ።",
    h1After: " ሓገዝ ርከቡ።",
    sub: "ብዛዕባ ጾታዊ ጥቕዓት፣ መሰላትን ሕግን ነጻን ብሕታውን ትምህርቲ፣ ንቆልዑ፣ መንእሰያትን ዓበይትን።",
    cta: "ምምሃር ጀምር",
  },
  so: {
    h1Before: "Baro sida aad ammaan u ahaan lahayd. ",
    h1Highlight: "Hadal.",
    h1After: " Hel caawimo.",
    sub: "Waxbarasho bilaash ah oo gaar ah oo ku saabsan rabshadaha jinsiga, xuquuqdaada iyo sharciga, carruurta, dhallinyarada iyo dadka waaweyn.",
    cta: "Bilow waxbarashada",
  },
  aa: {
    h1Before: "Learn to stay safe. ",
    h1Highlight: "Speak up.",
    h1After: " Get help.",
    sub: "Free, private learning about gender-based violence, your rights and the law, made for children, teens and adults, in your language, online and offline.",
    cta: "Start learning",
  },
};

const APP_LANGUAGE_MAP: Partial<Record<LandingLang, SupportedLanguage>> = {
  en: "English",
  om: "Afaan Oromoo",
  am: "Amharic",
  ti: "Tigrinya",
  so: "Somali",
};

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

const FEATURE_CARDS: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: "plum" | "teal" | "amber";
}[] = [
    {
      title: "Works with weak internet",
      description:
        "An AI assistant when you are online, a local knowledge base when you are not, and an SMS/USSD menu for phones with no data.",
      icon: Wifi,
      tone: "plum",
    },
    {
      title: "Your language",
      description: "Afaan Oromoo, Amharic, Afar, Somali, Tigrinya and English.",
      icon: Globe,
      tone: "teal",
    },
    {
      title: "Ask in private",
      description:
        "Ask questions and get answers from verified content, without sharing your name.",
      icon: MessageCircle,
      tone: "amber",
    },
    {
      title: "Safety alerts",
      description:
        "If your answers suggest you may be in danger, a helper you choose is notified.",
      icon: ShieldCheck,
      tone: "plum",
    },
    {
      title: "Accessible to all",
      description:
        "Captions and sign-language video for deaf users, screen-reader support, read-aloud, high contrast and large text.",
      icon: Accessibility,
      tone: "teal",
    },
    {
      title: "Know the law",
      description:
        "Ethiopian rights and laws explained in simple words, with clear steps for how to report.",
      icon: Scale,
      tone: "amber",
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
  const { updateAccessibility } = useSafeSteps();
  const { hiddenMode, activateQuickExit, restoreFromQuickExit } = useQuickExit();
  const [lang, setLang] = useState<LandingLang>("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const heroCopy = LANDING_TRANSLATIONS[lang] ?? LANDING_TRANSLATIONS.en;

  const handleLanguageChange = (next: LandingLang) => {
    setLang(next);
    const mapped = APP_LANGUAGE_MAP[next];
    if (mapped) {
      updateAccessibility({ language: mapped });
    }
  };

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

            <nav aria-label="Main" className="hidden flex-1 flex-wrap gap-1 md:flex md:pl-2">
              {[
                { href: "#paths", label: "Learning paths" },
                { href: "#features", label: "Features" },
                { href: "#safety", label: "Your safety" },
                { href: "#how", label: "How it works" },
                { href: "#community", label: "Community" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-[10px] px-3 py-2 text-[0.95rem] font-medium text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="ml-auto flex flex-wrap items-center gap-2">
              <label htmlFor="landing-lang" className="sr-only">
                Language
              </label>
              <select
                id="landing-lang"
                value={lang}
                onChange={(e) => handleLanguageChange(e.target.value as LandingLang)}
                className="rounded-xl border border-[#ead8e8] bg-white px-3 py-2 text-[0.92rem] text-[#2b1a2e] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
              >
                <option value="en">English</option>
                <option value="om">Afaan Oromoo</option>
                <option value="am">አማርኛ</option>
                <option value="ti">ትግርኛ</option>
                <option value="so">Soomaali</option>
                <option value="aa">Qafar af</option>
              </select>

              <Link
                href="/login"
                className="inline-block rounded-xl border border-[#ead8e8] bg-white px-4 py-2 text-[0.95rem] font-medium text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]/60 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
              >
                Log in
              </Link>

              <Link
                href="/register"
                className="inline-block rounded-xl border border-[#7a2e7e] bg-[#7a2e7e] px-4 py-2 text-[0.95rem] font-semibold text-white no-underline transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
              >
                Register
              </Link>

              <QuickExitButton onClick={activateQuickExit} />

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#ead8e8] bg-white text-[#2b1a2e] md:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              aria-label="Mobile"
              className="flex flex-wrap gap-1 border-t border-[#ead8e8] py-2.5 md:hidden"
            >
              {[
                { href: "#paths", label: "Learning paths" },
                { href: "#features", label: "Features" },
                { href: "#safety", label: "Your safety" },
                { href: "#how", label: "How it works" },
                { href: "#community", label: "Community" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-[10px] px-3 py-1.5 text-sm font-medium text-[#2b1a2e] no-underline hover:bg-[#f1dff0]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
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
                Prevention and awareness · Ethiopia
              </span>
              <h1 className="my-3 text-[clamp(2.1rem,5.2vw,3.4rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#2b1a2e]">
                {heroCopy.h1Before}
                <em className="not-italic text-[#7a2e7e]">{heroCopy.h1Highlight}</em>
                {heroCopy.h1After}
              </h1>
              <p className="max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
                {heroCopy.sub}
              </p>

              <div className="mb-2.5 mt-6 flex flex-wrap gap-3">
                <Link
                  href="/login"
                  className="inline-block rounded-xl border border-[#7a2e7e] bg-[#7a2e7e] px-6 py-3.5 text-[1.05rem] font-semibold text-white no-underline transition-opacity hover:opacity-95"
                >
                  {heroCopy.cta}
                </Link>
                <a
                  href="#safety"
                  className="inline-block rounded-xl border border-[#ead8e8] bg-white px-6 py-3.5 text-[1.05rem] font-medium text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]/60"
                >
                  How we keep you safe
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-[0.9rem] text-[#6a566d]">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-[#7a2e7e]" />
                  Private by design
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wifi className="h-4 w-4 text-[#7a2e7e]" />
                  Works offline
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-[#7a2e7e]" />
                  6 languages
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
              <b className="block text-[3rem] font-extrabold leading-[1.1]">24%</b>
              <p className="mt-1 text-[1rem] text-white/95">
                of women aged 15–49 in Ethiopia have experienced physical violence
              </p>
            </div>
            <div>
              <b className="block text-[3rem] font-extrabold leading-[1.1]">8%</b>
              <p className="mt-1 text-[1rem] text-white/95">
                have experienced sexual violence
              </p>
            </div>
            <div>
              <b className="block text-[3rem] font-extrabold leading-[1.1]">58%</b>
              <p className="mt-1 text-[1rem] text-white/95">
                of those who experienced it told no one and sought no help
              </p>
            </div>
            <small className="col-span-full mt-2 block text-center text-[0.88rem] opacity-85">
              Figures from the hackathon brief, citing the Ethiopian Demographic and Health Survey
              2024–2025. እሷስ is built for the 58% who stay silent.
            </small>
          </div>
        </section>

        {/* Four Learning Paths */}
        <section id="paths" className="py-16">
          <div className="mx-auto max-w-[1120px] px-5 text-center">
            <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
              Four learning paths
            </span>
            <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
              Learning that fits your age and life
            </h2>
            <p className="mx-auto mt-2 max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
              Each path has its own style, stories and lessons, grounded in Ethiopian homes,
              schools, campuses and workplaces.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
              {LEARNING_PATHS.map((path) => (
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
                For everyone
              </span>
              <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
                A community that listens
              </h2>
              <p className="mt-2 max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
                Gender-based violence affects women, girls, men and boys. እሷስ is for the whole
                community, not only for survivors.
              </p>
              <ul className="mt-4 list-none space-y-1 p-0">
                <TickItem>Share experiences and advice anonymously</TickItem>
                <TickItem>Join local learning events and school or campus clubs</TickItem>
                <TickItem>
                  Guides for elders, teachers and religious leaders on how to support a survivor
                </TickItem>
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
              Built for Ethiopia
            </span>
            <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
              Everything you need to learn and get help
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
              {FEATURE_CARDS.map((feat) => (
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
                  Our promise
                </span>
                <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
                  Your safety comes first
                </h2>
                <p className="mt-2 max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
                  No one should be put at risk for learning or asking for help.
                </p>

                <ul className="mt-4 list-none space-y-1 p-0">
                  <TickItem>
                    <b>Quick exit:</b> one button, or press Esc twice, hides this site instantly
                  </TickItem>
                  <TickItem>
                    <b>Guest mode:</b> learn with no ID and no name
                  </TickItem>
                  <TickItem>
                    <b>Hashed identity:</b> IDs are scrambled and never shown
                  </TickItem>
                  <TickItem>
                    <b>You choose your helper:</b> not your family by default
                  </TickItem>
                  <TickItem>
                    <b>No-trace reflections:</b> what you write is not stored on a server
                  </TickItem>
                  <TickItem>
                    <b>Parents see progress only,</b> never private reflections or alerts
                  </TickItem>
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
              Simple to start
            </span>
            <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
              How it works
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                {
                  num: "1",
                  title: "Choose your path",
                  body: "Pick your age group, or let a parent set up each child with their own password.",
                },
                {
                  num: "2",
                  title: "Learn through stories",
                  body: "Short lessons, quizzes and games, in your language, with law explained simply.",
                },
                {
                  num: "3",
                  title: "Get help when needed",
                  body: "Ask the assistant, find where to report, or reach a helper you trust.",
                },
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
              aria-label="Languages"
              className="mt-6 flex flex-wrap justify-center gap-2.5"
            >
              {["Afaan Oromoo", "አማርኛ", "Qafar af", "Soomaali", "ትግርኛ", "English"].map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-[#ead8e8] bg-white px-5 py-2 text-[0.95rem] font-semibold text-[#2b1a2e]"
                >
                  {l}
                </span>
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
              You are not alone. Take the first step.
            </h2>
            <p className="mx-auto mb-5 mt-2 max-w-[34em] text-[1.05rem] opacity-95">
              Free for everyone. If you are in danger right now, go to a safe place and contact the
              police or an adult you trust.
            </p>
            <Link
              href="/login"
              className="inline-block rounded-xl bg-white px-7 py-3.5 text-[1.05rem] font-bold text-[#7a2e7e] no-underline transition-opacity hover:opacity-95"
            >
              Start learning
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
                Learning about gender-based violence, rights and the law for Ethiopia.
              </p>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Explore</h3>
              <div className="mt-2 flex flex-col gap-1 text-sm">
                <a href="#paths" className="text-[#e6c6e4] no-underline hover:underline">
                  Learning paths
                </a>
                <a href="#features" className="text-[#e6c6e4] no-underline hover:underline">
                  Features
                </a>
                <a href="#safety" className="text-[#e6c6e4] no-underline hover:underline">
                  Your safety
                </a>
                <a href="#how" className="text-[#e6c6e4] no-underline hover:underline">
                  How it works
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Need help now?</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e9dcea]/90">
                Go to a safe place and contact the police, a health centre or a trusted adult.
                Verified local helplines will be listed here.
              </p>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Accessibility</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e9dcea]/90">
                Screen-reader and keyboard friendly, captions, read-aloud, high contrast and large
                text.
              </p>
            </div>
          </div>

        </div>
      </footer>

      <QuickExitOverlay visible={hiddenMode} onRestore={restoreFromQuickExit} />
    </div>
  );
}
