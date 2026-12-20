import React, { useState } from "react";
import { Calculator } from "lucide-react";
import { useApp } from "../context/AppContext";
import { formatRs } from "../utils/helpers";

export const BillSplitter: React.FC = () => {
  const { cartTotal } = useApp();
  const [total, setTotal] = useState<string>(cartTotal > 0 ? String(cartTotal) : "800");
  const [people, setPeople] = useState<number>(4);

  const numericTotal = Math.max(0, Number(total) || 0);
  const perPerson = people > 0 ? Math.ceil(numericTotal / people) : 0;

  return (
    <section className="border-t border-[#E7D8C6] bg-[#F6EFE6] py-16 dark:border-[#3A251D] dark:bg-[#1E120E]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#C58B4E]/30 bg-[#FBF7F1] p-6 sm:p-8 md:grid-cols-2 dark:bg-[#2A1A14]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#A66E36] dark:text-[#C58B4E]">
              <Calculator className="h-4 w-4" /> Group Dining Tool
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#2A1A14] sm:text-3xl dark:text-[#F6EFE6]">
              Bill Splitter
            </h2>
            <p className="mt-2 text-sm text-[#4A2F25]/80 dark:text-[#E7D8C6]/75">
              Out with friends? Split your total effortlessly. Remember, all D&apos;ZURT
              Cafe prices are already inclusive of taxes.
            </p>
            {cartTotal > 0 && (
              <button
                type="button"
                onClick={() => setTotal(String(cartTotal))}
                className="mt-3 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
              >
                Use current cart total ({formatRs(cartTotal)})
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-[#4A2F25] dark:text-[#E7D8C6]">
                  Total Bill (Rs)
                </label>
                <input
                  type="number"
                  min="0"
                  value={total}
                  onChange={(e) => setTotal(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-3.5 py-2.5 text-sm font-semibold tabular-nums outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#4A2F25] dark:text-[#E7D8C6]">
                  People ({people})
                </label>
                <input
                  type="range"
                  min="1"
                  max="16"
                  value={people}
                  onChange={(e) => setPeople(Number(e.target.value))}
                  className="mt-3 w-full accent-[#C58B4E]"
                />
              </div>
            </div>

            <div className="rounded-xl bg-[#2A1A14] p-4 text-center text-[#F6EFE6] dark:bg-[#1E120E]">
              <p className="text-xs text-[#E7D8C6]/80">Each person pays</p>
              <p className="mt-0.5 font-display text-3xl font-bold tabular-nums text-[#C58B4E]">
                {formatRs(perPerson)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
