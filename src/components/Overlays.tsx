import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  CalendarDays,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { useOnlineStatus } from "../hooks/usePWAInstall";
import { siteConfig } from "../data/siteConfig";
import { formatRs, getItemDisplayPrice, getWhatsAppUrl } from "../utils/helpers";
import { VegDot } from "./VegDot";

export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none">
      <div
        className="h-full bg-[#C58B4E] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export const ToastStack: React.FC = () => {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="fixed right-4 bottom-20 z-50 flex flex-col gap-2 md:bottom-6 md:right-20">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="flex items-center gap-3 rounded-xl border border-[#C58B4E]/35 bg-[#2A1A14] px-4 py-2.5 text-xs font-medium text-[#F6EFE6] shadow-xl"
          >
            <span>{t.text}</span>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
              className="text-[#E7D8C6]/70 hover:text-[#F6EFE6]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export const FloatingActions: React.FC<{ onNavigate: (p: string, h?: string) => void }> = ({
  onNavigate,
}) => {
  const { cartCount, setCartOpen } = useApp();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Floating WhatsApp & Back-to-top (desktop & tablet) */}
      <div className="fixed right-4 bottom-20 z-30 flex flex-col items-end gap-2.5 md:bottom-6">
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C58B4E]/40 bg-[#FBF7F1]/95 text-[#2A1A14] shadow-lg backdrop-blur transition hover:-translate-y-0.5 dark:bg-[#2A1A14] dark:text-[#F6EFE6] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2E7D32] text-white shadow-xl transition hover:scale-105 hover:bg-[#256628]"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>

      {/* Sticky mobile bottom bar (48px height, comfortable touch targets) */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed inset-x-0 bottom-0 z-40 grid h-12 grid-cols-4 border-t border-[#C58B4E]/30 bg-[#FBF7F1]/95 text-[#2A1A14] backdrop-blur-md md:hidden dark:bg-[#2A1A14]/95 dark:text-[#F6EFE6]"
      >
        <button
          type="button"
          onClick={() => onNavigate("/menu")}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium"
        >
          <UtensilsCrossed className="h-4 w-4 text-[#C58B4E]" />
          <span>Menu</span>
        </button>
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium"
        >
          <ShoppingBag className="h-4 w-4 text-[#C58B4E]" />
          <span>Order{cartCount > 0 ? ` (${cartCount})` : ""}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate("/", "reserve")}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium"
        >
          <CalendarDays className="h-4 w-4 text-[#C58B4E]" />
          <span>Reserve</span>
        </button>
        <a
          href={siteConfig.contact.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium"
        >
          <Phone className="h-4 w-4 text-[#C58B4E]" />
          <span>Call</span>
        </a>
      </nav>
    </>
  );
};

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setSearchOpen, menuCategories, openItemModal } = useApp();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    if (isSearchOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen, setSearchOpen]);

  const matches = query.trim()
    ? menuCategories.flatMap((cat) =>
        cat.items
          .filter(
            (item) =>
              item.name.toLowerCase().includes(query.toLowerCase()) ||
              cat.name.toLowerCase().includes(query.toLowerCase())
          )
          .map((item) => ({ item, category: cat }))
      )
    : [];

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-[#1F1612]/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#C58B4E]/30 bg-[#FBF7F1] shadow-2xl dark:bg-[#2A1A14]"
          >
            <div className="flex items-center gap-3 border-b border-[#E7D8C6] px-4 py-3 dark:border-[#4A2F25]">
              <Search className="h-5 w-5 text-[#C58B4E]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pasta, momos, hot chocolate, brownies..."
                className="w-full bg-transparent text-sm text-[#1F1612] outline-none dark:text-[#F6EFE6]"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-1 hover:bg-[#E7D8C6] dark:hover:bg-[#4A2F25] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-3">
              {query.trim() === "" ? (
                <p className="py-6 text-center text-xs text-[#4A2F25]/70 dark:text-[#E7D8C6]/65">
                  Try searching &ldquo;White Sauce Pasta&rdquo;, &ldquo;Kurkure Momos&rdquo;, or &ldquo;KitKat&rdquo;.
                </p>
              ) : matches.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#4A2F25]/70 dark:text-[#E7D8C6]/65">
                  No dishes found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="space-y-1">
                  {matches.slice(0, 12).map(({ item, category }) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          openItemModal(item, category);
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-[#E7D8C6]/60 dark:hover:bg-[#3A251D] cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <VegDot />
                          <div>
                            <p className="text-sm font-medium text-[#1F1612] dark:text-[#F6EFE6]">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#4A2F25]/65 dark:text-[#E7D8C6]/65">
                              {category.name}
                            </p>
                          </div>
                        </div>
                        <span className="tabular-nums text-xs font-semibold text-[#A66E36] dark:text-[#C58B4E]">
                          {getItemDisplayPrice(item).text || formatRs(item.price || 0)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;
  return (
    <div className="fixed bottom-16 left-4 z-50 rounded-xl bg-[#2A1A14] px-3.5 py-2 text-xs font-medium text-[#F6EFE6] shadow-lg md:bottom-4">
      Offline mode — viewing cached menu
    </div>
  );
};
