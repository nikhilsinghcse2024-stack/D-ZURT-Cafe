import React from "react";
import { ArrowRight } from "lucide-react";
import { moods } from "../data/extraData";
import { useApp } from "../context/AppContext";

interface MoodSectionProps {
  onSelectMood: (categories: string[]) => void;
  onOpenFullMenu: () => void;
}

export const MoodSection: React.FC<MoodSectionProps> = ({
  onSelectMood,
  onOpenFullMenu,
}) => {
  const { lang } = useApp();

  return (
    <section className="border-t border-[#E7D8C6] bg-[#F6EFE6] py-16 dark:border-[#3A251D] dark:bg-[#1E120E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
              Craving something specific?
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#2A1A14] sm:text-3xl dark:text-[#F6EFE6]">
              Explore Menu by Mood
            </h2>
          </div>
          <p className="text-xs text-[#4A2F25]/75 dark:text-[#E7D8C6]/70">
            Tap any mood to open the filtered menu
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {moods.map((mood) => (
            <button
              key={mood.id}
              type="button"
              onClick={() => onSelectMood(mood.categories)}
              className="group flex flex-col justify-between rounded-2xl border border-[#C58B4E]/28 bg-[#FBF7F1] p-5 text-left transition hover:-translate-y-0.5 hover:border-[#C58B4E] hover:shadow-md dark:bg-[#2A1A14] cursor-pointer"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#2A1A14] dark:text-[#F6EFE6]">
                  {lang === "hi" ? mood.titleHi : mood.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
                  {mood.subtitle}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#A66E36] transition group-hover:translate-x-0.5 dark:text-[#C58B4E]">
                Explore <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={onOpenFullMenu}
            className="cafe-shimmer inline-flex items-center gap-2 rounded-xl bg-[#2A1A14] px-7 py-3.5 text-sm font-semibold text-[#F6EFE6] shadow-md transition hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612] dark:hover:bg-[#d89c5d] cursor-pointer"
          >
            View Full Menu (22 Categories) <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
