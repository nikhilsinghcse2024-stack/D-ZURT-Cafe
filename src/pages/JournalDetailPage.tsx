import React from "react";
import { ArrowLeft } from "lucide-react";
import { journalArticles } from "../data/extraData";
import { SmartImage } from "../components/SmartImage";

interface JournalDetailPageProps {
  slug: string;
  onBack: () => void;
  onNavigate: (path: string, hash?: string) => void;
}

export const JournalDetailPage: React.FC<JournalDetailPageProps> = ({
  slug,
  onBack,
  onNavigate,
}) => {
  const article = journalArticles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Article not found</h1>
        <button
          type="button"
          onClick={onBack}
          className="mt-5 rounded-xl bg-[#2A1A14] px-5 py-2.5 text-sm font-semibold text-[#F6EFE6]"
        >
          Back to home
        </button>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Cafe Journal
      </button>

      <p className="mt-6 text-xs text-[#4A2F25]/70 dark:text-[#E7D8C6]/65">
        Home / Journal / {article.category} · {article.date} · {article.readTime}
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
        {article.title}
      </h1>

      <SmartImage
        src={article.image}
        alt={article.title}
        className="mt-7 aspect-[16/9] w-full rounded-2xl shadow-md"
      />

      <div className="mt-8 space-y-5 text-base leading-relaxed text-[#4A2F25] dark:text-[#E7D8C6]/90">
        {article.content.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-[#E7D8C6] pt-6 dark:border-[#4A2F25]">
        <button
          type="button"
          onClick={() => onNavigate("/menu")}
          className="rounded-xl bg-[#2A1A14] px-5 py-2.5 text-xs font-semibold text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
        >
          Explore Full Menu
        </button>
        <button
          type="button"
          onClick={() => onNavigate("/", "reserve")}
          className="rounded-xl border border-[#C58B4E]/50 px-5 py-2.5 text-xs font-semibold cursor-pointer"
        >
          Reserve a Table
        </button>
      </div>
    </article>
  );
};
