import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useApp } from "../context/AppContext";
import { signatureItemIds } from "../data/menu";
import { siteConfig } from "../data/siteConfig";
import { getItemDisplayPrice } from "../utils/helpers";
import { SmartImage } from "../components/SmartImage";
import { VegDot } from "../components/VegDot";

export const SignaturePicks: React.FC = () => {
  const { menuCategories, openItemModal } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  const picks = signatureItemIds
    .map((id) => {
      for (const cat of menuCategories) {
        const found = cat.items.find((i) => i.id === id);
        if (found) return { item: found, category: cat };
      }
      return null;
    })
    .filter(Boolean) as {
    item: (typeof menuCategories)[0]["items"][0];
    category: (typeof menuCategories)[0];
  }[];

  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section
      id="signature"
      className="border-t border-[#E7D8C6] bg-[#FBF7F1] py-20 dark:border-[#3A251D] dark:bg-[#241612]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
              House Favourites
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
              Signature Picks
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Scroll left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C58B4E]/40 text-[#2A1A14] transition hover:bg-[#E7D8C6]/70 dark:text-[#F6EFE6] dark:hover:bg-[#3A251D] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Scroll right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C58B4E]/40 text-[#2A1A14] transition hover:bg-[#E7D8C6]/70 dark:text-[#F6EFE6] dark:hover:bg-[#3A251D] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="no-scrollbar mt-8 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
        >
          {picks.map(({ item, category }) => {
            const priceInfo = getItemDisplayPrice(item);
            return (
              <article
                key={item.id}
                className="group w-72 shrink-0 snap-start overflow-hidden rounded-2xl border border-[#E7D8C6] bg-[#F6EFE6] transition hover:-translate-y-1 hover:shadow-lg dark:border-[#4A2F25] dark:bg-[#2A1A14]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src={category.image}
                    alt={item.name}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-105"
                  />
                  {item.guestFavorite && (
                    <span className="absolute top-3 left-3 rounded-lg bg-[#2A1A14]/90 px-2.5 py-1 text-[11px] font-medium text-[#F6EFE6] backdrop-blur-sm">
                      Most loved by guests
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs text-[#4A2F25]/75 dark:text-[#E7D8C6]/70">
                    <VegDot />
                    <span>{category.name}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#2A1A14] dark:text-[#F6EFE6]">
                    {item.name}
                  </h3>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold tabular-nums text-[#2A1A14] dark:text-[#C58B4E]">
                        {priceInfo.text}
                      </p>
                      <p className="text-[10px] text-[#4A2F25]/65 dark:text-[#E7D8C6]/60">
                        {siteConfig.brand.taxNote}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openItemModal(item, category)}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#2A1A14] px-3.5 py-2 text-xs font-semibold text-[#F6EFE6] transition hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
