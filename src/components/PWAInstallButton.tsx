import React, { useState } from "react";
import { Download, X } from "lucide-react";
import { usePWAInstall } from "../hooks/usePWAInstall";

export const PWAInstallButton: React.FC<{ inverse?: boolean }> = ({ inverse = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          inverse
            ? "border-[#C58B4E]/50 text-[#F6EFE6] hover:bg-[#C58B4E]/20"
            : "border-[#C58B4E]/40 text-[#2A1A14] hover:bg-[#E7D8C6]/60 dark:text-[#F6EFE6] dark:hover:bg-[#3A251D]"
        }`}
      >
        <Download className="h-3.5 w-3.5 text-[#C58B4E]" />
        Install App
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            inverse
              ? "border-[#C58B4E]/50 text-[#F6EFE6] hover:bg-[#C58B4E]/20"
              : "border-[#C58B4E]/40 text-[#2A1A14] hover:bg-[#E7D8C6]/60 dark:text-[#F6EFE6] dark:hover:bg-[#3A251D]"
          }`}
        >
          <Download className="h-3.5 w-3.5 text-[#C58B4E]" />
          Add to Home Screen
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="relative w-full max-w-sm rounded-2xl border border-[#C58B4E]/30 bg-[#FBF7F1] p-6 text-[#1F1612] shadow-2xl dark:bg-[#2A1A14] dark:text-[#F6EFE6]">
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close"
                className="absolute top-4 right-4 rounded-lg p-1 text-[#4A2F25] hover:bg-[#E7D8C6] dark:text-[#E7D8C6] dark:hover:bg-[#4A2F25]"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-display text-lg font-semibold">Install D&apos;ZURT Cafe</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A2F25] dark:text-[#E7D8C6]">
                1. Tap the <strong>Share</strong> button in your Safari toolbar.
                <br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-lg bg-[#2A1A14] py-2.5 text-sm font-medium text-[#F6EFE6] transition-colors hover:bg-[#4A2F25] dark:bg-[#C58B4E] dark:text-[#1F1612]"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
