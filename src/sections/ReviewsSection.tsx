import React, { useState } from "react";
import { ExternalLink, Star } from "lucide-react";
import { realGoogleReviews, whatGuestsLove } from "../data/reviews";
import { siteConfig } from "../data/siteConfig";

export const ReviewsSection: React.FC = () => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section
      id="reviews"
      className="border-t border-[#E7D8C6] bg-[#FBF7F1] py-20 dark:border-[#3A251D] dark:bg-[#241612]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header & overall Google badge */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
              Real Google Reviews
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
              Voices from Kamla Nagar
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#C58B4E]/35 bg-[#F6EFE6] px-5 py-3.5 dark:bg-[#2A1A14]">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-[#C58B4E] text-[#C58B4E]" />
              <span className="font-display text-2xl font-bold tabular-nums text-[#2A1A14] dark:text-[#F6EFE6]">
                {siteConfig.reviews.ratingValue}
              </span>
            </div>
            <div className="text-xs leading-tight text-[#4A2F25] dark:text-[#E7D8C6]">
              <p className="font-semibold">Google Rating</p>
              <p className="opacity-75">
                {siteConfig.reviews.reviewCount} reviews
              </p>
            </div>
          </div>
        </div>

        {/* What guests love strip */}
        <div className="mt-8 border-y border-[#E7D8C6] py-4 dark:border-[#3A251D]">
          <p className="text-xs font-semibold text-[#A66E36] dark:text-[#C58B4E]">
            What guests love
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#2A1A14] dark:text-[#F6EFE6]">
            {whatGuestsLove.join("  ·  ")}
          </p>
        </div>

        {/* Exact 5 real Google reviews — NO overall star count per card, NO price chips */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {realGoogleReviews.map((rev) => {
            const isOpen = !!expanded[rev.id];
            const isLong = rev.text.length > 220;
            const shownText =
              isLong && !isOpen ? `${rev.text.slice(0, 220)}…` : rev.text;

            return (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E7D8C6] bg-[#F6EFE6] p-6 dark:border-[#4A2F25] dark:bg-[#2A1A14]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2A1A14] text-xs font-bold text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612]">
                        {rev.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#2A1A14] dark:text-[#F6EFE6]">
                          {rev.author}
                        </p>
                        <p className="text-[11px] text-[#4A2F25]/75 dark:text-[#E7D8C6]/70">
                          {rev.badge} · {rev.meta} · {rev.timeAgo}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold tracking-tight text-[#4285F4]">
                      Google
                    </span>
                  </div>

                  {/* Sub-rating gold chips ONLY */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-md bg-[#C58B4E]/15 px-2.5 py-1 text-[11px] font-semibold text-[#7A4D1E] dark:text-[#E8C9BE]">
                      Food {rev.ratings.food}
                    </span>
                    <span className="rounded-md bg-[#C58B4E]/15 px-2.5 py-1 text-[11px] font-semibold text-[#7A4D1E] dark:text-[#E8C9BE]">
                      Service {rev.ratings.service}
                    </span>
                    <span className="rounded-md bg-[#C58B4E]/15 px-2.5 py-1 text-[11px] font-semibold text-[#7A4D1E] dark:text-[#E8C9BE]">
                      Atmosphere {rev.ratings.atmosphere}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4A2F25] dark:text-[#E7D8C6]/90">
                    &ldquo;{shownText}&rdquo;
                  </p>
                  {isLong && (
                    <button
                      type="button"
                      onClick={() => toggle(rev.id)}
                      className="mt-2 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
                    >
                      {isOpen ? "Show less" : "Read more"}
                    </button>
                  )}
                </div>

                <div className="mt-5 border-t border-[#E7D8C6]/80 pt-3 text-[11px] text-[#4A2F25]/70 dark:border-[#4A2F25] dark:text-[#E7D8C6]/65">
                  <p>{rev.visitContext}</p>
                  {rev.recommended && (
                    <p className="mt-1 font-medium text-[#2A1A14] dark:text-[#F6EFE6]">
                      Recommended dishes: {rev.recommended}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Google action buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={siteConfig.reviews.googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2A1A14] px-6 py-3 text-sm font-semibold text-[#F6EFE6] transition hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612]"
          >
            See all reviews on Google <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.reviews.writeReviewUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#C58B4E]/50 px-6 py-3 text-sm font-semibold text-[#2A1A14] transition hover:bg-[#E7D8C6]/60 dark:text-[#F6EFE6]"
          >
            Write a review on Google <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
