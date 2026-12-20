import confetti from "canvas-confetti";
import { siteConfig } from "../data/siteConfig";

export function formatRs(amount: number): string {
  return `Rs ${Math.round(amount)}`;
}

export function getWhatsAppUrl(message?: string): string {
  const msg = message || siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function buildGoogleCalendarUrl(opts: {
  title: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "07:30 PM"
  details: string;
  location: string;
}): string {
  const { title, date, timeSlot, details, location } = opts;
  const parsed = parse12Hour(timeSlot);
  const [y, m, d] = date.split("-").map(Number);
  const start = new Date(y, (m || 1) - 1, d || 1, parsed.h, parsed.m, 0);
  const end = new Date(start.getTime() + 90 * 60 * 1000);
  const fmt = (dt: Date) =>
    dt
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    title
  )}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent(
    details
  )}&location=${encodeURIComponent(location)}`;
}

export function parse12Hour(timeStr: string): { h: number; m: number } {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return { h: 12, m: 0 };
  let h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const meridiem = match[3].toUpperCase();
  if (meridiem === "PM" && h !== 12) h += 12;
  if (meridiem === "AM" && h === 12) h = 0;
  return { h, m };
}

export function formatTime12Hour(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(":");
  let h = parseInt(hStr, 10);
  const m = mStr || "00";
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12;
  if (h === 0) h = 12;
  return `${h}:${m} ${ampm}`;
}

export function triggerCelebrationConfetti() {
  if (typeof window === "undefined") return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;
  try {
    confetti({
      particleCount: 70,
      spread: 68,
      origin: { y: 0.65 },
      colors: ["#C58B4E", "#E8C9BE", "#7A8A6A", "#F6EFE6", "#4A2F25"],
    });
  } catch {
    // ignore if canvas unavailable
  }
}

export function getItemDisplayPrice(item: {
  price?: number;
  variants?: { label: string; price: number }[];
}): { min: number; max: number; text: string } {
  if (item.variants && item.variants.length > 0) {
    const prices = item.variants.map((v) => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return {
      min,
      max,
      text: min === max ? `Rs ${min}` : `Rs ${min} – ${max}`,
    };
  }
  const p = item.price ?? 0;
  return { min: p, max: p, text: `Rs ${p}` };
}

export function getSafeStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function setSafeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota or private browsing
  }
}
