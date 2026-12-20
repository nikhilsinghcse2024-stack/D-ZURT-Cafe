import { useEffect, useState } from "react";
import { siteConfig } from "../data/siteConfig";
import { formatTime12Hour } from "../utils/helpers";

export type DayKey = keyof typeof siteConfig.hours.schedule;

const DAY_KEYS: DayKey[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

function getKolkataNow(): { dayKey: DayKey; minutes: number; dateISO: string } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: siteConfig.hours.timezone,
    weekday: "long",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const getPart = (t: string) => parts.find((p) => p.type === t)?.value || "";
  const weekday = getPart("weekday").toLowerCase() as DayKey;
  const h = parseInt(getPart("hour"), 10) % 24;
  const m = parseInt(getPart("minute"), 10);
  const year = getPart("year");
  const month = getPart("month");
  const day = getPart("day");

  return {
    dayKey: DAY_KEYS.includes(weekday) ? weekday : "monday",
    minutes: h * 60 + m,
    dateISO: `${year}-${month}-${day}`,
  };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + (m || 0);
}

export interface CafeHoursStatus {
  status: "open" | "closing-soon" | "closed";
  label: string;
  labelHi: string;
  todayKey: DayKey;
  todayDateISO: string;
  currentMinutes: number;
}

export function useCafeHours(): CafeHoursStatus {
  const compute = (): CafeHoursStatus => {
    const { dayKey, minutes, dateISO } = getKolkataNow();
    const today = siteConfig.hours.schedule[dayKey];
    const openMin = toMinutes(today.open);
    const closeMin = toMinutes(today.close);
    const closeLabel = formatTime12Hour(today.close);
    const openLabel = formatTime12Hour(today.open);

    if (today.closed) {
      return {
        status: "closed",
        label: `Closed today · opens ${openLabel}`,
        labelHi: `आज बंद · ${openLabel} पर खुलेगा`,
        todayKey: dayKey,
        todayDateISO: dateISO,
        currentMinutes: minutes,
      };
    }

    if (minutes >= openMin && minutes < closeMin) {
      if (closeMin - minutes <= 30) {
        return {
          status: "closing-soon",
          label: `Closing soon - closes at ${closeLabel}`,
          labelHi: `जल्द बंद हो रहा है - ${closeLabel} तक`,
          todayKey: dayKey,
          todayDateISO: dateISO,
          currentMinutes: minutes,
        };
      }
      return {
        status: "open",
        label: `Open now - closes at ${closeLabel}`,
        labelHi: `अभी खुला है - रात ${closeLabel} तक`,
        todayKey: dayKey,
        todayDateISO: dateISO,
        currentMinutes: minutes,
      };
    }

    return {
      status: "closed",
      label: `Closed - opens at ${openLabel}`,
      labelHi: `बंद है - सुबह ${openLabel} पर खुलेगा`,
      todayKey: dayKey,
      todayDateISO: dateISO,
      currentMinutes: minutes,
    };
  };

  const [state, setState] = useState<CafeHoursStatus>(compute);

  useEffect(() => {
    const id = window.setInterval(() => setState(compute()), 60000);
    return () => window.clearInterval(id);
  }, []);

  return state;
}

// Reservation slots from 11:45 AM to 10:00 PM in 30-minute steps
export function generateReservationSlots(
  selectedDate: string,
  todayDateISO: string,
  currentMinutes: number
): { label: string; disabled: boolean }[] {
  const slots: { label: string; disabled: boolean }[] = [];
  const startMin = 11 * 60 + 45; // 11:45 AM
  const endMin = 22 * 60; // 10:00 PM

  for (let m = startMin; m <= endMin; m += 30) {
    const h = Math.floor(m / 60);
    const min = m % 60;
    const hhmm = `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
    const isToday = selectedDate === todayDateISO;
    slots.push({
      label: formatTime12Hour(hhmm),
      disabled: isToday && m <= currentMinutes + 15,
    });
  }
  return slots;
}
