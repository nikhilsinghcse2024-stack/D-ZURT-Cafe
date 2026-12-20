import React, { useMemo, useState } from "react";
import { RotateCcw, Plus } from "lucide-react";
import { quizQuestions } from "../data/extraData";
import { useApp } from "../context/AppContext";
import { getItemDisplayPrice } from "../utils/helpers";
import { VegDot } from "../components/VegDot";

export const QuizSection: React.FC = () => {
  const { menuCategories, openItemModal } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const finished = step >= quizQuestions.length;

  const recommendations = useMemo(() => {
    if (!finished) return [];
    const pool = menuCategories.flatMap((cat) =>
      cat.items.map((item) => ({ item, category: cat }))
    );

    const scored = pool.map((entry) => {
      let score = 0;
      const { item, category } = entry;
      const price = getItemDisplayPrice(item).min;

      if (answers.mood === "cosy" && ["coffee", "soups", "pasta", "lasagna"].includes(category.id))
        score += 4;
      if (answers.mood === "fresh" && ["mocktails-coolers", "salads", "shakes"].includes(category.id))
        score += 4;
      if (answers.mood === "share" && ["momos", "nachos", "fries", "chinese", "indian-starters"].includes(category.id))
        score += 4;
      if (answers.mood === "sweet" && ["brownie-town", "waffle-station", "thick-shakes", "shakes"].includes(category.id))
        score += 4;

      if (answers.hunger === "sip" && ["coffee", "mocktails-coolers", "shakes", "thick-shakes", "brownie-town"].includes(category.id))
        score += 3;
      if (answers.hunger === "light" && ["burger", "wraps", "sandwich", "fries", "garlic-bread", "nachos", "salads", "soups"].includes(category.id))
        score += 3;
      if (answers.hunger === "full" && ["pasta", "pizza", "lasagna", "rice", "chinese", "momos"].includes(category.id))
        score += 3;

      if (answers.budget === "under160" && price <= 160) score += 3;
      if (answers.budget === "mid" && price >= 160 && price <= 220) score += 3;
      if (answers.budget === "treat" && price >= 180) score += 3;

      if (answers.spice === "spicy" && item.tags.includes("Spicy")) score += 3;
      if (answers.spice === "mild" && !item.tags.includes("Spicy")) score += 2;
      if (item.tags.includes("Most loved")) score += 2;

      return { ...entry, score };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
  }, [finished, answers, menuCategories]);

  const choose = (qId: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
    setStep((s) => s + 1);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  const currentQ = quizQuestions[step];

  return (
    <section
      id="quiz"
      className="border-t border-[#E7D8C6] bg-[#F6EFE6] py-20 dark:border-[#3A251D] dark:bg-[#1E120E]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl border border-[#C58B4E]/35 bg-[#FBF7F1] p-6 shadow-sm sm:p-10 dark:bg-[#2A1A14]">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
                Can&apos;t decide?
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#2A1A14] sm:text-3xl dark:text-[#F6EFE6]">
                What should I order?
              </h2>
            </div>
            {step > 0 && (
              <button
                type="button"
                onClick={restart}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Start over
              </button>
            )}
          </div>

          {/* Progress bar */}
          <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#E7D8C6] dark:bg-[#4A2F25]">
            <div
              className="h-full rounded-full bg-[#C58B4E] transition-all duration-300"
              style={{
                width: `${Math.min(100, (step / quizQuestions.length) * 100)}%`,
              }}
            />
          </div>

          {!finished ? (
            <div className="mt-8">
              <p className="text-xs font-medium text-[#4A2F25]/70 dark:text-[#E7D8C6]/65">
                Question {step + 1} of {quizQuestions.length}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#2A1A14] sm:text-2xl dark:text-[#F6EFE6]">
                {currentQ.question}
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentQ.options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => choose(currentQ.id, opt.value)}
                    className="rounded-xl border border-[#C58B4E]/35 bg-[#F6EFE6] px-5 py-4 text-left text-sm font-medium text-[#2A1A14] transition hover:border-[#C58B4E] hover:bg-[#E7D8C6]/70 dark:bg-[#1E120E] dark:text-[#F6EFE6] dark:hover:bg-[#3A251D] cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-8">
              <p className="text-sm font-medium text-[#4A2F25] dark:text-[#E7D8C6]">
                Based on your mood, here are 3 dishes from our menu:
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {recommendations.map(({ item, category }) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#E7D8C6] bg-[#F6EFE6] p-4 dark:border-[#4A2F25] dark:bg-[#1E120E]"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-[#4A2F25]/75 dark:text-[#E7D8C6]/70">
                        <VegDot />
                        <span>{category.name}</span>
                      </div>
                      <h4 className="mt-2 font-display text-base font-semibold text-[#2A1A14] dark:text-[#F6EFE6]">
                        {item.name}
                      </h4>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#E7D8C6] pt-3 dark:border-[#4A2F25]">
                      <span className="tabular-nums text-sm font-semibold">
                        {getItemDisplayPrice(item).text}
                      </span>
                      <button
                        type="button"
                        onClick={() => openItemModal(item, category)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#2A1A14] px-2.5 py-1.5 text-xs font-semibold text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" /> Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
