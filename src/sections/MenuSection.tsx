import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Flame, Heart, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { useApp, MenuCategory, MenuItem } from "../context/AppContext";
import { siteConfig } from "../data/siteConfig";
import { formatRs, getItemDisplayPrice } from "../utils/helpers";
import { VegDot } from "../components/VegDot";
import { CategoryAnimation } from "../components/CategoryAnimation";

interface MenuSectionProps {
  onBack?: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onBack }) => {
  const {
    menuCategories,
    lang,
    openItemModal,
    addToCart,
    favourites,
    toggleFavourite,
    menuFilterOverride,
    setMenuFilterOverride,
    cheeseBurstPrice,
  } = useApp();

  const [activeCatId, setActiveCatId] = useState<string>(menuCategories[0]?.id || "burger");
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState<"all" | "under150" | "150to200" | "over200">("all");
  const [tagFilter, setTagFilter] = useState<"all" | "Most loved" | "Spicy" | "Cheesy" | "favs">("all");
  const [sortBy, setSortBy] = useState<"default" | "low-high" | "high-low" | "az">("default");
  const [popId, setPopId] = useState<string | null>(null);
  const [isFiltering, setIsFiltering] = useState(false);

  const catBarRef = useRef<HTMLDivElement>(null);

  // React to mood filter overrides
  useEffect(() => {
    if (menuFilterOverride?.query) setSearch(menuFilterOverride.query);
    if (menuFilterOverride?.onlyFavs) setTagFilter("favs");
    if (menuFilterOverride?.categories && menuFilterOverride.categories.length > 0) {
      setActiveCatId(menuFilterOverride.categories[0]);
    }
  }, [menuFilterOverride]);

  const clearAllFilters = () => {
    setSearch("");
    setPriceFilter("all");
    setTagFilter("all");
    setSortBy("default");
    setMenuFilterOverride(null);
  };

  // Subtle skeleton transition when changing filters
  useEffect(() => {
    setIsFiltering(true);
    const id = window.setTimeout(() => setIsFiltering(false), 120);
    return () => window.clearTimeout(id);
  }, [priceFilter, tagFilter, sortBy, menuFilterOverride]);

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    const overrideCats = menuFilterOverride?.categories;

    return menuCategories
      .filter((cat) => (!overrideCats || overrideCats.includes(cat.id)))
      .map((cat) => {
        let items = cat.items.filter((item) => {
          if (q && !item.name.toLowerCase().includes(q) && !cat.name.toLowerCase().includes(q)) {
            return false;
          }
          const minPrice = getItemDisplayPrice(item).min;
          if (priceFilter === "under150" && minPrice >= 150) return false;
          if (priceFilter === "150to200" && (minPrice < 150 || minPrice > 200)) return false;
          if (priceFilter === "over200" && minPrice <= 200) return false;
          if (tagFilter === "favs" && !favourites.includes(item.id)) return false;
          if (
            tagFilter !== "all" &&
            tagFilter !== "favs" &&
            !item.tags.includes(tagFilter)
          ) {
            return false;
          }
          return true;
        });

        if (sortBy === "low-high") {
          items = [...items].sort(
            (a, b) => getItemDisplayPrice(a).min - getItemDisplayPrice(b).min
          );
        } else if (sortBy === "high-low") {
          items = [...items].sort(
            (a, b) => getItemDisplayPrice(b).min - getItemDisplayPrice(a).min
          );
        } else if (sortBy === "az") {
          items = [...items].sort((a, b) => a.name.localeCompare(b.name));
        }

        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [menuCategories, search, priceFilter, tagFilter, sortBy, favourites, menuFilterOverride]);

  // Sticky scroll-spy for active category tab
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) {
          const id = visible.target.getAttribute("data-cat-id");
          if (id) setActiveCatId(id);
        }
      },
      { rootMargin: "-140px 0px -65% 0px", threshold: 0.01 }
    );
    document.querySelectorAll("[data-cat-section]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [filteredCategories]);

  const scrollToCat = (catId: string) => {
    setActiveCatId(catId);
    const el = document.getElementById(`menu-cat-${catId}`);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 170;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleQuickAdd = (item: MenuItem, category: MenuCategory) => {
    const hasChoices =
      (item.variants && item.variants.length > 0) || !!category.hasCheeseBurst;
    if (hasChoices) {
      openItemModal(item, category);
      return;
    }
    addToCart({
      itemId: item.id,
      name: item.name,
      categoryId: category.id,
      unitPrice: item.price ?? 0,
      quantity: 1,
    });
    setPopId(item.id);
    window.setTimeout(() => setPopId((curr) => (curr === item.id ? null : curr)), 650);
  };

  const totalItemsVisible = filteredCategories.reduce((a, c) => a + c.items.length, 0);
  const hasFilters =
    search.trim() !== "" ||
    priceFilter !== "all" ||
    tagFilter !== "all" ||
    sortBy !== "default" ||
    !!menuFilterOverride;

  return (
    <section
      id="menu"
      className="border-t border-[#E7D8C6] bg-[#FBF7F1] py-12 sm:py-16 dark:border-[#3A251D] dark:bg-[#241612]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </button>
        )}
        {/* Heading */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
              100% Pure Vegetarian
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
              Digital Menu
            </h2>
            <p className="mt-1.5 text-sm text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
              All prices in Rs and <strong>{siteConfig.brand.taxNote.toLowerCase()}</strong>.
              Showing <span className="tabular-nums font-semibold">{totalItemsVisible}</span>{" "}
              dishes across{" "}
              <span className="tabular-nums font-semibold">{filteredCategories.length}</span>{" "}
              categories.
            </p>
          </div>
          {hasFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C58B4E]/45 px-3 py-1.5 text-xs font-semibold text-[#A66E36] hover:bg-[#E7D8C6]/60 dark:text-[#C58B4E] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" /> Reset filters
            </button>
          )}
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-[#E7D8C6] bg-[#F6EFE6] p-4 lg:grid-cols-12 dark:border-[#4A2F25] dark:bg-[#1E120E]">
          <div className="relative lg:col-span-4">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C58B4E]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes (e.g., pasta, momos, waffle)..."
              className="w-full rounded-xl border border-[#E7D8C6] bg-[#FBF7F1] py-2.5 pr-4 pl-10 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#2A1A14]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:col-span-5">
            {(
              [
                { id: "all", label: "All" },
                { id: "Most loved", label: "Most loved" },
                { id: "Spicy", label: "Spicy" },
                { id: "Cheesy", label: "Cheesy" },
                { id: "favs", label: `Favourites (${favourites.length})` },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setTagFilter(btn.id)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                  tagFilter === btn.id
                    ? "bg-[#2A1A14] text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612]"
                    : "bg-[#FBF7F1] text-[#4A2F25] hover:bg-[#E7D8C6]/70 dark:bg-[#2A1A14] dark:text-[#E7D8C6]"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 lg:col-span-3">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#C58B4E]" />
            <select
              aria-label="Filter by price"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as typeof priceFilter)}
              className="w-1/2 rounded-xl border border-[#E7D8C6] bg-[#FBF7F1] px-2.5 py-2 text-xs font-medium outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#2A1A14]"
            >
              <option value="all">Any price</option>
              <option value="under150">Under Rs 150</option>
              <option value="150to200">Rs 150 – 200</option>
              <option value="over200">Over Rs 200</option>
            </select>
            <select
              aria-label="Sort items"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="w-1/2 rounded-xl border border-[#E7D8C6] bg-[#FBF7F1] px-2.5 py-2 text-xs font-medium outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#2A1A14]"
            >
              <option value="default">Sort: Curated</option>
              <option value="low-high">Price: Low–High</option>
              <option value="high-low">Price: High–Low</option>
              <option value="az">Name: A–Z</option>
            </select>
          </div>
        </div>

        {/* Sticky Category Tabs (scroll-spy) */}
        <div className="sticky top-[76px] z-20 -mx-4 mt-5 border-y border-[#E7D8C6]/80 bg-[#FBF7F1]/95 px-4 py-2.5 backdrop-blur-md sm:top-[96px] sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 dark:border-[#3A251D] dark:bg-[#241612]/95">
          <div ref={catBarRef} className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {filteredCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToCat(cat.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCatId === cat.id
                    ? "bg-[#C58B4E] text-[#1F1612] shadow-sm"
                    : "text-[#4A2F25] hover:bg-[#E7D8C6]/70 dark:text-[#E7D8C6] dark:hover:bg-[#3A251D]"
                }`}
              >
                {lang === "hi" ? cat.hindiName : cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Categories & Item Cards */}
        <div className="mt-10 space-y-14">
          {isFiltering ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-2xl bg-[#E7D8C6]/50 dark:bg-[#3A251D]/60"
                />
              ))}
            </div>
          ) : filteredCategories.length === 0 ? (
            <div className="rounded-2xl border border-[#E7D8C6] bg-[#F6EFE6] py-16 text-center dark:border-[#4A2F25] dark:bg-[#1E120E]">
              <p className="font-display text-xl font-semibold">No dishes match your filter</p>
              <p className="mt-2 text-sm text-[#4A2F25]/75 dark:text-[#E7D8C6]/75">
                Try clearing filters or searching another keyword.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 rounded-xl bg-[#2A1A14] px-5 py-2.5 text-xs font-semibold text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
              >
                Show Full Menu
              </button>
            </div>
          ) : (
            filteredCategories.map((cat) => (
              <div
                key={cat.id}
                id={`menu-cat-${cat.id}`}
                data-cat-section="true"
                data-cat-id={cat.id}
                className="scroll-mt-44"
              >
                {/* Animated Category Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C58B4E]/30 pb-4">
                  <div className="flex items-center gap-3.5">
                    <CategoryAnimation
                      type={cat.id}
                      gifUrl={cat.gifUrl}
                      alt={cat.name}
                    />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#2A1A14] sm:text-3xl dark:text-[#F6EFE6]">
                        {lang === "hi" ? cat.hindiName : cat.name}
                      </h3>
                      <p className="text-xs text-[#4A2F25]/75 sm:text-sm dark:text-[#E7D8C6]/70">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                  {cat.hasCheeseBurst && (
                    <span className="text-xs font-medium text-[#A66E36] dark:text-[#C58B4E]">
                      Cheese Burst +{formatRs(cheeseBurstPrice)}
                    </span>
                  )}
                </div>

                {/* Items Grid */}
                <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                  {cat.items.map((item) => {
                    const priceInfo = getItemDisplayPrice(item);
                    const isFav = favourites.includes(item.id);
                    const hasVariants = !!(item.variants && item.variants.length > 0);
                    return (
                      <article
                        key={item.id}
                        className="group relative flex flex-col justify-between rounded-2xl border border-[#E7D8C6] bg-[#F6EFE6] p-4 transition hover:border-[#C58B4E]/60 hover:shadow-md dark:border-[#4A2F25] dark:bg-[#2A1A14]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => openItemModal(item, cat)}
                            className="flex-1 text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-2 text-[11px] text-[#4A2F25]/75 dark:text-[#E7D8C6]/70">
                              <span className="hover-wiggle inline-flex">
                                <VegDot />
                              </span>
                              {item.tags.includes("Most loved") && (
                                <span className="font-medium text-[#A66E36] dark:text-[#C58B4E]">
                                  Most loved
                                </span>
                              )}
                              {item.tags.includes("Spicy") && (
                                <span className="inline-flex items-center gap-0.5 text-[#A6402B] dark:text-[#E89B8B]">
                                  <Flame className="h-3 w-3" /> Spicy
                                </span>
                              )}
                              {item.tags.includes("Cheesy") && !item.tags.includes("Most loved") && (
                                <span className="text-[#A66E36] dark:text-[#C58B4E]">Cheesy</span>
                              )}
                            </div>
                            <h4 className="mt-1.5 font-display text-base font-semibold text-[#2A1A14] transition group-hover:text-[#A66E36] dark:text-[#F6EFE6] dark:group-hover:text-[#C58B4E]">
                              {item.name}
                            </h4>
                            {hasVariants && (
                              <p className="mt-1 text-[11px] text-[#4A2F25]/75 dark:text-[#E7D8C6]/70">
                                {item
                                  .variants!.map((v) => `${v.label} ${formatRs(v.price)}`)
                                  .join("  /  ")}
                              </p>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleFavourite(item.id, item.name)}
                            aria-label={isFav ? "Remove favourite" : "Save favourite"}
                            className="rounded-lg p-1 text-[#4A2F25]/45 transition hover:text-[#C58B4E] dark:text-[#E7D8C6]/45 cursor-pointer"
                          >
                            <Heart
                              className={`h-4 w-4 ${isFav ? "fill-[#C58B4E] text-[#C58B4E]" : ""}`}
                            />
                          </button>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E7D8C6]/70 pt-3 dark:border-[#4A2F25]/70">
                          <div>
                            <p className="text-sm font-semibold tabular-nums text-[#2A1A14] dark:text-[#F6EFE6]">
                              {priceInfo.text}
                            </p>
                            <p className="text-[10px] text-[#4A2F25]/65 dark:text-[#E7D8C6]/60">
                              {siteConfig.brand.taxNote}
                            </p>
                          </div>

                          <div className="relative">
                            <AnimatePresence>
                              {popId === item.id && (
                                <motion.span
                                  initial={{ opacity: 0, y: 0, scale: 0.7 }}
                                  animate={{ opacity: 1, y: -26, scale: 1 }}
                                  exit={{ opacity: 0, y: -40 }}
                                  className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 text-xs font-bold text-[#2E7D32] dark:text-[#8CD490]"
                                >
                                  +1
                                </motion.span>
                              )}
                            </AnimatePresence>
                            <button
                              type="button"
                              onClick={() => handleQuickAdd(item, cat)}
                              className="inline-flex items-center gap-1 rounded-xl border border-[#C58B4E]/50 bg-[#FBF7F1] px-3 py-1.5 text-xs font-semibold text-[#2A1A14] transition hover:bg-[#2A1A14] hover:text-[#F6EFE6] dark:bg-[#1E120E] dark:text-[#F6EFE6] dark:hover:bg-[#C58B4E] dark:hover:text-[#1F1612] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              {hasVariants || cat.hasCheeseBurst ? "Options" : "Add"}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
