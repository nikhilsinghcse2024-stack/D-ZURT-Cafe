import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { siteConfig } from "../data/siteConfig";
import { formatRs, getWhatsAppUrl, triggerCelebrationConfetti } from "../utils/helpers";
import { VegDot } from "./VegDot";

interface CartDrawerProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onNavigate }) => {
  const {
    cart,
    cartTotal,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    clearCart,
    saveOrder,
    orders,
    reorder,
    showToast,
  } = useApp();

  const [orderType, setOrderType] = useState<"takeaway" | "delivery">("takeaway");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [instructions, setInstructions] = useState("");
  const [error, setError] = useState("");
  const [confirmedWaUrl, setConfirmedWaUrl] = useState<string | null>(null);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (orderType === "delivery" && address.trim().length < 8) {
      setError("Please enter your delivery address in Agra.");
      return;
    }

    const lines = cart.map((item) => {
      const opts = [
        item.variantLabel,
        item.cheeseBurst ? "Cheese Burst (+Rs 70)" : "",
      ]
        .filter(Boolean)
        .join(", ");
      const note = item.notes ? ` [Note: ${item.notes}]` : "";
      return `• ${item.quantity}x ${item.name}${opts ? ` (${opts})` : ""} - ${formatRs(
        item.unitPrice * item.quantity
      )}${note}`;
    });

    const msg = [
      `Hi ${siteConfig.brand.name}, I'd like to place a *${
        orderType === "takeaway" ? "TAKEAWAY" : "NO-CONTACT DELIVERY"
      }* order:`,
      "",
      ...lines,
      "",
      `*Total: ${formatRs(cartTotal)} (${siteConfig.brand.taxNote})*`,
      "Payment: Pay on pickup/delivery",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      ...(orderType === "delivery" ? [`Address: ${address.trim()}`] : []),
      ...(instructions.trim() ? [`Instructions: ${instructions.trim()}`] : []),
    ].join("\n");

