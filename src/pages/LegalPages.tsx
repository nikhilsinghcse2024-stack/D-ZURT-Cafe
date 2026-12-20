import React from "react";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

interface LegalPageProps {
  type: "privacy" | "terms" | "refund" | "404";
  onHome: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, onHome }) => {
  if (type === "404") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-28 text-center">
        <p className="font-script text-3xl text-[#C58B4E]">Oops!</p>
        <h1 className="mt-2 font-display text-5xl font-bold text-[#2A1A14] dark:text-[#F6EFE6]">
          404 — Page not found
        </h1>
        <p className="mt-4 text-sm text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
          Looks like this page stepped out for a cup of hot chocolate.
        </p>
        <button
          type="button"
          onClick={onHome}
          className="mt-7 rounded-xl bg-[#2A1A14] px-6 py-3 text-sm font-semibold text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
        >
          Back to D&apos;ZURT Cafe
        </button>
      </div>
    );
  }

  const content = {
    privacy: {
      title: "Privacy Policy",
      body: [
        `At ${siteConfig.brand.name} (${siteConfig.contact.address}), we respect your privacy.`,
        "Your shopping cart, favourites, table reservations, and contact enquiries submitted through this website are stored locally in your browser's localStorage and only shared with our cafe team when you explicitly tap to send a WhatsApp message.",
        "We do not sell or share your phone number, email, or order history with third-party advertisers.",
        `For questions, contact us at ${siteConfig.contact.phoneDisplay}.`,
      ],
    },
    terms: {
      title: "Terms & Conditions",
      body: [
        `All prices displayed on the ${siteConfig.brand.name} digital menu are in INR (Rs) and are inclusive of all taxes.`,
        "Menu availability, delivery radius around Kamla Nagar, Agra, and seasonal combo offers are subject to confirmation by our team on WhatsApp or phone.",
        "Table reservations are held for 15 minutes past the reserved slot during peak weekend hours.",
      ],
    },
    refund: {
      title: "Cancellation & Refund Policy",
      body: [
        "Orders placed via WhatsApp are paid on pickup or delivery (UPI, cards, or cash) — no online payment is processed on this website.",
        "If you wish to modify or cancel a takeaway/delivery order, please call +91 79062 47946 immediately before preparation begins.",
        "If an item is missing or incorrect upon delivery, notify us within 30 minutes with a photo on WhatsApp for a prompt replacement or adjustment.",
      ],
    },
  }[type];

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <button
        type="button"
        onClick={onHome}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
      </button>
      <h1 className="mt-5 font-display text-3xl font-bold text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
        {content.title}
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#4A2F25] dark:text-[#E7D8C6]/85">
        {content.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
};
