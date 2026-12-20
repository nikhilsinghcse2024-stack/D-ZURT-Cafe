import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Search, ShoppingBag, Sun, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { siteConfig } from "../data/siteConfig";
import { translations } from "../data/extraData";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const {
    theme,
    toggleTheme,
    lang,
    toggleLang,
    cartCount,
    setCartOpen,
    setSearchOpen,
  } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = translations[lang];
  const { orderOnlineUrl } = siteConfig.orderLinks;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: t.nav.menu, path: "/menu", hash: undefined as string | undefined },
    { label: t.nav.reserve, path: "/", hash: "reserve" },
    { label: t.nav.offers, path: "/", hash: "offers" },
    { label: t.nav.gallery, path: "/", hash: "gallery" },
    { label: t.nav.reviews, path: "/", hash: "reviews" },
  ];

  const handleLink = (hash?: string, path = "/") => {
    setDrawerOpen(false);
    onNavigate(path, hash);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Slim announcement bar */}
      <div className="flex h-7 items-center justify-center bg-[#2A1A14] px-3 text-center text-[10px] font-medium tracking-wide text-[#F6EFE6] sm:h-8 sm:text-[11px] dark:bg-[#140B08]">
        <span className="truncate">{t.announcement}</span>
      </div>

      {/* Main sticky glassmorphism header — clean 3-zone layout */}
      <header
        className={`flex h-12 items-center justify-between gap-4 border-b px-3.5 transition-all sm:h-16 sm:gap-6 sm:px-6 lg:px-10 ${
          scrolled
            ? "border-[#C58B4E]/25 bg-[#F6EFE6]/90 shadow-sm backdrop-blur-md dark:bg-[#1E120E]/90"
            : "border-[#E7D8C6]/70 bg-[#F6EFE6]/85 backdrop-blur-sm dark:border-[#3A251D] dark:bg-[#1E120E]/85"
        }`}
      >
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate("/", "top")}
          className="cursor-pointer whitespace-nowrap shrink-0"
          aria-label="D'ZURT Cafe home"
        >
          <BrandLogo />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden items-center gap-6 text-sm font-medium text-[#4A2F25] lg:flex dark:text-[#E7D8C6]"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLink(item.hash, item.path)}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#2A1A14] dark:hover:text-[#F6EFE6] cursor-pointer"
            >
              {item.label}
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#C58B4E] transition-transform duration-200 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        {/* Zone 3: Essential actions */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4A2F25] transition hover:bg-[#E7D8C6]/70 dark:text-[#E7D8C6] dark:hover:bg-[#3A251D] cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            className="hidden h-9 items-center justify-center rounded-lg px-2 text-xs font-semibold text-[#4A2F25] transition hover:bg-[#E7D8C6]/70 sm:inline-flex dark:text-[#E7D8C6] dark:hover:bg-[#3A251D] cursor-pointer whitespace-nowrap shrink-0"
          >
            {lang === "en" ? "हिंदी" : "EN"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            className="hidden h-9 w-9 items-center justify-center rounded-lg text-[#4A2F25] transition hover:bg-[#E7D8C6]/70 sm:flex dark:text-[#E7D8C6] dark:hover:bg-[#3A251D] cursor-pointer"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open order cart"
            className="relative flex h-9 items-center gap-1.5 rounded-lg border border-[#C58B4E]/35 bg-[#FBF7F1] px-2.5 text-xs font-semibold text-[#2A1A14] transition hover:bg-[#E7D8C6]/60 dark:bg-[#2A1A14] dark:text-[#F6EFE6] cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4 text-[#C58B4E]" />
            <span className="tabular-nums">{cartCount}</span>
          </button>

          {orderOnlineUrl && (
            <a
              href={orderOnlineUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-lg border border-[#C58B4E] px-3.5 py-2 text-xs font-semibold text-[#2A1A14] transition hover:bg-[#C58B4E]/15 xl:inline-flex dark:text-[#F6EFE6] whitespace-nowrap shrink-0"
            >
              {t.cta.orderOnline}
            </a>
          )}

          <button
            type="button"
            onClick={() => handleLink("reserve")}
            className="hidden rounded-lg bg-[#2A1A14] px-4 py-2 text-xs font-semibold text-[#F6EFE6] transition hover:bg-[#4A2F25] md:inline-flex dark:bg-[#C58B4E] dark:text-[#1F1612] dark:hover:bg-[#d89c5d] cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.cta.reserveTable}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu drawer"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#2A1A14] hover:bg-[#E7D8C6]/70 lg:hidden dark:text-[#F6EFE6] dark:hover:bg-[#3A251D] cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-[#1F1612]/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-[#FBF7F1] p-6 text-[#1F1612] shadow-2xl dark:bg-[#2A1A14] dark:text-[#F6EFE6]"
            >
              <div className="flex items-center justify-between border-b border-[#E7D8C6] pb-4 dark:border-[#4A2F25]">
                <BrandLogo />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="rounded-lg p-1.5 hover:bg-[#E7D8C6] dark:hover:bg-[#4A2F25]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 flex flex-col gap-1">
                {[
                  { label: t.nav.home, path: "/", hash: "top" },
                  { label: t.nav.menu, path: "/menu", hash: undefined },
                  { label: t.nav.reserve, path: "/", hash: "reserve" },
                  { label: t.nav.offers, path: "/", hash: "offers" },
                  { label: t.nav.events, path: "/", hash: "events" },
                  { label: t.nav.gallery, path: "/", hash: "gallery" },
                  { label: t.nav.reviews, path: "/", hash: "reviews" },
                  { label: "Journal", path: "/", hash: "journal" },
                  { label: t.nav.contact, path: "/", hash: "contact" },
                ].map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleLink(link.hash, link.path)}
                    className="rounded-xl px-3 py-2.5 text-left text-sm font-medium transition hover:bg-[#E7D8C6]/70 dark:hover:bg-[#3A251D]"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onNavigate("/admin");
                  }}
                  className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#A66E36] transition hover:bg-[#E7D8C6]/70 dark:text-[#C58B4E]"
                >
                  Admin Panel
                </button>
              </div>

              <div className="mt-auto space-y-3 border-t border-[#E7D8C6] pt-4 dark:border-[#4A2F25]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleLang}
                    className="flex-1 rounded-lg border border-[#C58B4E]/40 py-2 text-xs font-semibold"
                  >
                    {lang === "en" ? "हिंदी में देखें" : "View in English"}
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C58B4E]/40"
                    aria-label="Toggle theme"
                  >
                    {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleLink("reserve")}
                  className="w-full rounded-xl bg-[#2A1A14] py-3 text-sm font-semibold text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612]"
                >
                  {t.cta.reserveTable}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
