import React, { useMemo, useState } from "react";
import { Calendar, CheckCircle2, Clock, ExternalLink, Users } from "lucide-react";
import { useCafeHours, generateReservationSlots } from "../hooks/useCafeHours";
import { useApp } from "../context/AppContext";
import { siteConfig } from "../data/siteConfig";
import {
  buildGoogleCalendarUrl,
  getWhatsAppUrl,
  triggerCelebrationConfetti,
} from "../utils/helpers";

export const ReservationSection: React.FC = () => {
  const hours = useCafeHours();
  const { saveReservation, showToast } = useApp();

  const [step, setStep] = useState(1);
  const [date, setDate] = useState(hours.todayDateISO);
  const [timeSlot, setTimeSlot] = useState("");
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState<"Indoor" | "Any">("Indoor");
  const [occasion, setOccasion] = useState("Friends");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<{
    waUrl: string;
    calUrl: string;
    ref: string;
  } | null>(null);

  const slots = useMemo(
    () => generateReservationSlots(date, hours.todayDateISO, hours.currentMinutes),
    [date, hours.todayDateISO, hours.currentMinutes]
  );

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    const ref = `DZ-${Date.now().toString().slice(-4)}`;
    saveReservation({
      id: ref,
      createdAt: new Date().toISOString(),
      date,
      timeSlot,
      guests,
      seating,
      occasion,
      name: name.trim(),
      phone: phone.trim(),
      notes: notes.trim() || undefined,
    });

    const waMsg = [
      `Hi ${siteConfig.brand.name}, I'd like to confirm a table reservation:`,
      `Ref: ${ref}`,
      `Date: ${date}`,
      `Time: ${timeSlot}`,
      `Guests: ${guests}`,
      `Seating: ${seating}`,
      `Occasion: ${occasion}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      ...(notes.trim() ? [`Notes: ${notes.trim()}`] : []),
    ].join("\n");

    const calUrl = buildGoogleCalendarUrl({
      title: `Table Reservation at ${siteConfig.brand.name}`,
      date,
      timeSlot,
      details: `Reservation Ref ${ref} for ${guests} guests (${occasion}, ${seating} seating).`,
      location: siteConfig.contact.address,
    });

    setConfirmed({ waUrl: getWhatsAppUrl(waMsg), calUrl, ref });
    triggerCelebrationConfetti();
    showToast(`Table request ${ref} saved!`);
  };

  const reset = () => {
    setConfirmed(null);
    setStep(1);
    setTimeSlot("");
    setError("");
  };

  return (
    <section
      id="reserve"
      className="border-t border-[#E7D8C6] bg-[#2A1A14] py-20 text-[#F6EFE6] dark:border-[#3A251D] dark:bg-[#140B08]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className="font-script text-2xl text-[#E8C9BE]">Book your table</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Reserve a Table
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#E7D8C6]/80">
            Seating is limited, so reserve ahead for weekends. Open all 7 days,
            11:45 AM – 10:30 PM.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-[#C58B4E]/35 bg-[#FBF7F1] p-6 text-[#1F1612] shadow-2xl sm:p-10 dark:bg-[#2A1A14] dark:text-[#F6EFE6]">
          {confirmed ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-[#7A8A6A]" />
              <p className="mt-4 text-xs font-semibold tracking-wider text-[#A66E36] uppercase dark:text-[#C58B4E]">
                Reference {confirmed.ref}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                Reservation request saved!
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#4A2F25]/85 dark:text-[#E7D8C6]/85">
                {date} at {timeSlot} for {guests} guest(s) · {seating} · {occasion}.
                Please tap below to send confirmation to our team on WhatsApp.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={confirmed.waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2E7D32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#256628]"
                >
                  Confirm on WhatsApp <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={confirmed.calUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C58B4E]/50 px-5 py-3 text-sm font-semibold transition hover:bg-[#E7D8C6]/50 dark:hover:bg-[#3A251D]"
                >
                  <Calendar className="h-4 w-4 text-[#C58B4E]" /> Add to Google Calendar
                </a>
              </div>
              <button
                type="button"
                onClick={reset}
                className="mt-6 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
              >
                Make another reservation
              </button>
            </div>
          ) : (
            <>
              {/* Stepper indicator */}
              <div className="mb-8 flex items-center justify-between gap-2 border-b border-[#E7D8C6] pb-4 text-xs font-semibold dark:border-[#4A2F25]">
                {["1. Date & Slot", "2. Guests & Vibe", "3. Your Details"].map(
                  (label, i) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => {
                        if (i + 1 < step) setStep(i + 1);
                      }}
                      className={`whitespace-nowrap ${
                        step === i + 1
                          ? "text-[#A66E36] dark:text-[#C58B4E]"
                          : step > i + 1
                          ? "text-[#7A8A6A] cursor-pointer"
                          : "text-[#4A2F25]/45 dark:text-[#E7D8C6]/40"
                      }`}
                    >
                      {label}
                    </button>
                  )
                )}
              </div>

              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="flex items-center gap-2 text-xs font-semibold text-[#4A2F25] dark:text-[#E7D8C6]"
                    >
                      <Calendar className="h-4 w-4 text-[#C58B4E]" /> Select Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={hours.todayDateISO}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        setTimeSlot("");
                      }}
                      className="mt-2 w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-4 py-3 text-sm outline-none focus:border-[#C58B4E] sm:max-w-xs dark:border-[#4A2F25] dark:bg-[#1E120E]"
                    />
                  </div>

                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold text-[#4A2F25] dark:text-[#E7D8C6]">
                      <Clock className="h-4 w-4 text-[#C58B4E]" /> Choose Time Slot
                      (11:45 AM – 10:00 PM)
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7">
                      {slots.map((s) => (
                        <button
                          key={s.label}
                          type="button"
                          disabled={s.disabled}
                          onClick={() => setTimeSlot(s.label)}
                          className={`rounded-xl border px-2 py-2.5 text-xs font-semibold tabular-nums transition ${
                            s.disabled
                              ? "cursor-not-allowed border-[#E7D8C6]/60 bg-[#E7D8C6]/35 text-[#4A2F25]/35 line-through dark:border-[#3A251D] dark:bg-[#1E120E]/40 dark:text-[#E7D8C6]/30"
                              : timeSlot === s.label
                              ? "border-[#C58B4E] bg-[#2A1A14] text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
                              : "border-[#E7D8C6] bg-[#F6EFE6] hover:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E] cursor-pointer"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={!timeSlot}
                      onClick={() => setStep(2)}
                      className="rounded-xl bg-[#2A1A14] px-7 py-3 text-sm font-semibold text-[#F6EFE6] transition hover:bg-[#4A2F25] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold text-[#4A2F25] dark:text-[#E7D8C6]">
                      <Users className="h-4 w-4 text-[#C58B4E]" /> Number of Guests
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGuests(g)}
                          className={`min-w-12 rounded-xl border px-3.5 py-2.5 text-sm font-semibold tabular-nums transition cursor-pointer ${
                            guests === g
                              ? "border-[#C58B4E] bg-[#2A1A14] text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612]"
                              : "border-[#E7D8C6] bg-[#F6EFE6] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold text-[#4A2F25] dark:text-[#E7D8C6]">
                        Seating Preference
                      </p>
                      <div className="mt-2 grid grid-cols-2 gap-2.5">
                        {(["Indoor", "Any"] as const).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSeating(opt)}
                            className={`rounded-xl border py-2.5 text-sm font-medium transition cursor-pointer ${
                              seating === opt
                                ? "border-[#C58B4E] bg-[#C58B4E]/15 font-semibold"
                                : "border-[#E7D8C6] bg-[#F6EFE6] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#4A2F25] dark:text-[#E7D8C6]">
                        Occasion
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {["Birthday", "Anniversary", "Date", "Friends", "Other"].map(
                          (occ) => (
                            <button
                              key={occ}
                              type="button"
                              onClick={() => setOccasion(occ)}
                              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                                occasion === occ
                                  ? "border-[#C58B4E] bg-[#C58B4E]/15"
                                  : "border-[#E7D8C6] bg-[#F6EFE6] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                              }`}
                            >
                              {occ}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="rounded-xl border border-[#C58B4E]/40 px-5 py-2.5 text-sm font-medium cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="rounded-xl bg-[#2A1A14] px-7 py-3 text-sm font-semibold text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleConfirm} className="space-y-4">
                  <div className="rounded-xl bg-[#E7D8C6]/50 px-4 py-3 text-xs font-medium text-[#2A1A14] dark:bg-[#1E120E] dark:text-[#E7D8C6]">
                    Summary: <strong>{date}</strong> at <strong>{timeSlot}</strong> ·{" "}
                    {guests} guest(s) · {seating} · {occasion}
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Full name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-4 py-3 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                    />
                    <input
                      type="tel"
                      placeholder="10-digit phone number *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-4 py-3 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Special requests (cake cutting, quiet corner, high chair...)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-4 py-3 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                  />
                  {error && (
                    <p className="text-xs font-medium text-[#A6402B] dark:text-[#E89B8B]">
                      {error}
                    </p>
                  )}
                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="rounded-xl border border-[#C58B4E]/40 px-5 py-2.5 text-sm font-medium cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="cafe-shimmer rounded-xl bg-[#2A1A14] px-8 py-3 text-sm font-semibold text-[#F6EFE6] hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
                    >
                      Confirm Reservation
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};