    const waUrl = getWhatsAppUrl(msg);
    saveOrder({
      id: `ORD-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString(),
      orderType,
      customerName: name.trim(),
      phone: phone.trim(),
      address: orderType === "delivery" ? address.trim() : undefined,
      instructions: instructions.trim() || undefined,
      items: cart,
      total: cartTotal,
    });

    setConfirmedWaUrl(waUrl);
    triggerCelebrationConfetti();
    showToast("Order ready! Opening WhatsApp to confirm.");
    clearCart();
  };

  const resetCheckout = () => {
    setConfirmedWaUrl(null);
    setError("");
  };

  const { orderOnlineUrl, zomatoUrl, swiggyUrl } = siteConfig.orderLinks;
  const hasExternalLinks = !!(orderOnlineUrl || zomatoUrl || swiggyUrl);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your Order Cart"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setCartOpen(false);
              setConfirmedWaUrl(null);
            }}
            className="absolute inset-0 bg-[#1F1612]/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#C58B4E]/30 bg-[#FBF7F1] text-[#1F1612] shadow-2xl dark:bg-[#2A1A14] dark:text-[#F6EFE6]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E7D8C6] px-6 py-4 dark:border-[#4A2F25]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#C58B4E]" />
                <h2 className="font-display text-xl font-semibold">Your Order</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  setConfirmedWaUrl(null);
                }}
                aria-label="Close cart"
                className="rounded-lg p-1.5 hover:bg-[#E7D8C6] dark:hover:bg-[#4A2F25] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {confirmedWaUrl ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-[#7A8A6A]" />
                  <h3 className="mt-4 font-display text-2xl font-semibold">
                    Order prepared!
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A2F25]/85 dark:text-[#E7D8C6]/85">
                    Tap the button below to send your full order directly to{" "}
                    {siteConfig.brand.name} on WhatsApp. Payment is collected on
                    pickup/delivery.
                  </p>
                  <a
                    href={confirmedWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2E7D32] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#256628]"
                  >
                    Send Order on WhatsApp
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={resetCheckout}
                    className="mt-3 w-full rounded-xl border border-[#C58B4E]/40 py-2.5 text-sm font-medium hover:bg-[#E7D8C6]/50 dark:hover:bg-[#3A251D] cursor-pointer"
                  >
                    Back to Cart
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag className="mx-auto h-12 w-12 text-[#C58B4E]/60" />
                  <p className="mt-4 font-display text-lg font-medium">Your bag is empty</p>
                  <p className="mt-1 text-sm text-[#4A2F25]/75 dark:text-[#E7D8C6]/75">
                    Explore our 100% vegetarian menu and add your favourites.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      onNavigate("/menu");
                    }}
                    className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#2A1A14] px-5 py-2.5 text-sm font-semibold text-[#F6EFE6] hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
                  >
                    Browse Menu
                  </button>

                  {orders.length > 0 && (
                    <div className="mt-10 border-t border-[#E7D8C6] pt-6 text-left dark:border-[#4A2F25]">
                      <p className="text-xs font-semibold text-[#4A2F25] dark:text-[#E7D8C6]">
                        Order Again
                      </p>
                      <div className="mt-3 space-y-2.5">
                        {orders.slice(0, 3).map((ord) => (
                          <div
                            key={ord.id}
                            className="flex items-center justify-between rounded-xl border border-[#E7D8C6] bg-[#F6EFE6]/60 p-3 dark:border-[#4A2F25] dark:bg-[#1E120E]"
                          >
                            <div>
                              <p className="text-xs font-semibold">
                                {ord.items.length} item(s) · {formatRs(ord.total)}
                              </p>
                              <p className="text-[11px] text-[#4A2F25]/70 dark:text-[#E7D8C6]/65">
                                {ord.items[0]?.name}
                                {ord.items.length > 1 ? ` +${ord.items.length - 1} more` : ""}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => reorder(ord)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#C58B4E]/15 px-2.5 py-1.5 text-xs font-semibold text-[#A66E36] hover:bg-[#C58B4E]/25 dark:text-[#C58B4E] cursor-pointer"
                            >
                              <RotateCcw className="h-3 w-3" /> Repeat
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Items */}
                  <ul className="space-y-3">
                    {cart.map((item) => (
                      <li
                        key={item.key}
                        className="rounded-xl border border-[#E7D8C6] bg-[#F6EFE6]/60 p-3.5 dark:border-[#4A2F25] dark:bg-[#1E120E]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-2.5">
                            <VegDot className="mt-1" />
                            <div>
                              <p className="text-sm font-semibold">{item.name}</p>
                              {(item.variantLabel || item.cheeseBurst) && (
                                <p className="mt-0.5 text-xs text-[#A66E36] dark:text-[#C58B4E]">
                                  {[
                                    item.variantLabel,
                                    item.cheeseBurst ? "Cheese Burst" : "",
                                  ]
                                    .filter(Boolean)
                                    .join(" · ")}
                                </p>
                              )}
                              {item.notes && (
                                <p className="mt-0.5 text-[11px] italic text-[#4A2F25]/70 dark:text-[#E7D8C6]/65">
                                  Note: {item.notes}
                                </p>
                              )}
                              <p className="mt-1 text-xs font-semibold tabular-nums">
                                {formatRs(item.unitPrice * item.quantity)}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-2">
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#4A2F25]/55 hover:text-[#A6402B] dark:text-[#E7D8C6]/55 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                            <div className="flex items-center gap-1 rounded-lg border border-[#C58B4E]/35 bg-[#FBF7F1] px-1 py-0.5 dark:bg-[#2A1A14]">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.key, -1)}
                                aria-label="Decrease"
                                className="p-1 hover:text-[#C58B4E] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-5 text-center text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.key, 1)}
                                aria-label="Increase"
                                className="p-1 hover:text-[#C58B4E] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Takeaway / Delivery Checkout Form */}
                  <form onSubmit={handleCheckout} className="mt-6 space-y-3 border-t border-[#E7D8C6] pt-5 dark:border-[#4A2F25]">
                    <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#E7D8C6]/60 p-1 dark:bg-[#1E120E]">
                      <button
                        type="button"
                        onClick={() => setOrderType("takeaway")}
                        className={`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                          orderType === "takeaway"
                            ? "bg-[#2A1A14] text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612]"
                            : "text-[#4A2F25] dark:text-[#E7D8C6]"
                        }`}
                      >
                        Takeaway
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderType("delivery")}
                        className={`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                          orderType === "delivery"
                            ? "bg-[#2A1A14] text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612]"
                            : "text-[#4A2F25] dark:text-[#E7D8C6]"
                        }`}
                      >
                        No-contact Delivery
                      </button>
                    </div>

                    <input
                      type="text"
                      placeholder="Your name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6]/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                    />
                    <input
                      type="tel"
                      placeholder="10-digit phone number *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6]/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                    />
                    {orderType === "delivery" && (
                      <textarea
                        rows={2}
                        placeholder="Delivery address (Kamla Nagar / nearby Agra) *"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6]/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                      />
                    )}
                    <input
                      type="text"
                      placeholder="Special instructions (optional)"
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      className="w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6]/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                    />

                    {error && (
                      <p className="text-xs font-medium text-[#A6402B] dark:text-[#E89B8B]">
                        {error}
                      </p>
                    )}

                    <div className="rounded-xl bg-[#E7D8C6]/45 p-3.5 text-sm dark:bg-[#1E120E]">
                      <div className="flex items-center justify-between font-semibold">
                        <span>Total</span>
                        <span className="tabular-nums text-base">{formatRs(cartTotal)}</span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
                        {siteConfig.brand.taxNote} · Pay on pickup/delivery (UPI, Card, Cash)
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="cafe-shimmer w-full rounded-xl bg-[#2A1A14] py-3.5 text-sm font-semibold text-[#F6EFE6] transition hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612] dark:hover:bg-[#d89c5d] cursor-pointer"
                    >
                      Place Order via WhatsApp
                    </button>
                  </form>
                </>
              )}

              {hasExternalLinks && (
                <div className="mt-6 border-t border-[#E7D8C6] pt-4 dark:border-[#4A2F25]">
                  <p className="mb-2 text-xs text-[#4A2F25]/75 dark:text-[#E7D8C6]/75">
                    Also order on
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {orderOnlineUrl && (
                      <a href={orderOnlineUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-[#C58B4E]/40 px-3 py-1.5 text-xs font-medium hover:bg-[#E7D8C6]/60">
                        Order Online
                      </a>
                    )}
                    {zomatoUrl && (
                      <a href={zomatoUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-[#C58B4E]/40 px-3 py-1.5 text-xs font-medium hover:bg-[#E7D8C6]/60">
                        Order on Zomato
                      </a>
                    )}
                    {swiggyUrl && (
                      <a href={swiggyUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-[#C58B4E]/40 px-3 py-1.5 text-xs font-medium hover:bg-[#E7D8C6]/60">
                        Order on Swiggy
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
