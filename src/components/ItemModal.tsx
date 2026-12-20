import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Minus, Plus, X, Flame } from "lucide-react";
import { useApp } from "../context/AppContext";
import { siteConfig } from "../data/siteConfig";
import { formatRs } from "../utils/helpers";
import { VegDot } from "./VegDot";
import { SmartImage } from "./SmartImage";

export const ItemModal: React.FC = () => {
  const {
    selectedItemModal,
    closeItemModal,
    addToCart,
    favourites,
    toggleFavourite,
    cheeseBurstPrice,
  } = useApp();

  const [variantIdx, setVariantIdx] = useState(0);
  const [cheeseBurst, setCheeseBurst] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setVariantIdx(0);
    setCheeseBurst(false);
    setQuantity(1);
    setNotes("");
  }, [selectedItemModal?.item.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeItemModal();
    };
    if (selectedItemModal) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedItemModal, closeItemModal]);

  const item = selectedItemModal?.item;
  const category = selectedItemModal?.category;

  const hasVariants = !!(item?.variants && item.variants.length > 0);
  const chosenVariant = hasVariants ? item!.variants![variantIdx] : undefined;
  const basePrice = chosenVariant ? chosenVariant.price : item?.price ?? 0;
  const unitPrice = basePrice + (cheeseBurst && category?.hasCheeseBurst ? cheeseBurstPrice : 0);
  const totalPrice = unitPrice * quantity;
  const isFav = item ? favourites.includes(item.id) : false;

  const handleAdd = () => {
    if (!item || !category) return;
    addToCart({
      itemId: item.id,
      name: item.name,
      categoryId: category.id,
      variantLabel: chosenVariant?.label,
      cheeseBurst: cheeseBurst && !!category.hasCheeseBurst,
      unitPrice,
      quantity,
      notes,
    });
    closeItemModal();
  };

  return (
    <AnimatePresence>
      {item && category && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeItemModal}
            className="absolute inset-0 bg-[#1F1612]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-[#C58B4E]/30 bg-[#FBF7F1] text-[#1F1612] shadow-2xl sm:rounded-2xl dark:bg-[#2A1A14] dark:text-[#F6EFE6]"
          >
            <div className="relative aspect-[16/9] w-full">
              <SmartImage src={category.image} alt={item.name} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1612]/70 via-transparent to-transparent" />
              <button
                type="button"
                onClick={closeItemModal}
                aria-label="Close modal"
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF7F1]/90 text-[#1F1612] transition hover:bg-[#FBF7F1] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => toggleFavourite(item.id, item.name)}
                aria-label={isFav ? "Remove from favourites" : "Save to favourites"}
                className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF7F1]/90 text-[#4A2F25] transition hover:scale-105 cursor-pointer"
              >
                <Heart
                  className={`h-4 w-4 ${isFav ? "fill-[#C58B4E] text-[#C58B4E]" : ""}`}
                />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-[#4A2F25] dark:text-[#E7D8C6]/80">
                <VegDot />
                <span>{category.name}</span>
                {item.tags.includes("Spicy") && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#A6402B] dark:text-[#E89B8B]">
                      <Flame className="h-3 w-3" /> Spicy
                    </span>
                  </>
                )}
                {item.tags.includes("Most loved") && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#A66E36] dark:text-[#C58B4E]">Most loved</span>
                  </>
                )}
              </div>

              <h3 id="item-modal-title" className="mt-2 font-display text-2xl font-semibold">
                {item.name}
              </h3>
              <p className="mt-1 text-sm text-[#4A2F25]/80 dark:text-[#E7D8C6]/80">
                {category.description}
              </p>

              {/* Variants */}
              {hasVariants && (
                <div className="mt-5">
                  <p className="text-xs font-semibold text-[#4A2F25] dark:text-[#E7D8C6]">
                    Choose option
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {item.variants!.map((v, i) => (
                      <button
                        key={v.label}
                        type="button"
                        onClick={() => setVariantIdx(i)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition cursor-pointer ${
                          variantIdx === i
                            ? "border-[#C58B4E] bg-[#C58B4E]/15 text-[#2A1A14] dark:text-[#F6EFE6]"
                            : "border-[#E7D8C6] hover:border-[#C58B4E]/60 dark:border-[#4A2F25]"
                        }`}
                      >
                        <span>{v.label}</span>
                        <span className="tabular-nums text-[#A66E36] dark:text-[#C58B4E]">
                          {formatRs(v.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Pizza Cheese Burst Add-on */}
              {category.hasCheeseBurst && (
                <label className="mt-5 flex cursor-pointer items-center justify-between rounded-xl border border-[#C58B4E]/35 bg-[#E7D8C6]/35 px-4 py-3 transition hover:bg-[#E7D8C6]/55 dark:bg-[#3A251D]/70">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={cheeseBurst}
                      onChange={(e) => setCheeseBurst(e.target.checked)}
                      className="h-4 w-4 accent-[#C58B4E]"
                    />
                    <span className="text-sm font-medium">Add Cheese Burst</span>
                  </div>
                  <span className="tabular-nums text-sm font-semibold text-[#A66E36] dark:text-[#C58B4E]">
                    +{formatRs(cheeseBurstPrice)}
                  </span>
                </label>
              )}

              {/* Notes */}
              <div className="mt-5">
                <label
                  htmlFor="item-notes"
                  className="text-xs font-semibold text-[#4A2F25] dark:text-[#E7D8C6]"
                >
                  Special notes (optional)
                </label>
                <textarea
                  id="item-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Less spicy, extra oregano, allergen note..."
                  className="mt-1.5 w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6]/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                />
              </div>

              {/* Quantity + Add CTA */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7D8C6] pt-5 dark:border-[#4A2F25]">
                <div className="flex items-center gap-2 rounded-xl border border-[#C58B4E]/40 bg-[#F6EFE6] p-1 dark:bg-[#1E120E]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[#E7D8C6] dark:hover:bg-[#3A251D] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[#E7D8C6] dark:hover:bg-[#3A251D] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex-1 text-right">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="cafe-shimmer inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2A1A14] px-6 py-3 text-sm font-semibold text-[#F6EFE6] transition hover:bg-[#4A2F25] sm:w-auto dark:bg-[#C58B4E] dark:text-[#1F1612] dark:hover:bg-[#d89c5d] cursor-pointer"
                  >
                    Add to order · <span className="tabular-nums">{formatRs(totalPrice)}</span>
                  </button>
                  <p className="mt-1 text-[11px] text-[#4A2F25]/70 dark:text-[#E7D8C6]/65">
                    {siteConfig.brand.taxNote}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
