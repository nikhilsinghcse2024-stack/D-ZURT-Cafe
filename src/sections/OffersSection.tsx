import React, { useEffect, useState } from "react";
import { Coffee, Gift, Tag } from "lucide-react";
import { useApp } from "../context/AppContext";
import { formatRs, getWhatsAppUrl } from "../utils/helpers";

export const OffersSection: React.FC = () => {
  const { offers, saveEnquiry, showToast } = useApp();
  const [stamps, setStamps] = useState(4);
  const [voucherAmount, setVoucherAmount] = useState("500");
  const [voucherName, setVoucherName] = useState("");
  const [countdown, setCountdown] = useState({ d: 6, h: 14, m: 32, s: 10 });

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return { d: Math.max(0, prev.d - 1), h: 23, m: 59, s: 59 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!voucherName.trim()) {
      showToast("Please enter recipient name", "error");
      return;
    }
    const msg = `Hi D'ZURT Cafe, I'd like to enquire about a Rs ${voucherAmount} Gift Voucher for ${voucherName.trim()}.`;
    saveEnquiry({
      id: `ENQ-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString(),
      type: "voucher",
      name: voucherName.trim(),
      details: `Gift voucher enquiry: Rs ${voucherAmount}`,
    });
    showToast("Opening WhatsApp for gift voucher enquiry");
    setVoucherName("");
    window.open(getWhatsAppUrl(msg), "_blank", "noreferrer");
  };

  return (
    <section
      id="offers"
      className="border-t border-[#E7D8C6] bg-[#F6EFE6] py-20 dark:border-[#3A251D] dark:bg-[#1E120E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Festive Banner */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#C58B4E]/40 bg-gradient-to-r from-[#2A1A14] via-[#4A2F25] to-[#2A1A14] p-7 text-[#F6EFE6] shadow-lg md:flex-row md:items-center md:p-9">
          <div>
            <p className="font-script text-2xl text-[#E8C9BE]">
              {offers.festive.endsLabel}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              {offers.festive.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#E7D8C6]/85">
              {offers.festive.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-4 gap-2.5 text-center">
            {[
              { label: "Days", val: countdown.d },
              { label: "Hrs", val: countdown.h },
              { label: "Min", val: countdown.m },
              { label: "Sec", val: countdown.s },
            ].map((t) => (
              <div
                key={t.label}
                className="min-w-14 rounded-xl border border-[#C58B4E]/35 bg-[#1E120E]/55 px-2.5 py-2"
              >
                <p className="tabular-nums text-lg font-bold text-[#C58B4E]">
                  {String(t.val).padStart(2, "0")}
                </p>
                <p className="text-[10px] text-[#E7D8C6]/75">{t.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Heading + Offer of the day */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl border border-[#C58B4E]/40 bg-[#FBF7F1] p-6 dark:bg-[#2A1A14]">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A66E36] dark:text-[#C58B4E]">
                <Tag className="h-3.5 w-3.5" /> Offer of the Day
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#2A1A14] dark:text-[#F6EFE6]">
                {offers.offerOfTheDay.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A2F25]/85 dark:text-[#E7D8C6]/80">
                {offers.offerOfTheDay.description}
              </p>
            </div>
            <p className="mt-5 border-t border-[#E7D8C6] pt-3 text-xs font-medium text-[#A66E36] dark:border-[#4A2F25] dark:text-[#C58B4E]">
              {offers.offerOfTheDay.priceNote}
            </p>
          </div>

          {offers.perks.map((perk) => (
            <div
              key={perk.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E7D8C6] bg-[#FBF7F1] p-6 dark:border-[#4A2F25] dark:bg-[#2A1A14]"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#2A1A14] dark:text-[#F6EFE6]">
                  {perk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A2F25]/85 dark:text-[#E7D8C6]/80">
                  {perk.detail}
                </p>
              </div>
              <p className="mt-5 text-xs font-medium text-[#7A8A6A]">{perk.timing}</p>
            </div>
          ))}
        </div>

        {/* Real-item combos */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {offers.combos.map((combo) => (
            <div
              key={combo.id}
              className="rounded-2xl border border-[#E7D8C6] bg-[#FBF7F1] p-5 dark:border-[#4A2F25] dark:bg-[#2A1A14]"
            >
              <h3 className="font-display text-lg font-semibold text-[#2A1A14] dark:text-[#F6EFE6]">
                {combo.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
                {combo.itemsText}
              </p>
              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="tabular-nums text-lg font-bold text-[#A66E36] dark:text-[#C58B4E]">
                  {formatRs(combo.comboPrice)}
                </span>
                <span className="tabular-nums text-xs text-[#4A2F25]/55 line-through dark:text-[#E7D8C6]/45">
                  {formatRs(combo.regularTotal)}
                </span>
              </div>
              <p className="mt-1 text-[10px] text-[#4A2F25]/60 dark:text-[#E7D8C6]/55">
                Inclusive of all taxes · {combo.note}
              </p>
            </div>
          ))}
        </div>

        {/* Loyalty Stamp Card & Gift Voucher */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#C58B4E]/35 bg-[#FBF7F1] p-6 dark:bg-[#2A1A14]">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#A66E36] dark:text-[#C58B4E]">
                  Loyalty Card Preview
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#2A1A14] dark:text-[#F6EFE6]">
                  Sip &amp; Collect
                </h3>
              </div>
              <span className="tabular-nums text-xs font-semibold text-[#4A2F25] dark:text-[#E7D8C6]">
                {stamps}/8 stamps
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#4A2F25]/75 dark:text-[#E7D8C6]/70">
              Collect 8 visits to enjoy a complimentary Classic Hot Coffee or Classic
              Brownie (preview — ask at the counter).
            </p>
            <div className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-8">
              {Array.from({ length: 8 }).map((_, i) => {
                const filled = i < stamps;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setStamps(i + 1)}
                    aria-label={`Stamp ${i + 1}`}
                    className={`flex aspect-square items-center justify-center rounded-xl border transition cursor-pointer ${
                      filled
                        ? "border-[#C58B4E] bg-[#C58B4E] text-[#1F1612]"
                        : "border-dashed border-[#C58B4E]/45 text-[#C58B4E]/45 hover:border-[#C58B4E]"
                    }`}
                  >
                    <Coffee className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
          </div>

          <form
            onSubmit={handleVoucher}
            className="rounded-2xl border border-[#C58B4E]/35 bg-[#FBF7F1] p-6 dark:bg-[#2A1A14]"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-[#A66E36] dark:text-[#C58B4E]">
              <Gift className="h-4 w-4" /> Gift Vouchers
            </div>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#2A1A14] dark:text-[#F6EFE6]">
              Share a sweet treat
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <select
                value={voucherAmount}
                onChange={(e) => setVoucherAmount(e.target.value)}
                aria-label="Voucher amount"
                className="rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-3 py-2.5 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
              >
                <option value="500">Rs 500</option>
                <option value="1000">Rs 1,000</option>
                <option value="2000">Rs 2,000</option>
              </select>
              <input
                type="text"
                placeholder="Recipient name"
                value={voucherName}
                onChange={(e) => setVoucherName(e.target.value)}
                className="rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-3.5 py-2.5 text-sm outline-none focus:border-[#C58B4E] sm:col-span-2 dark:border-[#4A2F25] dark:bg-[#1E120E]"
              />
            </div>
            <button
              type="submit"
              className="mt-4 w-full rounded-xl bg-[#2A1A14] py-2.5 text-xs font-semibold text-[#F6EFE6] transition hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
            >
              Enquire on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
