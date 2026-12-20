import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { useApp } from "../context/AppContext";
import { useCafeHours } from "../hooks/useCafeHours";
import { formatTime12Hour, getWhatsAppUrl } from "../utils/helpers";

export const ContactSection: React.FC = () => {
  const { lang, saveEnquiry, showToast } = useApp();
  const hours = useCafeHours();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [formErr, setFormErr] = useState("");

  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr("");
    if (name.trim().length < 2 || message.trim().length < 5) {
      setFormErr("Please enter your name and a short message.");
      return;
    }
    saveEnquiry({
      id: `CNT-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString(),
      type: "contact",
      name: name.trim(),
      phone: phone.trim() || undefined,
      details: message.trim(),
    });
    setSent(true);
    setName("");
    setPhone("");
    setMessage("");
    showToast("Message received! Thank you for reaching out.");
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showToast("Please enter a valid email address", "error");
      return;
    }
    saveEnquiry({
      id: `NWL-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString(),
      type: "newsletter",
      name: "Subscriber",
      email: email.trim(),
      details: "Newsletter signup: offers & new menu drops",
    });
    setSubbed(true);
    setEmail("");
    showToast("Subscribed for offers & new menu drops!");
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E7D8C6] bg-[#FBF7F1] py-20 dark:border-[#3A251D] dark:bg-[#241612]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
            Visit Us in Agra
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
            Find D&apos;ZURT Cafe
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Map + Direct Info */}
          <div className="flex flex-col gap-5">
            <div className="overflow-hidden rounded-2xl border border-[#C58B4E]/35 shadow-sm">
              <iframe
                title="D'ZURT Cafe Kamla Nagar Agra Map"
                src={siteConfig.location.embedUrl}
                className="h-72 w-full border-0 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-2xl border border-[#E7D8C6] bg-[#F6EFE6] p-6 dark:border-[#4A2F25] dark:bg-[#2A1A14]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C58B4E]" />
                <div>
                  <p className="text-sm font-semibold text-[#2A1A14] dark:text-[#F6EFE6]">
                    {siteConfig.contact.address}
                  </p>
                  <p className="mt-1 text-xs text-[#4A2F25]/75 dark:text-[#E7D8C6]/70">
                    Landmark: {siteConfig.contact.landmark} · Plus Code:{" "}
                    {siteConfig.contact.plusCode}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={siteConfig.location.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2A1A14] px-4 py-2.5 text-xs font-semibold text-[#F6EFE6] hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612]"
                >
                  Get Directions <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C58B4E]/45 px-4 py-2.5 text-xs font-semibold tabular-nums hover:bg-[#E7D8C6]/60 dark:hover:bg-[#3A251D]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C58B4E]" />
                  {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#2E7D32]/45 px-4 py-2.5 text-xs font-semibold text-[#2E7D32] hover:bg-[#2E7D32]/10 dark:text-[#8CD490]"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>
              </div>

              {/* Weekly Hours Table */}
              <div className="mt-6 border-t border-[#E7D8C6] pt-4 dark:border-[#4A2F25]">
                <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#2A1A14] dark:text-[#F6EFE6]">
                    Weekly Opening Hours
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#A66E36] dark:text-[#C58B4E]">
                    <Clock className="h-3.5 w-3.5" />
                    {lang === "hi" ? hours.labelHi : hours.label}
                  </span>
                </div>
                <div className="space-y-1 text-xs">
                  {Object.entries(siteConfig.hours.schedule).map(([k, d]) => {
                    const isToday = k === hours.todayKey;
                    return (
                      <div
                        key={k}
                        className={`flex justify-between rounded-md px-2.5 py-1.5 ${
                          isToday
                            ? "bg-[#C58B4E]/20 font-semibold text-[#2A1A14] dark:text-[#F6EFE6]"
                            : "text-[#4A2F25]/80 dark:text-[#E7D8C6]/75"
                        }`}
                      >
                        <span>
                          {lang === "hi" ? d.labelHi : d.label}
                          {isToday ? " · Today" : ""}
                        </span>
                        <span className="tabular-nums">
                          {formatTime12Hour(d.open)} – {formatTime12Hour(d.close)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Contact form + Newsletter */}
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-[#E7D8C6] bg-[#F6EFE6] p-6 sm:p-8 dark:border-[#4A2F25] dark:bg-[#2A1A14]">
              <h3 className="font-display text-2xl font-bold text-[#2A1A14] dark:text-[#F6EFE6]">
                Send us a message
              </h3>
              <p className="mt-1 text-sm text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
                Questions about delivery, table reservations, or group celebrations?
              </p>

              {sent ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#7A8A6A]" />
                  <p className="mt-3 font-display text-xl font-semibold">
                    Message sent!
                  </p>
                  <p className="mt-1 text-sm text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
                    We&apos;ve saved your note. For urgent enquiries, call or WhatsApp{" "}
                    {siteConfig.contact.phoneDisplay}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-4 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContact} className="mt-5 space-y-3.5">
                  <input
                    type="text"
                    placeholder="Your name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#E7D8C6] bg-[#FBF7F1] px-4 py-3 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone number (optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#E7D8C6] bg-[#FBF7F1] px-4 py-3 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                  />
                  <textarea
                    rows={4}
                    placeholder="How can we help? *"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-[#E7D8C6] bg-[#FBF7F1] px-4 py-3 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                  />
                  {formErr && (
                    <p className="text-xs font-medium text-[#A6402B] dark:text-[#E89B8B]">
                      {formErr}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="cafe-shimmer w-full rounded-xl bg-[#2A1A14] py-3 text-sm font-semibold text-[#F6EFE6] transition hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Newsletter signup */}
            <form
              onSubmit={handleNewsletter}
              className="rounded-2xl border border-[#C58B4E]/35 bg-[#2A1A14] p-6 text-[#F6EFE6] dark:bg-[#140B08]"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E8C9BE]">
                <Mail className="h-4 w-4 text-[#C58B4E]" /> Cafe Updates
              </div>
              <h3 className="mt-1 font-display text-xl font-bold">
                Get offers and new menu drops
              </h3>
              {subbed ? (
                <p className="mt-3 text-sm text-[#E8C9BE]">
                  You&apos;re on the list! Watch out for seasonal treats from Kamla Nagar.
                </p>
              ) : (
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 rounded-xl border border-[#C58B4E]/35 bg-[#1E120E] px-4 py-2.5 text-sm text-[#F6EFE6] outline-none focus:border-[#C58B4E]"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#C58B4E] px-5 py-2.5 text-xs font-semibold text-[#1F1612] transition hover:bg-[#d89c5d] cursor-pointer whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
