import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Clock, Star } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { translations } from "../data/extraData";
import { useApp } from "../context/AppContext";
import { useCafeHours } from "../hooks/useCafeHours";
import { VegDot } from "../components/VegDot";

interface HeroSectionProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { lang } = useApp();
  const hours = useCafeHours();
  const t = translations[lang];
  const { orderOnlineUrl } = siteConfig.orderLinks;
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 120]);

  const marqueeWords = [
    "COFFEE",
    "SHAKES",
    "PASTA",
    "MOMOS",
    "BROWNIES",
    "WAFFLES",
    "HOT CHOCOLATE",
    "MOJITOS",
  ];

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative flex min-h-[76vh] items-center sm:min-h-[82vh]">
        {/* Parallax Hero Image */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 -top-12 -bottom-12"
        >
          <img
            src={siteConfig.images.hero}
            alt="D'ZURT Cafe warm table spread with pasta, brownie, and hot chocolate in Kamla Nagar, Agra"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1F1612]/90 via-[#2A1A14]/72 to-[#2A1A14]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1612]/80 via-transparent to-[#1F1612]/25" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#E8C9BE] sm:gap-2.5 sm:text-sm"
            >
              <span className="inline-flex items-center gap-1.5">
                <VegDot />
                <span>
                  {lang === "hi"
                    ? siteConfig.brand.pureVegLabelHi
                    : siteConfig.brand.pureVegLabel}
                </span>
              </span>
              <span aria-hidden="true">·</span>
              <span>{siteConfig.contact.shortAddress}</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-3.5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F6EFE6] sm:mt-4 sm:text-6xl lg:text-7xl"
            >
              {t.hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#E7D8C6] sm:mt-5 sm:text-lg"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Live Open/Closed status */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#F6EFE6] sm:mt-6 sm:gap-4 sm:text-sm"
            >
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#C58B4E]/45 bg-[#2A1A14]/70 px-3 py-1.5 backdrop-blur-sm sm:px-3.5 sm:py-2">
                <Clock className="h-4 w-4 text-[#C58B4E]" />
                <span className="font-medium">
                  {lang === "hi" ? hours.labelHi : hours.label}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#E7D8C6] sm:text-sm">
                <Star className="h-4 w-4 fill-[#C58B4E] text-[#C58B4E]" />
                <span className="font-semibold tabular-nums">
                  {siteConfig.reviews.ratingValue}
                </span>
                <span className="opacity-80">
                  ({siteConfig.reviews.reviewCount} Google reviews)
                </span>
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <button
                type="button"
                onClick={() => onNavigate("/menu")}
                className="cafe-shimmer rounded-xl bg-[#C58B4E] px-6 py-3.5 text-sm font-semibold text-[#1F1612] shadow-lg transition hover:bg-[#d89c5d] cursor-pointer"
              >
                {t.cta.viewMenu}
              </button>
              <button
                type="button"
                onClick={() => onNavigate("/", "reserve")}
                className="rounded-xl border border-[#F6EFE6]/45 bg-[#2A1A14]/45 px-6 py-3.5 text-sm font-semibold text-[#F6EFE6] backdrop-blur-sm transition hover:border-[#C58B4E] hover:bg-[#2A1A14]/80 cursor-pointer"
              >
                {t.cta.reserveTable}
              </button>
              {orderOnlineUrl && (
                <a
                  href={orderOnlineUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[#C58B4E]/60 px-5 py-3.5 text-center text-sm font-semibold text-[#F6EFE6] transition hover:bg-[#C58B4E]/20"
                >
                  {t.cta.orderOnline}
                </a>
              )}
            </motion.div>

            {/* Trust facilities strip */}
            <p className="mt-8 text-xs text-[#E7D8C6]/85">
              Dine-in · Takeaway · No-contact delivery · {siteConfig.brand.priceRangeText} ·{" "}
              {siteConfig.brand.taxNote}
            </p>
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="overflow-hidden border-y border-[#C58B4E]/30 bg-[#2A1A14] py-3.5 text-[#E7D8C6]">
        <div className="animate-marquee flex items-center gap-8 text-xs font-semibold tracking-[0.22em] whitespace-nowrap">
          {[...marqueeWords, ...marqueeWords].map((word, idx) => (
            <span key={`${word}-${idx}`} className="flex items-center gap-8">
              <span>{word}</span>
              <span className="text-[#C58B4E]" aria-hidden="true">
                •
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
