import React, { useEffect, useState } from "react";
import { Maximize2, Smartphone } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

interface MobilePreviewShellProps {
  children: React.ReactNode;
}

export const MobilePreviewShell: React.FC<MobilePreviewShellProps> = ({ children }) => {
  const isFrame =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("mobileFrame") === "1";

  const [isSmallScreen, setIsSmallScreen] = useState(
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );
  const [device, setDevice] = useState<"390" | "430" | "full">("390");

  useEffect(() => {
    const onResize = () => setIsSmallScreen(window.innerWidth < 640);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Inside the mobile iframe, on actual mobile screens, or when user chooses Full Desktop
  if (isFrame || isSmallScreen || device === "full") {
    return (
      <>
        {children}
        {!isFrame && !isSmallScreen && device === "full" && (
          <button
            type="button"
            onClick={() => setDevice("390")}
            className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#C58B4E]/50 bg-[#2A1A14] px-4 py-2.5 text-xs font-semibold text-[#F6EFE6] shadow-xl transition hover:bg-[#4A2F25] cursor-pointer"
          >
            <Smartphone className="h-3.5 w-3.5 text-[#C58B4E]" />
            Mobile Preview
          </button>
        )}
      </>
    );
  }

  const widthPx = device === "390" ? 390 : 430;
  const frameSrc = `${window.location.pathname}?mobileFrame=1${window.location.hash}`;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#231510] via-[#2A1A14] to-[#1A0F0B] px-4 py-5 text-[#F6EFE6]">
      {/* Compact Device Toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        <span className="mr-2 font-display text-sm font-semibold text-[#E8C9BE]">
          {siteConfig.brand.name} · Mobile Preview
        </span>
        <div className="inline-flex items-center gap-1 rounded-full border border-[#C58B4E]/35 bg-[#1E120E]/85 p-1 backdrop-blur">
          <button
            type="button"
            onClick={() => setDevice("390")}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
              device === "390"
                ? "bg-[#C58B4E] text-[#1F1612]"
                : "text-[#E7D8C6] hover:text-[#F6EFE6]"
            }`}
          >
            390px
          </button>
          <button
            type="button"
            onClick={() => setDevice("430")}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
              device === "430"
                ? "bg-[#C58B4E] text-[#1F1612]"
                : "text-[#E7D8C6] hover:text-[#F6EFE6]"
            }`}
          >
            430px
          </button>
          <button
            type="button"
            onClick={() => setDevice("full")}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold text-[#E7D8C6] transition hover:text-[#F6EFE6] cursor-pointer"
          >
            <Maximize2 className="h-3 w-3" /> Desktop
          </button>
        </div>
      </div>

      {/* Realistic Phone Frame hosting true mobile viewport iframe */}
      <div
        className="relative flex flex-col overflow-hidden rounded-[44px] border-[10px] border-[#110A07] bg-[#110A07] shadow-[0_28px_80px_-12px_rgba(0,0,0,0.75)] ring-1 ring-[#C58B4E]/35 transition-all duration-300"
        style={{
          width: `${widthPx + 20}px`,
          height: "min(844px, calc(100vh - 96px))",
          maxWidth: "100%",
        }}
      >
        {/* Top Speaker / Dynamic Notch */}
        <div className="relative flex h-8 shrink-0 items-center justify-between bg-[#2A1A14] px-6 text-[10px] font-semibold text-[#E7D8C6]">
          <span className="tabular-nums">11:45</span>
          <div className="h-4 w-24 rounded-full bg-[#0C0705]" aria-hidden="true" />
          <span className="tracking-tight opacity-85">5G · 100%</span>
        </div>

        {/* Live Mobile App Viewport */}
        <iframe
          key={device}
          title="D'ZURT Cafe Mobile Preview"
          src={frameSrc}
          className="h-full w-full flex-1 border-0 bg-[#F6EFE6]"
          style={{ width: `${widthPx}px` }}
        />

        {/* Bottom Home Indicator */}
        <div className="flex h-5 shrink-0 items-center justify-center bg-[#140B08]">
          <div className="h-1 w-28 rounded-full bg-[#E7D8C6]/45" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
