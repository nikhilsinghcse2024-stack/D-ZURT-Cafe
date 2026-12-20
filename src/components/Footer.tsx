import React from "react";
import {
  CreditCard,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Smartphone,
  Wallet,
  Youtube,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { useApp } from "../context/AppContext";
import { useCafeHours } from "../hooks/useCafeHours";
import { formatTime12Hour } from "../utils/helpers";
import { BrandLogo } from "./BrandLogo";
import { VegDot } from "./VegDot";
import { PWAInstallButton } from "./PWAInstallButton";

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { lang } = useApp();
  const hoursStatus = useCafeHours();
  const { social } = siteConfig;
  const hasAnySocial = !!(social.instagram || social.facebook || social.youtube);

  const scheduleEntries = Object.entries(siteConfig.hours.schedule);

  return (
    <footer className="border-t border-[#C58B4E]/25 bg-[#2A1A14] text-[#F6EFE6] dark:bg-[#140B08]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <BrandLogo inverse />
            <p className="font-script mt-1 text-xl text-[#E8C9BE]">
              {lang === "hi" ? siteConfig.brand.hindiTagline : siteConfig.brand.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#E7D8C6]/80">
              {siteConfig.brand.hindiName} · {siteConfig.brand.priceRangeText}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#E7D8C6]">
              <VegDot />
              <span>
                {lang === "hi"
                  ? siteConfig.brand.pureVegLabelHi
                  : siteConfig.brand.pureVegLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{siteConfig.brand.taxNote}</span>
            </div>

            <div className="mt-5">
              <PWAInstallButton inverse />
            </div>

            {hasAnySocial && (
              <div className="mt-5 flex items-center gap-3">
                {social.instagram && (
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C58B4E]/35 text-[#E7D8C6] transition hover:border-[#C58B4E] hover:text-[#C58B4E]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
                {social.facebook && (
                  <a
                    href={social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C58B4E]/35 text-[#E7D8C6] transition hover:border-[#C58B4E] hover:text-[#C58B4E]"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
                {social.youtube && (
                  <a
                    href={social.youtube}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C58B4E]/35 text-[#E7D8C6] transition hover:border-[#C58B4E] hover:text-[#C58B4E]"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#F6EFE6]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7D8C6]/80">
              {[
                { label: "Full Menu", path: "/menu", hash: undefined },
                { label: "Signature Picks", path: "/", hash: "signature" },
                { label: "Reserve a Table", path: "/", hash: "reserve" },
                { label: "Offers & Combos", path: "/", hash: "offers" },
                { label: "Birthday & Events", path: "/", hash: "events" },
                { label: "Gallery", path: "/", hash: "gallery" },
                { label: "Customer Reviews", path: "/", hash: "reviews" },
                { label: "Cafe Journal", path: "/", hash: "journal" },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.path, link.hash)}
                    className="transition hover:text-[#C58B4E] cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Weekly Hours */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#F6EFE6]">
              Opening Hours
            </h3>
            <ul className="mt-4 space-y-1.5 text-xs text-[#E7D8C6]/80">
              {scheduleEntries.map(([key, day]) => {
                const isToday = key === hoursStatus.todayKey;
                return (
                  <li
                    key={key}
                    className={`flex items-center justify-between gap-3 rounded-md px-2 py-1 ${
                      isToday
                        ? "bg-[#C58B4E]/20 font-semibold text-[#F6EFE6]"
                        : ""
                    }`}
                  >
                    <span>
                      {lang === "hi" ? day.labelHi : day.label}
                      {isToday ? " (Today)" : ""}
                    </span>
                    <span className="tabular-nums">
                      {formatTime12Hour(day.open)} – {formatTime12Hour(day.close)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Address & Contact */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#F6EFE6]">
              Visit Us
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#E7D8C6]/80">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B4E]" />
                <span>
                  {siteConfig.contact.address}
                  <br />
                  <span className="text-xs text-[#E7D8C6]/60">
                    Plus Code: {siteConfig.contact.plusCode}
                  </span>
                </span>
              </p>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2.5 transition hover:text-[#C58B4E]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C58B4E]" />
                <span className="tabular-nums">{siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-5 border-t border-[#C58B4E]/20 pt-4">
              <p className="text-xs text-[#E7D8C6]/70">Accepted payment modes</p>
              <div className="mt-2 flex items-center gap-3 text-xs text-[#E7D8C6]/85">
                <span className="inline-flex items-center gap-1">
                  <Smartphone className="h-3.5 w-3.5 text-[#C58B4E]" /> UPI
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <CreditCard className="h-3.5 w-3.5 text-[#C58B4E]" /> Cards
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Wallet className="h-3.5 w-3.5 text-[#C58B4E]" /> Cash
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C58B4E]/20 pt-6 text-xs text-[#E7D8C6]/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name}, Agra. All prices are{" "}
            {siteConfig.brand.taxNote.toLowerCase()}.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate("/privacy")}
              className="hover:text-[#C58B4E] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate("/terms")}
              className="hover:text-[#C58B4E] cursor-pointer"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onNavigate("/refund")}
              className="hover:text-[#C58B4E] cursor-pointer"
            >
              Refund Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate("/admin")}
              className="hover:text-[#C58B4E] cursor-pointer"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
