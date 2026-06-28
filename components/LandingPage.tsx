"use client";

import React, { useState, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import CardSwap, { Card } from "./CardSwap";
import {
  BookOpen,
  Users,
  Tv,
  Library,
  ChevronDown,
  Smartphone,
  Shield,
  Layers,
  Sparkles,
  Search,
  Settings,
  HelpCircle,
  Lock,
  Volume2,
  Clock,
  Compass,
  ArrowRight,
  Globe,
  Check
} from "lucide-react";

export default function LandingPage() {
  const { t, locale, dir, setLocale } = useLanguage();
  
  // Custom translation helper with inline fallbacks for the new landing page copy
  const trans = (key: string, defaults: { en: string; ar: string; cop: string }) => {
    const val = t(key);
    if (val === key) {
      if (locale.startsWith("ar")) return defaults.ar;
      if (locale.startsWith("cop")) return defaults.cop;
      return defaults.en;
    }
    return val;
  };

  // State vectors for interactive sections
  const [activeSubNav, setActiveSubNav] = useState("overview");
  const [pricingTab, setPricingTab] = useState("individuals");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [privacySlider, setPrivacySlider] = useState(true);

  // Agpeya dynamic interactive mockup states (Pristine light pastel themes)
  const [selectedAgpeyaHour, setSelectedAgpeyaHour] = useState(1); // 3rd Hour (Terce) by default

  const agpeyaHours = [
    {
      hour: "1st",
      title: { en: "Prime (Sunrise)", ar: "باكر (الشروق)", cop: "ⲧⲟⲩⲁⲛⲓ ⲛ̀ⲛⲁⲩ" },
      theme: "from-amber-200 via-orange-100 to-sky-50",
      themeDark: "text-[#D4AF37]",
      psalm: {
        en: "The Lord is my light and my salvation; whom shall I fear?",
        ar: "الرب نوري وخلاصي، ممن أخاف؟",
        cop: "Ⲫϭⲟⲓⲥ ⲡⲉ ⲡⲁⲟⲩⲱⲓⲛⲓ ⲛⲉⲙ ⲡⲁⲥⲱⲧⲏⲣ"
      }
    },
    {
      hour: "3rd",
      title: { en: "Terce (9:00 AM)", ar: "الثالثة (٩ صباحاً)", cop: "ⲧⲥⲁϣϥⲧ ⲛ̀ⲛⲁⲩ" },
      theme: "from-sky-200 via-blue-50 to-white",
      themeDark: "text-[#001F3F]",
      psalm: {
        en: "Your good Spirit shall lead me in the land of righteousness.",
        ar: "روحك الصالح يهديني في أرض مستقيمة.",
        cop: "Ⲡⲉⲕⲡⲛⲉⲩⲙⲁ ⲉⲑⲟⲩⲁⲃ ⲉϥⲉ̀ϭⲓⲙⲱⲓⲧ ϩⲓ ⲡⲓⲕⲁϩⲓ ⲛ̀ⲧⲉ ⲧⲙⲉⲑⲙⲏⲓ"
      }
    },
    {
      hour: "6th",
      title: { en: "Sext (12:00 PM)", ar: "السادسة (١٢ ظهراً)", cop: "ⲧⲥⲟ ⲛ̀ⲛⲁⲩ" },
      theme: "from-blue-200 via-sky-50 to-slate-50",
      themeDark: "text-[#001F3F]",
      psalm: {
        en: "He who dwells in the secret place of the Most High shall abide.",
        ar: "الساكن في عون العلي يبيت في ظل إله السماء.",
        cop: "Ⲫⲏ ⲉⲧϣⲟⲡ ϧⲉⲛ ⲧⲃⲟⲏⲑⲓⲁ ⲛ̀ⲧⲉ Ⲫⲏ ⲉⲧϭⲟⲥⲓ"
      }
    },
    {
      hour: "9th",
      title: { en: "Nones (3:00 PM)", ar: "التاسعة (٣ عصراً)", cop: "ⲧⲯⲓⲧ ⲛ̀ⲛⲁⲩ" },
      theme: "from-amber-100 via-amber-50 to-white",
      themeDark: "text-amber-700",
      psalm: {
        en: "Let my cry come before You, O Lord; give me understanding.",
        ar: "لتدخل طلبتي إلى حضرتك يا رب، كقولك فهمني.",
        cop: "Ⲙⲁⲣⲉ ⲡⲁⲧⲱⲃϩ ϧⲱⲛⲧ ⲙ̀ⲡⲉⲕⲙ̀ⲑⲟ Ⲡϭⲟⲓⲥ"
      }
    },
    {
      hour: "11th",
      title: { en: "Vespers (Sunset)", ar: "الغروب (السادسة مساءً)", cop: "ⲧⲓⲁⲥⲡⲓ ⲛ̀ϩⲁⲛⲁⲩ" },
      theme: "from-rose-100 via-purple-100 to-slate-100",
      themeDark: "text-rose-700",
      psalm: {
        en: "I lifted up my eyes to the hills, from whence comes my help.",
        ar: "رفعت عيني إلى الجبال، من حيث يأتي عوني.",
        cop: "Ⲁⲓϥⲁⲓ ⲛ̀ⲛⲁⲃⲁⲗ ⲉ̀ⲡ̀ϣⲱⲓ ⲉ̀ⲛⲓⲧⲱⲟⲩ"
      }
    },
    {
      hour: "12th",
      title: { en: "Compline (Dusk)", ar: "النوم (التاسعة مساءً)", cop: "ⲧⲥⲛⲁⲩ ⲛ̀ϩⲁⲛⲁⲩ" },
      theme: "from-slate-100 via-slate-200 to-slate-300",
      themeDark: "text-slate-800",
      psalm: {
        en: "Out of the depths I have cried to You, O Lord.",
        ar: "من الأعماق صرخت إليك يا رب. يا رب استمع صوتي.",
        cop: "Ⲉⲃⲟⲗ ϧⲉⲛ ⲛⲓ̀ϣⲱⲕ ⲁⲓⲱϣ ⲉ̀ⲡ̀ϣⲱⲓ ⲟⲩⲃⲏⲕ Ⲡϭⲟⲓⲥ"
      }
    }
  ];

  // Section references for scroll sync
  const overviewRef = useRef<HTMLElement>(null);
  const liturgicalRef = useRef<HTMLElement>(null);
  const parishRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);

  const scrollToSection = (sectionId: string, ref: React.RefObject<HTMLElement | null>) => {
    setActiveSubNav(sectionId);
    if (ref.current) {
      const offset = 120; // accounting for double sticky header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = ref.current.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Keyboard navigation for language dropdown
  const handleDropdownKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setLangDropdownOpen(false);
  };

  return (
    <div 
      className="min-h-screen bg-[#F8F9FA] text-slate-800 selection:bg-[#D4AF37]/30 selection:text-slate-900 overflow-x-hidden font-sans"
      dir={dir}
    >
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:start-4 focus:z-50 focus:bg-[#001F3F] focus:text-white focus:px-4 focus:py-2 focus:rounded-xl focus:font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white"
      >
        Skip to main content
      </a>

      {/* 1. PREMIUM HEADER & FLOATING NAVIGATION BAR */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Logo container */}
          <div className="flex items-center gap-3">
            <a 
              href="#" 
              aria-label="Politia Home"
              className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-lg p-1"
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#D4AF37] to-amber-600 shadow-lg shadow-[#D4AF37]/10">
                {/* Interwoven Cross & Dove inline SVG */}
                <svg className="h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20M5 9h14M8 14c2-2 6-2 8 0" />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-[-0.28px] text-slate-900 font-sans">
                POLITIA
              </span>
            </a>
          </div>

          {/* Center navigation links */}
          <nav 
            className="hidden md:flex items-center gap-8 text-[13px] font-medium text-slate-600"
            aria-label="Primary Navigation"
          >
            <a href="#liturgical-life" className="hover:text-slate-950 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] rounded px-1.5 py-0.5">
              {trans("nav.liturgical", { en: "Liturgical Life", ar: "الحياة الطقسية", cop: "ⲡⲓⲱⲛϧ ⲛ̀ⲗⲓⲧⲟⲩⲣⲅⲓⲁ" })}
            </a>
            <a href="#community-portal" className="hover:text-slate-950 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] rounded px-1.5 py-0.5">
              {trans("nav.community", { en: "Community Portal", ar: "بوابة المجتمع", cop: "ⲡⲓⲙⲱⲓⲧ ⲛ̀ⲕⲟⲓⲛⲱⲛⲓⲁ" })}
            </a>
            <a href="#media-broadcast" className="hover:text-slate-950 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] rounded px-1.5 py-0.5">
              {trans("nav.media", { en: "Media & Broadcast", ar: "البث المباشر", cop: "ⲡⲓⲥⲱϥ ⲛ̀ⲥⲏⲙⲓ" })}
            </a>
            <a href="#patristic-studies" className="hover:text-slate-950 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] rounded px-1.5 py-0.5">
              {trans("nav.studies", { en: "Patristic Studies", ar: "الدراسات الآبائية", cop: "ⲛⲓⲥ̀ⲃⲱ ⲛ̀ⲓⲟϯ" })}
            </a>
          </nav>

          {/* Right actions container */}
          <div className="flex items-center gap-4">
            {/* Language Selector Trigger */}
            <div className="relative" onKeyDown={handleDropdownKeyDown}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                {...{ "aria-expanded": langDropdownOpen ? "true" : "false" }}
                aria-haspopup="listbox"
                aria-label="Change Language"
                className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] transition-all duration-200"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="uppercase">{locale}</span>
                <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${langDropdownOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>

              {langDropdownOpen && (
                <ul 
                  role="listbox"
                  aria-label="Select Language"
                  className="absolute end-0 mt-2 w-32 rounded-xl border border-slate-200 bg-white p-1 shadow-xl z-50 focus:outline-none"
                >
                  <li role="none">
                    <button
                      role="option"
                      {...{ "aria-selected": locale === "en" ? "true" : "false" }}
                      onClick={() => { setLocale("en"); setLangDropdownOpen(false); }}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F]"
                    >
                      <span>English</span>
                      {locale === "en" && <Check className="h-3 w-3 text-[#001F3F]" aria-hidden="true" />}
                    </button>
                  </li>
                  <li role="none">
                    <button
                      role="option"
                      {...{ "aria-selected": locale === "ar" ? "true" : "false" }}
                      onClick={() => { setLocale("ar"); setLangDropdownOpen(false); }}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F]"
                    >
                      <span>العربية</span>
                      {locale === "ar" && <Check className="h-3 w-3 text-[#001F3F]" aria-hidden="true" />}
                    </button>
                  </li>
                  <li role="none">
                    <button
                      role="option"
                      {...{ "aria-selected": locale === "cop" ? "true" : "false" }}
                      onClick={() => { setLocale("cop"); setLangDropdownOpen(false); }}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F]"
                    >
                      <span>Ϯⲁⲥⲡⲓ</span>
                      {locale === "cop" && <Check className="h-3 w-3 text-[#001F3F]" aria-hidden="true" />}
                    </button>
                  </li>
                </ul>
              )}
            </div>

            {/* Portal Action */}
            <a 
              href="#portal"
              className="rounded-full bg-[#001F3F] text-white hover:bg-[#001F3F]/90 px-4 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              {trans("hero.cta_online", { en: "Enter Portal", ar: "دخول البوابة", cop: "ⲃⲱⲕ ⲉ̀ϧⲟⲩⲛ" })}
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* 2. DIVINE HERO SECTION (Light Parchment to Pure White) */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F8F9FA] to-[#FFFFFF] py-20 lg:py-32" aria-labelledby="hero-title">
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#F8F9FA] to-transparent pointer-events-none" />
          
          {/* Soft light glows - logical mirror alignment */}
          <div className="absolute top-10 start-10 w-48 h-48 bg-purple-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none" />
          <div className="absolute bottom-10 end-10 w-48 h-48 bg-blue-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none" />

          <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Block: Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 px-3 py-1 text-xs text-amber-800 font-semibold tracking-wide">
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                {trans("hero.badge", { en: "THE ORTHODOX SUPER APP", ar: "التطبيق الأرثوذكسي المتكامل", cop: "ⲡⲓⲁⲡⲡ ⲛ̀ⲟⲣⲑⲟⲇⲟⲝⲟⲥ" })}
              </div>
              
              <h1 id="hero-title" className="text-4xl sm:text-6xl font-bold tracking-[-0.28px] text-[#001F3F] leading-tight font-sans">
                POLITIA
                <span className="block text-2xl sm:text-3xl font-medium text-slate-500 mt-2">
                  {trans("hero.subtitle", { en: "Your Orthodox Digital Ecosystem", ar: "منظومتك الرقمية الأرثوذكسية", cop: "ⲡⲉⲕⲥⲩⲥⲧⲏⲙⲁ ⲛ̀ⲟⲣⲑⲟⲇⲟⲝⲟⲥ" })}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans font-light">
                {trans("hero.description", {
                  en: "An elegant, zero-distraction architectural ecosystem designed to anchor your daily prayers, streamline liturgical service metrics, and connect the global Coptic community securely.",
                  ar: "منظومة رقمية راقية، خالية تماماً من المشتتات، صُممت لتنظيم صلواتك اليومية، وإدارة مؤشرات الخدمة الطقسية، وربط المجتمع القبطي العالمي بكل أمان.",
                  cop: "ⲟⲩⲥⲩⲥⲧⲏⲙⲁ ⲉ̀ⲥⲟⲧⲡ ⲉ̀ⲧⲁϫⲣⲟ ⲛⲉⲕⲡ̀ⲣⲟⲥⲉⲩⲭⲏ ⲛⲉⲙ ⲡⲓⲕⲟⲓⲛⲱⲛⲓⲁ ⲛ̀ⲣⲉⲙⲛ̀ⲭⲏⲙⲓ"
                })}
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <a 
                  href="#portal"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#001F3F] text-white font-bold px-8 hover:bg-[#001F3F]/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] shadow-lg shadow-[#001F3F]/10"
                >
                  {trans("hero.cta_portal", { en: "Enter Web Portal", ar: "دخول بوابة الويب", cop: "ⲃⲱⲕ ⲉ̀ϧⲟⲩⲛ" })}
                </a>
                <a 
                  href="#mobile-client"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#D4AF37] text-amber-800 font-semibold px-8 hover:bg-[#D4AF37]/5 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  {trans("hero.cta_mobile", { en: "Download Mobile Client", ar: "تحميل تطبيق الهاتف", cop: "ⲁⲙⲟⲛⲓ ⲛ̀ⲧⲟⲟⲧⲕ" })}
                </a>
              </div>
            </div>

            {/* Right Column: Dynamic CardSwap on Desktop, Static Mockup on Mobile */}
            {/* Desktop Version: GSAP CardSwap */}
            <div className="hidden lg:flex lg:col-span-6 justify-center items-center relative min-h-[520px]">
              {/* Screen reader announcements for active hour updates */}
              <div className="sr-only" aria-live="polite" aria-atomic="true">
                {trans("agpeya.sr_announcement", {
                  en: `Active prayer hour updated to ${agpeyaHours[selectedAgpeyaHour].title.en}`,
                  ar: `تم تحديث صلاة الساعة إلى ${agpeyaHours[selectedAgpeyaHour].title.ar}`,
                  cop: `ⲁⲣⲓϩⲟⲧⲉ ⲉ̀ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ ${agpeyaHours[selectedAgpeyaHour].title.cop}`
                })}
              </div>

              {/* Stack container */}
              <div 
                id="agpeya-tabpanel"
                role="tabpanel"
                className="relative flex flex-col items-center select-none pt-12"
              >
                <CardSwap
                  width={380}
                  height={260}
                  cardDistance={16}
                  verticalDistance={20}
                  delay={4000}
                  pauseOnHover={true}
                  activeIndex={selectedAgpeyaHour}
                  onActiveIndexChange={(idx) => setSelectedAgpeyaHour(idx)}
                  onCardClick={(idx) => setSelectedAgpeyaHour(idx)}
                >
                  {agpeyaHours.map((h, i) => (
                    <Card
                      key={h.hour}
                      className={`w-full h-full rounded-2xl p-6 flex flex-col justify-between shadow-xl border border-slate-200/40 bg-gradient-to-br ${h.theme} cursor-pointer hover:shadow-2xl transition-all duration-300`}
                    >
                      {/* Inner content wrapper scaled back in RTL to preserve content reading direction */}
                      <div className="w-full h-full flex flex-col justify-between rtl:scale-x-[-1]">
                        {/* Top row: Label & Pips */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-slate-700" aria-hidden="true" />
                            <span className="text-[10px] font-bold tracking-wider text-slate-700 uppercase">
                              {h.hour} Hour
                            </span>
                          </div>
                          <div className="flex gap-1" aria-hidden="true">
                            {agpeyaHours.map((_, idx) => (
                              <div
                                key={idx}
                                className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                                  selectedAgpeyaHour === idx ? "bg-[#001F3F] w-4" : "bg-slate-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Middle row: Psalm text */}
                        <div className="flex-1 flex items-center py-2">
                          <p className="text-sm font-sans font-medium italic leading-relaxed text-slate-800 text-center w-full">
                            &ldquo;{h.psalm[locale.startsWith("ar") ? "ar" : locale.startsWith("cop") ? "cop" : "en"]}&rdquo;
                          </p>
                        </div>

                        {/* Bottom row: Citation & POLITIA brand */}
                        <div className="flex items-center justify-between border-t border-slate-900/10 pt-2.5">
                          <span className={`text-[10px] font-bold tracking-wider uppercase ${h.themeDark}`}>
                            {h.title[locale.startsWith("ar") ? "ar" : locale.startsWith("cop") ? "cop" : "en"]}
                          </span>
                          <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                            POLITIA
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </CardSwap>

                {/* Pill selector tabs placed under the desktop card stack */}
                <div 
                  className="absolute -bottom-16 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-slate-200/80 flex gap-1 z-30" 
                  role="tablist"
                  aria-label="Prayer simulator hours selection"
                >
                  {agpeyaHours.map((h, i) => (
                    <button
                      key={h.hour}
                      id={`agpeya-tab-${h.hour}`}
                      role="tab"
                      {...{ "aria-selected": selectedAgpeyaHour === i ? "true" : "false" }}
                      aria-controls="agpeya-tabpanel"
                      onClick={() => setSelectedAgpeyaHour(i)}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] ${
                        selectedAgpeyaHour === i
                          ? "bg-[#001F3F] text-white"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {h.hour}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Fallback Version: Static phone mockup (original layout) */}
            <div className="lg:hidden col-span-1 flex justify-center mt-8">
              <div 
                className="relative w-full max-w-[360px] aspect-[9/18] rounded-[40px] bg-slate-100 border-[8px] border-slate-200 p-3 shadow-xl overflow-hidden ring-1 ring-slate-300/50 min-h-[580px]"
              >
                {/* Notch */}
                <div className="absolute top-0 inset-x-0 h-5 flex justify-center items-start z-30">
                  <div className="w-24 h-3 rounded-b-xl bg-slate-200" />
                </div>

                <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-white border border-slate-150 flex flex-col justify-between">
                  <div 
                    className={`absolute top-0 inset-x-0 h-40 bg-gradient-to-b ${agpeyaHours[selectedAgpeyaHour].theme}`}
                    aria-hidden="true"
                  />
                  <div className="absolute top-0 inset-x-0 h-40 bg-[#00142A]/5 backdrop-blur-[1px]" aria-hidden="true" />

                  <div className="relative z-10 pt-6 px-4 flex items-center justify-between text-slate-800">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 opacity-90 text-slate-700" />
                      <span className="text-[10px] font-bold tracking-wider text-slate-700">Agpeya Live</span>
                    </div>
                    <span className="text-[9px] uppercase font-bold tracking-widest bg-white/60 px-2 py-0.5 rounded-full border border-slate-200 text-slate-800">
                      {agpeyaHours[selectedAgpeyaHour].hour} Hour
                    </span>
                  </div>

                  <div 
                    id="agpeya-tabpanel-mobile"
                    role="tabpanel"
                    aria-labelledby={`agpeya-tab-${agpeyaHours[selectedAgpeyaHour].hour}`}
                    className="relative z-10 flex-1 flex flex-col justify-end p-4 text-slate-800"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <div className="space-y-2 pb-6">
                      <h3 className="text-lg font-bold text-slate-900">
                        {agpeyaHours[selectedAgpeyaHour].title[locale.startsWith("ar") ? "ar" : locale.startsWith("cop") ? "cop" : "en"]}
                      </h3>
                      <p className="text-xs font-sans font-normal italic leading-relaxed text-slate-700">
                        &ldquo;{agpeyaHours[selectedAgpeyaHour].psalm[locale.startsWith("ar") ? "ar" : locale.startsWith("cop") ? "cop" : "en"]}&rdquo;
                      </p>
                      <div className="flex items-center gap-2 pt-2">
                        <button 
                          aria-label="Play Prayer Audio"
                          className="p-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 animate-none"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                        <div className="h-1 flex-1 bg-slate-200 rounded-full">
                          <div className="h-full w-2/5 bg-[#001F3F] rounded-full" />
                        </div>
                        <span className="text-[9px] font-mono text-slate-500">04:12</span>
                      </div>
                    </div>
                  </div>

                  <nav className="relative z-10 bg-slate-50 border-t border-slate-200 p-3 flex flex-col gap-1.5">
                    <span className="text-[8px] uppercase font-bold tracking-widest text-slate-500 block text-center">
                      Select Hours
                    </span>
                    <div className="grid grid-cols-6 gap-1 bg-white p-1 rounded-lg border border-slate-200">
                      {agpeyaHours.map((h, i) => (
                        <button
                          key={h.hour}
                          onClick={() => setSelectedAgpeyaHour(i)}
                          className={`py-1 rounded-md text-[9px] font-semibold ${
                            selectedAgpeyaHour === i
                              ? "bg-[#001F3F] text-white font-bold"
                              : "text-slate-500 hover:text-slate-800"
                          }`}
                        >
                          {h.hour}
                        </button>
                      ))}
                    </div>
                  </nav>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 3. FIXED SUB-NAVIGATION TAB MATRIX (White backdrop/soft border) */}
        <nav 
          className="sticky top-16 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md"
          aria-label="Subsections Quick Navigation"
        >
          <div className="mx-auto flex max-w-7xl justify-center px-6">
            <div className="flex gap-8 overflow-x-auto py-3" role="tablist">
              {[
                { id: "overview", label: trans("subnav.overview", { en: "Overview", ar: "نظرة عامة", cop: "ⲑⲉⲱⲣⲓⲁ" }), ref: overviewRef },
                { id: "liturgical", label: trans("subnav.liturgical", { en: "Liturgical Architecture", ar: "الهيكل الطقسي", cop: "ⲗⲓⲧⲟⲩⲣⲅⲓⲁ" }), ref: liturgicalRef },
                { id: "parish", label: trans("subnav.parish", { en: "Parish Services", ar: "خدمات الرعية", cop: "ϣⲉⲙϣⲓ" }), ref: parishRef },
                { id: "faq", label: trans("subnav.faq", { en: "Divine FAQ", ar: "الأسئلة الشائعة", cop: "ⲛⲓⲉⲣⲱⲧⲏⲥⲓⲥ" }), ref: faqRef }
              ].map((tab) => (
                <button
                  key={tab.id}
                  id={`subnav-tab-${tab.id}`}
                  role="tab"
                  {...{ "aria-selected": activeSubNav === tab.id ? "true" : "false" }}
                  aria-controls={`section-${tab.id}`}
                  onClick={() => scrollToSection(tab.id, tab.ref)}
                  className={`py-2 text-[13px] font-medium motion-safe:transition-all motion-safe:duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] relative whitespace-nowrap ${
                    activeSubNav === tab.id
                      ? "text-[#001F3F] font-bold"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tab.label}
                  {activeSubNav === tab.id && (
                    <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#D4AF37] rounded-full" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* 4. OVERVIEW MODULE CARD DECK */}
        <section 
          ref={overviewRef} 
          id="section-overview"
          role="tabpanel"
          aria-labelledby="subnav-tab-overview"
          className="mx-auto max-w-7xl px-6 py-20 lg:py-32 space-y-16"
        >
          <div className="text-center space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">
              {trans("overview.subtitle", { en: "CANONICAL STRUCTURES IN CODE", ar: "البناء القانوني في البرمجة", cop: "ⲧⲁϫⲣⲟ ⲛ̀ⲕⲁⲛⲱⲛ" })}
            </span>
            <h2 id="overview-title" className="text-3xl sm:text-5xl font-bold tracking-[-0.28px] text-[#001F3F]">
              {trans("overview.title", {
                en: "Cultivating Spiritual Discipline Through Code",
                ar: "بناء الانضباط الروحي من خلال الكود",
                cop: "ⲥⲟⲃϯ ⲛ̀ⲧⲉ ⲡ̀ⲡⲛⲉⲩⲙⲁ"
              })}
            </h2>
          </div>

          {/* 3-Column Deck Framework (Pristine Light Panels) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Time-Aware Prayers */}
            <article className="group relative rounded-3xl border border-slate-200 bg-white p-8 shadow-md hover:border-[#D4AF37]/30 hover:bg-slate-50/50 transition-all duration-300">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37]" aria-hidden="true">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {trans("overview.card1_title", { en: "Time-Aware Prayers", ar: "الأجبية الذكية", cop: "ⲧⲓⲅⲡⲓⲁ ⲛ̀ⲥⲁⲃⲉ" })}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">
                {trans("overview.card1_desc", {
                  en: "Automatic sky color tracking transitions reflecting the hour of prayer with synchronous audio files, adapting dynamically to the solar liturgical cycle.",
                  ar: "انتقالات ذكية تحاكي ألوان السماء مع مواقيت الصلاة اليومية مع تلاوات صوتية متزامنة، متوافقة كلياً مع الحركة الفلكية الدورية.",
                  cop: "ⲧⲓⲁⲅⲡⲓⲁ ⲉ̀ⲧⲉ ⲥⲱⲧⲉⲙ ⲉ̀ⲛⲓⲥⲏⲙⲓ ⲛ̀ⲧⲉ ⲡⲓⲉ̀ϩⲟⲟⲩ"
                })}
              </p>
            </article>

            {/* Card 2: Safe Visitation Routing */}
            <article className="group relative rounded-3xl border border-slate-200 bg-white p-8 shadow-md hover:border-[#D4AF37]/30 hover:bg-slate-50/50 transition-all duration-300">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37]" aria-hidden="true">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {trans("overview.card2_title", { en: "Safe Visitation Routing", ar: "نظام الافتقاد الآمن", cop: "ϣⲉⲙϣⲓ ⲛ̀ⲥⲟⲧⲡ" })}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">
                {trans("overview.card2_desc", {
                  en: "Zero-leak maps framework to coordinate parish servants and priest metrics cleanly, ensuring high privacy for sensitive pastoral activities.",
                  ar: "خرائط برمجية مغلقة وخالية من التسريبات لتنسيق زيارات الخدام ومتابعة مؤشرات الرعاية الطقسية للكهنة مع الحفاظ الكامل على سرية البيانات.",
                  cop: "ⲡⲓϣⲉⲙϣⲓ ⲉ̀ⲧⲉ ⲓⲥ̀ ⲉ̀ⲛⲓⲙⲱⲓⲧ ⲛ̀ⲕⲟⲓⲛⲱⲛⲓⲁ"
                })}
              </p>
            </article>

            {/* Card 3: Immersive Patristic Vault */}
            <article className="group relative rounded-3xl border border-slate-200 bg-white p-8 shadow-md hover:border-[#D4AF37]/30 hover:bg-slate-50/50 transition-all duration-300">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37]" aria-hidden="true">
                <Library className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {trans("overview.card3_title", { en: "Immersive Patristic Vault", ar: "المكتبة الآبائية الشاملة", cop: "ⲡⲓⲁϩⲟ ⲛ̀ⲧⲉ ⲛⲓⲓⲟϯ" })}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">
                {trans("overview.card3_desc", {
                  en: "Pure textual viewports without social tracking or flashing engagement hooks, providing a pristine space for theological studies.",
                  ar: "واجهات مريحة وقراءة نصية خالصة خالية من إعلانات التتبع أو خوارزميات إدمان الشاشات، لتوفير بيئة مثالية للتعليم اللاهوتي.",
                  cop: "ⲛⲓⲥ̀ⲃⲱ ⲛ̀ⲧⲉ ⲛⲓⲓⲟϯ ⲛ̀ⲟⲣⲑⲟⲇⲟⲝⲟⲥ"
                })}
              </p>
            </article>

          </div>
        </section>

        {/* 5. CORE SERVICES TABBED PRICING ARCHITECTURE (Light parchment canvas) */}
        <section 
          ref={liturgicalRef} 
          id="section-liturgical"
          role="tabpanel"
          aria-labelledby="subnav-tab-liturgical"
          className="bg-[#F8F9FA] border-y border-slate-200 py-20 lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 space-y-16">
            <div className="text-center space-y-4">
              <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">
                {trans("pricing.badge", { en: "COMMUNION & STRUCTURES", ar: "الخدمة والاشتراكات", cop: "ϣⲉⲙϣⲓ ⲛⲉⲙ ⲧⲁϫⲣⲟ" })}
              </span>
              <h2 id="pricing-title" className="text-3xl sm:text-5xl font-bold tracking-[-0.28px] text-[#001F3F]">
                {trans("pricing.title", { en: "Flexible Liturgical Infrastructure", ar: "بنية تحتية طقسية مرنة", cop: "ⲧⲁϫⲣⲟ ⲛ̀ⲗⲓⲧⲟⲩⲣⲅⲓⲁ" })}
              </h2>
              
              {/* Pricing Sub-Tabs */}
              <div className="flex justify-center pt-6">
                <div className="inline-flex bg-slate-200/60 p-1.5 rounded-full border border-slate-300/40" role="tablist">
                  {[
                    { id: "individuals", label: trans("pricing.tab1", { en: "For Individuals / Families", ar: "للأفراد والعائلات", cop: "ⲛ̀ϩⲁⲛⲣⲱⲙⲓ" }) },
                    { id: "churches", label: trans("pricing.tab2", { en: "For Local Churches / Priests", ar: "للكنائس والآباء الكهنة", cop: "ⲛ̀ⲛⲓⲉⲕⲕⲗⲏⲥⲓⲁ" }) },
                    { id: "dioceses", label: trans("pricing.tab3", { en: "For Global Dioceses", ar: "للإيبارشيات العالمية", cop: "ⲛ̀ⲛⲓⲉ̀ⲡⲁⲣⲭⲓⲁ" }) }
                  ].map((subTab) => (
                    <button
                      key={subTab.id}
                      id={`pricing-tab-${subTab.id}`}
                      role="tab"
                      {...{ "aria-selected": pricingTab === subTab.id ? "true" : "false" }}
                      aria-controls={`pricing-panel-${subTab.id}`}
                      onClick={() => setPricingTab(subTab.id)}
                      className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] ${
                        pricingTab === subTab.id
                          ? "bg-[#001F3F] text-white font-bold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {subTab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Plan 1: Politia Free Tier */}
              <div 
                id="pricing-panel-individuals"
                role="tabpanel"
                aria-labelledby="pricing-tab-individuals"
                className={`rounded-3xl border border-slate-200 bg-white p-8 flex flex-col justify-between hover:border-[#D4AF37]/30 hover:shadow-2xl transition-all duration-300 ${
                  pricingTab === "individuals" ? "block" : "hidden md:flex"
                }`}
              >
                <div>
                  <span className="text-xs uppercase font-bold tracking-widest text-slate-500">
                    {trans("pricing.plan1_badge", { en: "Spiritual Companion", ar: "الرفيق الروحي", cop: "ⲡⲓϣ̀ⲫⲏⲣ ⲛ̀ⲡ̀ⲛⲉⲩⲙⲁ" })}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-2">
                    Community Offering
                  </h3>
                  <div className="flex items-baseline gap-1 mt-4 mb-6">
                    <span className="text-4xl font-extrabold text-slate-950">$0</span>
                    <span className="text-xs text-slate-500">Contribution</span>
                  </div>
                  
                  <ul className="space-y-3.5 border-t border-slate-100 pt-6 text-sm text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{trans("pricing.p1_f1", { en: "Multi-translation Bible API access", ar: "إمكانية البحث في ترجمات الكتاب المقدس المتعددة", cop: "ⲡⲓϫⲱⲙ ⲛ̀ⲧⲉ ⲛⲓⲅⲣⲁⲫⲏ" })}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{trans("pricing.p1_f2", { en: "Time-aware Agpeya prayer modules", ar: "مواقيت صلوات الأجبية الذكية التلقائية", cop: "ⲛⲓⲏⲧⲉ ⲛ̀ⲧⲉ ⲡⲓⲉ̀ϩⲟⲟⲩ" })}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{trans("pricing.p1_f3", { en: "Filtered live church broadcast channels", ar: "قنوات بث مباشر مصفاة وخالية من المشتتات", cop: "ⲡⲓⲥⲱϥ ⲛ̀ⲥⲏⲙⲓ ⲛ̀ⲗⲓⲧⲟⲩⲣⲅⲓⲁ" })}</span>
                    </li>
                  </ul>
                </div>
                
                <button className="mt-8 w-full rounded-full border border-slate-200 bg-slate-50 py-3 text-xs font-bold text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] transition-all">
                  {trans("pricing.cta_free", { en: "Access Free Material", ar: "ابدأ مجاناً الآن", cop: "ⲋⲙⲟⲛⲓ ϧⲉⲛ ⲟⲩⲣⲁϣⲓ" })}
                </button>
              </div>

              {/* Plan 2: Liturgical Parish Sync */}
              <div 
                id="pricing-panel-churches"
                role="tabpanel"
                aria-labelledby="pricing-tab-churches"
                className={`rounded-3xl border-2 border-[#D4AF37] bg-white p-8 flex flex-col justify-between shadow-2xl relative ${
                  pricingTab === "churches" ? "block" : "hidden md:flex"
                }`}
              >
                <div>
                  <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">
                    {trans("pricing.plan2_badge", { en: "Local Parish Management", ar: "إدارة الكنائس المحلية", cop: "ⲡⲓϣⲉⲙϣⲓ ⲛ̀ⲉⲕⲕⲗⲏⲥⲓⲁ" })}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-2">
                    Parish Fellowship Support
                  </h3>
                  <div className="flex items-baseline gap-1 mt-4 mb-6">
                    <span className="text-4xl font-extrabold text-slate-950">$49</span>
                    <span className="text-xs text-slate-500">Monthly Support</span>
                  </div>
                  
                  <ul className="space-y-3.5 border-t border-slate-100 pt-6 text-sm text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{trans("pricing.p2_f1", { en: "Automated attendance & visitation metrics", ar: "إحصائيات متطورة للحضور والافتقاد الرعوي", cop: "ⲡⲓϣⲉⲙϣⲓ ⲛ̀ⲣⲱⲙⲓ" })}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{trans("pricing.p2_f2", { en: "Smart announcements via OneSignal push", ar: "تنبيهات فورية وذكية عبر منصة OneSignal", cop: "ⲛⲓϣⲉⲛⲛⲟⲩϥⲓ ⲛ̀ⲥⲁⲃⲉ" })}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{trans("pricing.p2_f3", { en: "Unified Supabase database synchronizations", ar: "مزامنة سحابية كاملة مع قواعد بيانات Supabase", cop: "ⲧⲁϫⲣⲟ ⲛ̀ⲓϩⲟ ⲛ̀ⲥⲁⲃⲉ" })}</span>
                    </li>
                  </ul>
                </div>
                
                <button className="mt-8 w-full rounded-full bg-[#001F3F] py-3 text-xs font-bold text-white hover:bg-[#001F3F]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] transition-all">
                  {trans("pricing.cta_parish", { en: "Join Fellowship Sync", ar: "اطلب فترة تجريبية مجانية", cop: "ⲁⲣⲓⲇⲟⲕⲓⲙⲁⲍⲓⲛ" })}
                </button>
              </div>

              {/* Plan 3: Eparchy Sovereign Enterprise */}
              <div 
                id="pricing-panel-dioceses"
                role="tabpanel"
                aria-labelledby="pricing-tab-dioceses"
                className={`rounded-3xl border border-slate-200 bg-white p-8 flex flex-col justify-between hover:border-[#D4AF37]/30 hover:shadow-2xl transition-all duration-300 ${
                  pricingTab === "dioceses" ? "block" : "hidden md:flex"
                }`}
              >
                <div>
                  <span className="text-xs uppercase font-bold tracking-widest text-slate-500">
                    {trans("pricing.plan3_badge", { en: "Global Dioceses Infrastructure", ar: "البنية التحتية للإيبارشيات", cop: "ⲧⲁϫⲣⲟ ⲛ̀ⲉ̀ⲡⲁⲣⲭⲓⲁ" })}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-2">
                    Sovereign Eparchy Diocese
                  </h3>
                  <div className="flex items-baseline gap-1 mt-4 mb-6">
                    <span className="text-3xl font-extrabold text-slate-950">Registry</span>
                    <span className="text-xs text-slate-500">Yearly Support</span>
                  </div>
                  
                  <ul className="space-y-3.5 border-t border-slate-100 pt-6 text-sm text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{trans("pricing.p3_f1", { en: "Dedicated regional database clusters", ar: "خوادم وقواعد بيانات إقليمية مخصصة ومستقلة", cop: "ⲛⲓⲏⲧⲉ ⲛ̀ⲧⲉ ⲡⲓⲉ̀ⲡⲁⲣⲭⲓⲁ" })}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{trans("pricing.p3_f2", { en: "Unified eparchy dashboard analytics", ar: "لوحة تحكم إحصائية شاملة وموحدة للمطرانية", cop: "ⲡⲓⲑⲉⲱⲣⲓⲁ ⲛ̀ⲥⲁⲃⲉ ⲛ̀ⲟⲩⲱⲧ" })}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{trans("pricing.p3_f3", { en: "Custom app compilation & white-labeling", ar: "بناء تطبيقات مخصصة ورفعها باسم الإيبارشية", cop: "ⲥⲟⲃϯ ⲛ̀ⲧⲉ ⲡⲓⲁⲡⲡ" })}</span>
                    </li>
                  </ul>
                </div>
                
                <button className="mt-8 w-full rounded-full border border-slate-200 bg-slate-50 py-3 text-xs font-bold text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] transition-all">
                  {trans("pricing.cta_sovereign", { en: "Contact Eparchy Architect", ar: "تواصل مع مهندس الإيبارشية", cop: "ⲥⲁϫⲓ ⲛⲉⲙ ⲡⲓⲁⲣⲭⲓⲧⲉⲕⲧⲱⲛ" })}
                </button>
              </div>

            </div>
          </div>
        </section>

        {/* 6. CROSS-PLATFORM MOBILE CLIENT ACQUISITION */}
        <section id="mobile-client" aria-labelledby="mobile-title" className="mx-auto max-w-7xl px-6 py-20 lg:py-32">
          <div className="relative rounded-[40px] border border-slate-200 bg-gradient-to-br from-white via-[#F8F9FA] to-white p-8 md:p-16 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 shadow-sm">
            
            {/* Ambient Glow */}
            <div className="absolute top-0 end-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full filter blur-3xl pointer-events-none" />
            
            <div className="space-y-6 max-w-xl text-center md:text-start">
              <h2 id="mobile-title" className="text-3xl sm:text-5xl font-bold tracking-[-0.28px] text-[#001F3F]">
                {trans("mobile.title", { en: "Take the Liturgical Lifecycle Anywhere", ar: "احمل الحياة الطقسية معك أينما ذهبت", cop: "ⲃⲱⲕ ⲛⲉⲙ ⲡⲓⲗⲓⲧⲟⲩⲣⲅⲓⲁ ϩⲓ ⲛⲓⲙⲱⲓⲧ" })}
              </h2>
              <p className="text-slate-600 font-sans font-light leading-relaxed">
                {trans("mobile.desc", {
                  en: "Install the Politia mobile application on your iOS or Android device. Receive offline push notifications, access liturgical materials, and connect securely with your local priest.",
                  ar: "حمل تطبيق بوليتيا على هاتفك الذكي بنظام iOS أو Android. استقبل الإشعارات الهامة، وتصفح الأجبية والسنكسار دون إنترنت، وتواصل بأمان مع أب اعترافك.",
                  cop: "ⲁⲙⲟⲛⲓ ⲛ̀ⲧⲉ ⲡⲓⲁⲡⲡ ϧⲉⲛ ⲡⲉⲕⲙⲟⲃⲓⲗ ⲛ̀ⲥⲁⲃⲉ"
                })}
              </p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <a 
                  href="#appstore"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-white border border-slate-200 text-slate-950 px-6 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] transition-all"
                >
                  <Smartphone className="h-5 w-5 text-slate-700" aria-hidden="true" />
                  <div className="text-start">
                    <span className="text-[9px] uppercase block text-slate-500 font-bold tracking-wider leading-none">Download on</span>
                    <span className="text-sm font-semibold leading-none">Apple App Store</span>
                  </div>
                </a>
                <a 
                  href="#googleplay"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-white border border-slate-200 text-slate-950 px-6 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] transition-all"
                >
                  <Smartphone className="h-5 w-5 text-slate-700" aria-hidden="true" />
                  <div className="text-start">
                    <span className="text-[9px] uppercase block text-slate-500 font-bold tracking-wider leading-none">Get it on</span>
                    <span className="text-sm font-semibold leading-none">Google Play Store</span>
                  </div>
                </a>
              </div>
            </div>

            {/* QR Code Scan Panel */}
            <div className="bg-white border border-slate-200 p-6 rounded-3xl flex flex-col items-center gap-4 shrink-0 shadow-md relative group">
              <div className="w-40 h-40 bg-white p-3 rounded-2xl border border-slate-100 flex items-center justify-center" aria-label="App Download QR Code">
                <svg className="w-full h-full text-slate-950" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
                  <rect x="0" y="0" width="30" height="30" />
                  <rect x="10" y="10" width="10" height="10" fill="white" />
                  <rect x="70" y="0" width="30" height="30" />
                  <rect x="80" y="10" width="10" height="10" fill="white" />
                  <rect x="0" y="70" width="30" height="30" />
                  <rect x="10" y="80" width="10" height="10" fill="white" />
                  {/* Random QR clusters */}
                  <rect x="40" y="10" width="10" height="30" />
                  <rect x="50" y="40" width="10" height="20" />
                  <rect x="10" y="40" width="20" height="10" />
                  <rect x="40" y="70" width="20" height="30" />
                  <rect x="70" y="40" width="30" height="20" />
                  <rect x="80" y="70" width="20" height="10" />
                  <rect x="70" y="80" width="10" height="20" />
                </svg>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                {trans("mobile.scan", { en: "Scan with Phone Camera", ar: "امسح الكود بكاميرا الهاتف", cop: "ϥⲓ ⲛ̀ⲧⲟⲟⲧⲕ ⲛ̀ⲡⲓⲥⲏⲙⲓ" })}
              </span>
            </div>

          </div>
        </section>

        {/* 7. SECURE ECOSYSTEM INTEGRATIONS */}
        <section className="bg-white border-y border-slate-200 py-20 lg:py-32" aria-labelledby="secure-title">
          <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left panel: Context */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">
                {trans("secure.badge", { en: "ARCHITECTURAL INTEGRITY", ar: "سلامة المعمار البرمجي", cop: "ⲧⲁϫⲣⲟ ⲛ̀ⲓⲣⲭⲓⲧⲉⲕⲧⲱⲛ" })}
              </span>
              <h2 id="secure-title" className="text-3xl sm:text-5xl font-bold tracking-[-0.28px] text-[#001F3F]">
                {trans("secure.title", { en: "Zero Bloat. Complete Security.", ar: "بدون أي برمجيات تتبع. أمان متكامل.", cop: "ⲁⲣⲉϩ ⲉ̀ⲡⲓⲥⲱϥ ⲛ̀ⲥⲁⲃⲉ" })}
              </h2>
              <p className="text-slate-600 font-sans font-light leading-relaxed">
                {trans("secure.desc", {
                  en: "Powered entirely by local Next.js Edge APIs and native PostgREST data structures to avoid corporate web bloat or invasive metadata profiling. All data paths enforce isolated row-level encryption layers.",
                  ar: "تعتمد المنصة بالكامل على برمجيات Next.js Edge وواجهات PostgREST المباشرة لتجنب برمجيات التتبع والتنميط الإعلاني للشركات التجارية الكبرى. جميع مسارات البيانات تتبع تشفيراً مغلقاً بالكامل.",
                  cop: "ⲁⲣⲉϩ ⲉ̀ⲛⲓⲥ̀ⲃⲱ ⲛⲉⲙ ⲛⲓⲁϩⲟ ⲛ̀ⲧⲉ ⲡⲓⲉ̀ⲡⲁⲣⲭⲓⲁ"
                })}
              </p>
            </div>

            {/* Right panel: Visual Grid Tiles (Pristine Light Panels) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Tile 1: Supabase Security */}
              <div className="p-6 rounded-2xl bg-[#F8F9FA] border border-slate-200/85 flex flex-col justify-between hover:border-[#D4AF37]/20 hover:shadow-lg transition-all duration-300">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-amber-800" aria-hidden="true">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 mb-2">Supabase Enforced RLS</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans font-light">
                    Strict PostgreSQL Row-Level Security ensures your parish configurations and pastoral records are locked down natively.
                  </p>
                </div>
              </div>

              {/* Tile 2: Edge Handlers */}
              <div className="p-6 rounded-2xl bg-[#F8F9FA] border border-slate-200/85 flex flex-col justify-between hover:border-[#D4AF37]/20 hover:shadow-lg transition-all duration-300">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-amber-800" aria-hidden="true">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 mb-2">Next.js Edge API</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans font-light">
                    Edge routing minimizes latency, dispatching database events instantly over localized clusters without middleware logs.
                  </p>
                </div>
              </div>

              {/* Tile 3: Real-Time Sync */}
              <div className="p-6 rounded-2xl bg-[#F8F9FA] border border-slate-200/85 flex flex-col justify-between hover:border-[#D4AF37]/20 hover:shadow-lg transition-all duration-300">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-amber-800" aria-hidden="true">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 mb-2">WebSockets Channeling</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans font-light">
                    Direct publish-subscribe WebSocket pathways sync liturgy broadcasts and schedule metrics with church monitors.
                  </p>
                </div>
              </div>

              {/* Tile 4: Zero Cookie Footprint */}
              <div className="p-6 rounded-2xl bg-[#F8F9FA] border border-slate-200/85 flex flex-col justify-between hover:border-[#D4AF37]/20 hover:shadow-lg transition-all duration-300">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-amber-800" aria-hidden="true">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 mb-2">Zero Pixel Analytics</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans font-light">
                    No tracking scripts, no commercial retargeting cookies. We measure app load times, not user identities.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* 8. NEWSROOM & LITURGICAL RESOURCES TAB */}
        <section className="mx-auto max-w-7xl px-6 py-20 lg:py-32 space-y-16" aria-labelledby="news-title">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">
              {trans("news.badge", { en: "KNOWLEDGE & DEPLOYMENTS", ar: "المعرفة والتدوين", cop: "ⲥ̀ⲃⲱ ⲛⲉⲙ ϩⲱⲃ" })}
            </span>
            <h2 id="news-title" className="text-3xl sm:text-5xl font-bold tracking-[-0.28px] text-[#001F3F]">
              {trans("news.title", { en: "Newsroom & Technical Resources", ar: "الأخبار والمصادر التقنية", cop: "ⲛⲓϣⲉⲛⲛⲟⲩϥⲓ ⲛ̀ⲥⲁⲃⲉ" })}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Custom Font Installation */}
            <article className="p-8 rounded-3xl bg-white border border-slate-200 hover:shadow-lg hover:border-slate-350 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block mb-3">Liturgical Typography</span>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Coptic Unicode Rendering</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans font-light mb-6">
                  Instructional guidelines mapping out custom font installations and CSS parameters to support high-fidelity Coptic text displaying across legacy devices.
                </p>
              </div>
              <a href="#" className="inline-flex items-center gap-2 text-xs font-bold text-[#001F3F] hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] rounded transition-colors">
                <span>View Font Guide</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </a>
            </article>

            {/* Card 2: Deployment Sync */}
            <article className="p-8 rounded-3xl bg-white border border-slate-200 hover:shadow-lg hover:border-slate-355 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block mb-3">Infrastructure</span>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Vercel & Netlify Sync</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans font-light mb-6">
                  Complete configurations mapping static builds and serverless routes synchronization, ensuring Politia remains online through global cloud distributions.
                </p>
              </div>
              <a href="#" className="inline-flex items-center gap-2 text-xs font-bold text-[#001F3F] hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] rounded transition-colors">
                <span>Read Dev Logs</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </a>
            </article>

            {/* Card 3: Patristic Blog */}
            <article className="p-8 rounded-3xl bg-white border border-slate-200 hover:shadow-lg hover:border-slate-360 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block mb-3">Synaxarium Timeline</span>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Liturgical Calendar Cycle</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans font-light mb-6">
                  Liturgical insights and theological treatises compiled by scholars and automatically cataloged based on the Synaxarium calendar system.
                </p>
              </div>
              <a href="#" className="inline-flex items-center gap-2 text-xs font-bold text-[#001F3F] hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] rounded transition-colors">
                <span>Explore Blog</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </a>
            </article>

          </div>
        </section>

        {/* 9. FULLY EXPANDED DIVINE FAQ ACCORDION (Light theme) */}
        <section 
          ref={faqRef} 
          id="section-faq" 
          role="tabpanel"
          aria-labelledby="subnav-tab-faq"
          className="bg-[#F8F9FA] border-t border-slate-200 py-20 lg:py-32"
        >
          <div className="mx-auto max-w-4xl px-6 space-y-12">
            
            <div className="text-center space-y-4">
              <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">
                {trans("faq.badge", { en: "COMMUNICATION & LOGIC", ar: "الأسئلة الشائعة", cop: "ⲛⲓⲉⲣⲱⲧⲏⲥⲓⲥ" })}
              </span>
              <h2 id="faq-title" className="text-3xl sm:text-5xl font-bold tracking-[-0.28px] text-[#001F3F]">
                {trans("faq.title", { en: "Divine FAQ Accordion", ar: "الأسئلة اللاهوتية والتقنية الشائعة", cop: "ⲛⲓⲉⲣⲱⲧⲏⲥⲓⲥ ⲛ̀ⲗⲓⲧⲟⲩⲣⲅⲓⲁ" })}
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: trans("faq.q1", {
                    en: "How does the Agpeya time-aware module map coordinates?",
                    ar: "كيف يعمل محاكي صلوات الأجبية الذكي مع خطوط العرض والطول؟",
                    cop: "ⲡⲱⲥ ⲉⲣⲉ ⲧⲓⲁⲅⲡⲓⲁ ⲥⲟⲃϯ ⲛ̀ⲛⲓⲥⲏⲙⲓ ⲛ̀ⲧⲉ ⲡⲓⲉ̀ϩⲟⲟⲩ"
                  }),
                  a: trans("faq.a1", {
                    en: "Politia reads localized device timezone data and solar coordinate equations to compute the solar hours (Sunrise, Noon, Sunset) matching canonical regulations. Calculations execute on Next.js Edge handlers to maintain maximum device performance.",
                    ar: "يعتمد التطبيق على قراءة إعدادات المنطقة الزمنية المحلية للجهاز وحسابات زاوية فلك الشمس لتحديد التوقيت الدقيق لكل ساعة صلاة (باكر، الظهر، الغروب) طقسياً. تتم هذه الحسابات مباشرة على خوادم Next.js Edge لتقليل استهلاك بطارية الهاتف.",
                    cop: "ⲧⲓⲅⲡⲓⲁ ⲥⲱⲧⲉⲙ ⲉ̀ⲛⲓⲥⲏⲙⲓ ⲛ̀ⲧⲉ ⲡⲓⲉ̀ϩⲟⲟⲩ ϩⲓⲧⲉⲛ ⲛⲓⲁϩⲟ ⲛ̀ⲥⲁⲃⲉ"
                  })
                },
                {
                  q: trans("faq.q2", {
                    en: "Are prayer sessions and pastoral records tracking analytics?",
                    ar: "هل يتم تتبع بيانات الصلوات اليومية أو سجلات الاعترافات الرعوية؟",
                    cop: "ⲓⲥ̀ ⲛⲓⲡ̀ⲣⲟⲥⲉⲩⲭⲏ ⲛⲉⲙ ⲛⲓϣⲉⲙϣⲓ ⲁⲙⲟⲛⲓ ⲛ̀ⲥⲁⲃⲉ"
                  }),
                  a: trans("faq.a2", {
                    en: "No. The Politia ecosystem implements Apple-tier privacy design: Zero commercial tracking scripts, zero pixels, and zero metadata correlation. All pastoral records (like confession tracking) are stored client-side or behind custom row-level cryptographic keys on Supabase.",
                    ar: "بالتأكيد لا. تلتزم بوليتيا بأعلى معايير الخصوصية المصممة لشركة Apple: خلو كامل من أكواد التتبع التجاري، وحظر شامل للملفات التعريفية. السجلات الرعوية الحساسة (مثل تنظيم مواعيد الاعترافات) تُحفظ على جهاز الكاهن فقط أو مُشفرة بالكامل خلف مفاتيح تشفير PostgreSQL.",
                    cop: "ⲙ̀ⲙⲟⲛ ⲥⲱϥ ϩⲓ ⲛⲓⲡ̀ⲣⲟⲥⲉⲩⲭⲏ ⲛ̀ⲧⲉ ⲛⲓⲣⲱⲙⲓ"
                  })
                },
                {
                  q: trans("faq.q3", {
                    en: "Can this dashboard layout function entirely offline?",
                    ar: "هل يمكن تشغيل التطبيق وواجهات التصفح دون الاتصال بالإنترنت؟",
                    cop: "ⲁⲣⲉ ⲡⲓⲁⲡⲡ ϣ̀ⲫⲏⲣ ⲉ̀ϩⲱⲃ ⲁϭⲛⲉ ϣⲉ ⲉ̀ϧⲟⲩⲛ"
                  }),
                  a: trans("faq.a3", {
                    en: "Yes. Our Service Worker architecture caches the entire translation dictionary, Coptic Unicode typography modules, Agpeya offline audio assets, and the Coptic Synaxarium locally. Any metadata synchronizations wait in an encrypted client queue until networking resumes.",
                    ar: "نعم. يقوم معمار Service Worker بحفظ كافة تراجم نصوص الصلوات، وملفات الخط القبطي الموحد، والمقاطع الصوتية للأجبية والسنكسار محلياً على الهاتف. أي تحديثات للخدمة تُحفظ مشفرة في ذاكرة مؤقتة وتُرسل تلقائياً عند استعادة الاتصال.",
                    cop: "ⲥⲉ ⲡⲓⲁⲡⲡ ϩⲱⲃ ⲁϭⲛⲉ ⲡⲓϣⲉ ⲉ̀ϧⲟⲩⲛ"
                  })
                }
              ].map((faq, i) => (
                <div key={i} className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    {...{ "aria-expanded": openFaq === i ? "true" : "false" }}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="w-full flex items-center justify-between p-6 text-start font-semibold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    <ChevronDown className={`h-5 w-5 text-slate-500 shrink-0 ms-4 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  <div 
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className={`motion-safe:transition-all motion-safe:duration-300 motion-reduce:transition-none ease-in-out overflow-hidden ${
                      openFaq === i ? "max-h-[400px] border-t border-slate-100 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="p-6 text-sm text-slate-600 leading-relaxed font-sans font-light">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 10. FOOTNOTES, DISCLAIMERS & CANONICAL DECLARATIONS */}
        <section className="mx-auto max-w-7xl px-6 py-12 border-t border-slate-200 text-[11px] text-slate-600 leading-relaxed space-y-4" aria-label="Footnotes and Disclaimers">
          <p>
            <span className="font-semibold text-slate-400 me-1" aria-hidden="true">[1]</span>
            <span className="sr-only">Footnote 1:</span>
            {trans("footnotes.n1", {
              en: "Complete open-source transparency under MIT licensing rules. Data management policies comply fully with local regional church security laws.",
              ar: "المنصة خاضعة بالكامل لشروط الترخيص المفتوح MIT. تتوافق سياسات إدارة البيانات وحفظ السجلات كلياً مع القوانين واللوائح الكنسية للإيبارشيات والمجامع المحلية.",
              cop: "ⲡⲓⲁⲡⲡ ⲉ̀ⲧⲉ ⲁⲣⲉϩ ⲉ̀ⲛⲓⲕⲁⲛⲱⲛ ⲛ̀ⲧⲉ ⲧ̀ⲉⲕⲕⲗⲏⲥⲓⲁ"
            })}
          </p>
          <p>
            <span className="font-semibold text-slate-400 me-1" aria-hidden="true">[2]</span>
            <span className="sr-only">Footnote 2:</span>
            {trans("footnotes.n2", {
              en: "Supabase database integration enforces strict PostgreSQL row-level security (RLS) layers, ensuring that confidential confession schedules or personal profile vectors remain locked behind isolated cryptography keys.",
              ar: "تفرض تكاملات قاعدة بيانات Supabase طبقات أمان صارمة بمستوى الصف (RLS)، مما يضمن تشفير مواعيد الاعترافات السرية وسجلات الخدمة الشخصية بالكامل خلف مفاتيح تشفير آمنة ولا يمكن الوصول إليها حتى من خوادم الاستضافة.",
              cop: "ⲁⲣⲉϩ ⲉ̀ⲛⲓⲥ̀ⲃⲱ ⲛⲉⲙ ⲛⲓⲁϩⲟ ⲛ̀ⲧⲉ ⲡⲓⲉ̀ⲡⲁⲣⲭⲓⲁ ϧⲉⲛ ⲟⲩⲁⲣⲉϩ"
            })}
          </p>
        </section>
      </main>

      {/* 11. MASSIVE GLOBAL NAVIGATION DASHBOARD (THE 14-PAGE GRID FOOTER) (Deep royal blue dark canvas) */}
      <footer ref={parishRef} id="section-parish" role="tabpanel" aria-labelledby="subnav-tab-parish" className="bg-[#001F3F] text-white border-t border-slate-200 py-16" aria-label="Global Site Index">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-6 gap-8 text-[13px] text-slate-300">
          
          {/* Column 1: Liturgical Life */}
          <div className="space-y-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-[#D4AF37]">
              {trans("footer.col1", { en: "Liturgical Life", ar: "الحياة الطقسية", cop: "ⲡⲓⲱⲛϧ ⲛ̀ⲗⲓⲧⲟⲩⲣⲅⲓⲁ" })}
            </h4>
            <ul className="space-y-2.5 font-sans font-light">
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Holy Bible Engine</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Agpeya Hour Module</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Synaxarium Core</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Liturgy Broadcasts</a></li>
            </ul>
          </div>

          {/* Column 2: Parish Management */}
          <div className="space-y-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-[#D4AF37]">
              {trans("footer.col2", { en: "Parish Management", ar: "إدارة الخدمة", cop: "ϣⲉⲙϣⲓ" })}
            </h4>
            <ul className="space-y-2.5 font-sans font-light">
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Servant Visitation</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Sunday School Metrics</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Priest Analytics Dashboard</a></li>
            </ul>
          </div>

          {/* Column 3: Media & Streaming */}
          <div className="space-y-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-[#D4AF37]">
              {trans("footer.col3", { en: "Media & Streaming", ar: "الوسائط والبث", cop: "ⲛⲓⲥⲏⲙⲓ" })}
            </h4>
            <ul className="space-y-2.5 font-sans font-light">
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Hymns Audio Vault</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Sermons Repository</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Live Video Chroma-Mode</a></li>
            </ul>
          </div>

          {/* Column 4: Theological Education */}
          <div className="space-y-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-[#D4AF37]">
              {trans("footer.col4", { en: "Education", ar: "التعليم واللاهوت", cop: "ⲛⲓⲥ̀ⲃⲱ" })}
            </h4>
            <ul className="space-y-2.5 font-sans font-light">
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Coptic Language Grammar</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Church History Timelines</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Patristic Library</a></li>
            </ul>
          </div>

          {/* Column 5: Administration */}
          <div className="space-y-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-[#D4AF37]">
              {trans("footer.col5", { en: "Administration", ar: "الإدارة والمتابعة", cop: "ⲡⲓϩⲱⲃ" })}
            </h4>
            <ul className="space-y-2.5 font-sans font-light">
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">About Politia App</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Support Registry</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Technical Architecture Logs</a></li>
            </ul>
          </div>

          {/* Column 6: Legal & Compliance */}
          <div className="space-y-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-[#D4AF37]">
              {trans("footer.col6", { en: "Legal & Compliance", ar: "الشروط القانونية", cop: "ⲡⲓⲕⲁⲛⲱⲛ" })}
            </h4>
            <ul className="space-y-2.5 font-sans font-light">
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Privacy Shield</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Data Deletion Pathways</a></li>
              <li><a href="#" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5 transition-colors">Terms of Communion</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Anchor Line */}
        <div className="mx-auto max-w-7xl px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-slate-300 gap-4">
          <div className="flex items-center gap-6">
            <span className="uppercase tracking-widest text-[10px] font-bold text-[#D4AF37]">Politia Ecosystem</span>
            <span>Copyright &copy; 2026 Politia App. All rights reserved.</span>
          </div>
          
          {/* Privacy Choice Interactive Slider */}
          <div className="flex items-center gap-4 bg-slate-950 border border-white/10 px-4 py-2 rounded-full shadow-inner">
            <Shield className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span className="text-[10px] text-slate-300 font-semibold uppercase tracking-wider">
              {trans("footer.privacy_choices", { en: "Your Privacy Choices", ar: "خيارات الخصوصية الخاصة بك", cop: "ⲡⲉⲕⲁⲣⲉϩ ⲛ̀ⲥⲁⲃⲉ" })}
            </span>
            {privacySlider ? (
              <button
                onClick={() => setPrivacySlider(false)}
                role="switch"
                aria-checked="true"
                aria-label="Toggle Privacy Shield"
                className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] bg-emerald-500"
              >
                <span className="pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 motion-safe:transition-transform motion-safe:duration-200 motion-reduce:transition-none ease-in-out translate-x-4 rtl:-translate-x-4" />
              </button>
            ) : (
              <button
                onClick={() => setPrivacySlider(true)}
                role="switch"
                aria-checked="false"
                aria-label="Toggle Privacy Shield"
                className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] bg-slate-700"
              >
                <span className="pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 motion-safe:transition-transform motion-safe:duration-200 motion-reduce:transition-none ease-in-out translate-x-0" />
              </button>
            )}
            <span className={`text-[10px] font-bold ${privacySlider ? "text-emerald-400" : "text-slate-400"}`} aria-live="polite">
              {privacySlider ? "ENFORCED" : "BYPASSED"}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
