import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Instagram, Users, X, Coffee } from "lucide-react";
import { galleryItems } from "../data/extraData";
import { siteConfig } from "../data/siteConfig";
import { SmartImage } from "../components/SmartImage";

export const GalleryAmbience: React.FC = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<(typeof galleryItems)[0] | null>(null);

  const tabs = ["All", "Food", "Drinks", "Desserts", "Ambience", "Events"];
  const visible =
    filter === "All" ? galleryItems : galleryItems.filter((g) => g.category === filter);

  return (
    <section
      id="gallery"
      className="border-t border-[#E7D8C6] bg-[#F6EFE6] py-20 dark:border-[#3A251D] dark:bg-[#1E120E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Ambience highlight cards */}
        <div className="mb-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              icon: <Users className="h-5 w-5 text-[#C58B4E]" />,
              title: "Made for Friends",
              text: "Shareable tandoori momos, Mexican nachos chaat, fries, and lively evening catch-ups.",
            },
            {
              icon: <Heart className="h-5 w-5 text-[#C58B4E]" />,
              title: "Cosy for Couples",
              text: "Warm amber lighting, quiet corners, thick hot chocolate, and slow unhurried evenings.",
            },
            {
              icon: <Coffee className="h-5 w-5 text-[#C58B4E]" />,
              title: "Welcoming for Family",
              text: "Kid-friendly, wheelchair accessible, and 100% pure vegetarian dishes everyone enjoys.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-[#C58B4E]/28 bg-[#FBF7F1] p-6 dark:bg-[#2A1A14]"
            >
              {card.icon}
              <h3 className="mt-3 font-display text-xl font-semibold text-[#2A1A14] dark:text-[#F6EFE6]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
                {card.text}
              </p>
            </div>
          ))}
        </div>

        {/* Gallery heading & filters */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
              Inside D&apos;ZURT
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
              Gallery &amp; Moments
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  filter === tab
                    ? "bg-[#2A1A14] text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612]"
                    : "bg-[#FBF7F1] text-[#4A2F25] hover:bg-[#E7D8C6]/70 dark:bg-[#2A1A14] dark:text-[#E7D8C6]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style grid */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {visible.map((g, i) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setLightbox(g)}
              className={`group relative overflow-hidden rounded-2xl text-left cursor-pointer ${
                i === 0 || i === 3 ? "md:row-span-2" : ""
              }`}
            >
              <SmartImage
                src={g.image}
                alt={g.title}
                className={`h-full w-full ${i === 0 || i === 3 ? "min-h-[260px]" : "aspect-[4/3]"}`}
                imgClassName="group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#1F1612]/80 via-transparent to-transparent p-3.5 opacity-90 transition group-hover:opacity-100">
                <p className="text-[10px] font-medium text-[#E8C9BE]">{g.category}</p>
                <p className="text-xs font-semibold text-[#F6EFE6]">{g.title}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Conditional Instagram grid link (hidden while social.instagram is empty) */}
        {siteConfig.social.instagram && (
          <div className="mt-10 text-center">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#C58B4E]/50 px-5 py-2.5 text-sm font-semibold text-[#2A1A14] transition hover:bg-[#E7D8C6]/60 dark:text-[#F6EFE6]"
            >
              <Instagram className="h-4 w-4 text-[#C58B4E]" /> Follow us on Instagram
            </a>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#2A1A14]"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="max-h-[75vh] w-full object-cover"
              />
              <div className="p-4 text-[#F6EFE6]">
                <p className="text-xs text-[#E8C9BE]">{lightbox.category}</p>
                <p className="font-display text-lg font-semibold">{lightbox.title}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
