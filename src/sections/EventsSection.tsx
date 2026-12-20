import React, { useState } from "react";
import { Check, PartyPopper } from "lucide-react";
import { eventPackages } from "../data/extraData";
import { useApp } from "../context/AppContext";
import { getWhatsAppUrl } from "../utils/helpers";

export const EventsSection: React.FC = () => {
  const { saveEnquiry, showToast } = useApp();
  const [selectedPkg, setSelectedPkg] = useState(eventPackages[0].title);
  const [partySize, setPartySize] = useState("8");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [needsCake, setNeedsCake] = useState(true);
  const [needsDecor, setNeedsDecor] = useState(true);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2 || phone.replace(/\D/g, "").length < 10) {
      setError("Please provide your name and a valid 10-digit phone number.");
      return;
    }
    const details = `Package: ${selectedPkg} | Size: ${partySize} guests | Date: ${
      date || "TBD"
    } | Cake: ${needsCake ? "Yes" : "No"} | Decor: ${needsDecor ? "Yes" : "No"}`;
    saveEnquiry({
      id: `EVT-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString(),
      type: "event",
      name: name.trim(),
      phone: phone.trim(),
      details,
    });
    const msg = `Hi D'ZURT Cafe, I'd like to enquire about a celebration!\n${details}\nName: ${name.trim()}\nPhone: ${phone.trim()}`;
    showToast("Enquiry saved! Opening WhatsApp.");
    window.open(getWhatsAppUrl(msg), "_blank", "noreferrer");
  };

  return (
    <section
      id="events"
      className="border-t border-[#E7D8C6] bg-[#FBF7F1] py-20 dark:border-[#3A251D] dark:bg-[#241612]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
            Celebrate with us
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
            Birthdays, Parties &amp; Events
          </h2>
          <p className="mt-2 text-sm text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
            Intimate setups for birthdays, anniversaries, kitty parties, and small team
            meets. All packages are placeholders and tailored on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {eventPackages.map((pkg) => (
            <button
              key={pkg.id}
              type="button"
              onClick={() => setSelectedPkg(pkg.title)}
              className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition cursor-pointer ${
                selectedPkg === pkg.title
                  ? "border-[#C58B4E] bg-[#F6EFE6] shadow-md dark:bg-[#2A1A14]"
                  : "border-[#E7D8C6] bg-[#F6EFE6]/60 hover:border-[#C58B4E]/60 dark:border-[#4A2F25] dark:bg-[#1E120E]"
              }`}
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#2A1A14] dark:text-[#F6EFE6]">
                  {pkg.title}
                </h3>
                <p className="mt-1 text-xs text-[#4A2F25]/75 dark:text-[#E7D8C6]/70">
                  {pkg.subtitle}
                </p>
                <p className="mt-3 text-sm font-semibold text-[#A66E36] dark:text-[#C58B4E]">
                  {pkg.startingPrice}
                </p>
                <p className="text-[11px] text-[#4A2F25]/65 dark:text-[#E7D8C6]/60">
                  {pkg.guestRange}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#4A2F25]/85 dark:text-[#E7D8C6]/80">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7A8A6A]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-[10px] italic text-[#4A2F25]/60 dark:text-[#E7D8C6]/55">
                {pkg.note}
              </p>
            </button>
          ))}
        </div>

        {/* Party enquiry form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl border border-[#C58B4E]/35 bg-[#F6EFE6] p-6 sm:p-8 dark:bg-[#1E120E]"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-[#2A1A14] dark:text-[#F6EFE6]">
            <PartyPopper className="h-4 w-4 text-[#C58B4E]" />
            <span>Quick Celebration Enquiry ({selectedPkg})</span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <input
              type="text"
              placeholder="Your name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-[#E7D8C6] bg-[#FBF7F1] px-4 py-2.5 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#2A1A14]"
            />
            <input
              type="tel"
              placeholder="Phone number *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="rounded-xl border border-[#E7D8C6] bg-[#FBF7F1] px-4 py-2.5 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#2A1A14]"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl border border-[#E7D8C6] bg-[#FBF7F1] px-4 py-2.5 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#2A1A14]"
            />
            <select
              value={partySize}
              onChange={(e) => setPartySize(e.target.value)}
              aria-label="Party size"
              className="rounded-xl border border-[#E7D8C6] bg-[#FBF7F1] px-4 py-2.5 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#2A1A14]"
            >
              <option value="2-4">2 – 4 guests</option>
              <option value="5-8">5 – 8 guests</option>
              <option value="9-14">9 – 14 guests</option>
              <option value="15-18">15 – 18 guests</option>
            </select>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={needsDecor}
                  onChange={(e) => setNeedsDecor(e.target.checked)}
                  className="accent-[#C58B4E]"
                />
                Include simple table decor enquiry
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={needsCake}
                  onChange={(e) => setNeedsCake(e.target.checked)}
                  className="accent-[#C58B4E]"
                />
                Need cake arrangement
              </label>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#2A1A14] px-6 py-2.5 text-xs font-semibold text-[#F6EFE6] transition hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
            >
              Send Enquiry on WhatsApp
            </button>
          </div>
          {error && (
            <p className="mt-2 text-xs font-medium text-[#A6402B] dark:text-[#E89B8B]">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
