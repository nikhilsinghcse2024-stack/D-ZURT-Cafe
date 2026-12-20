import React from "react";
import { ArrowRight } from "lucide-react";
import { journalArticles } from "../data/extraData";
import { SmartImage } from "../components/SmartImage";

interface JournalSectionProps {
  onOpenArticle: (slug: string) => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({ onOpenArticle }) => {
  return (
    <section
      id="journal"
      className="border-t border-[#E7D8C6] bg-[#FBF7F1] py-20 dark:border-[#3A251D] dark:bg-[#241612]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div>
          <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
            Cafe Journal
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
            Stories &amp; Agra Guides
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {journalArticles.map((art) => (
            <article
              key={art.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7D8C6] bg-[#F6EFE6] transition hover:-translate-y-1 hover:shadow-lg dark:border-[#4A2F25] dark:bg-[#2A1A14]"
            >
              <SmartImage
                src={art.image}
                alt={art.title}
                className="aspect-[16/10] w-full"
                imgClassName="group-hover:scale-105"
              />
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-medium text-[#4A2F25]/70 dark:text-[#E7D8C6]/65">
                    {art.category} · {art.date} · {art.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#2A1A14] dark:text-[#F6EFE6]">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
                    {art.excerpt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(art.slug)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
                >
                  Read article <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
