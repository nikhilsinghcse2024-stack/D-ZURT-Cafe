import React from "react";

export const FloatingDoodles: React.FC<{ tone?: "light" | "dark" }> = ({
  tone = "light",
}) => {
  const stroke = tone === "dark" ? "rgba(197, 139, 78, 0.22)" : "rgba(197, 139, 78, 0.25)";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Coffee bean doodle top-left */}
      <svg
        viewBox="0 0 36 36"
        className="anim-float absolute top-10 left-[4%] h-7 w-7 opacity-60"
      >
        <ellipse cx="18" cy="18" rx="9" ry="13" transform="rotate(-24 18 18)" fill="none" stroke={stroke} strokeWidth="2" />
        <path d="M14 9c3 6-1 12 4 18" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      {/* Steam curl top-right */}
      <svg
        viewBox="0 0 36 48"
        className="anim-float-slow absolute top-16 right-[6%] h-9 w-7 opacity-55"
      >
        <path d="M12 42c-4-10 8-16 0-28" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        <path d="M24 38c-4-8 6-14 0-24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      {/* Delicate bubble/circle bottom-left */}
      <svg
        viewBox="0 0 28 28"
        className="anim-float-slow absolute bottom-12 left-[9%] h-6 w-6 opacity-50"
      >
        <circle cx="14" cy="14" r="9" fill="none" stroke={stroke} strokeWidth="1.8" strokeDasharray="3 4" />
      </svg>

      {/* Minimal 4-point star sparkle bottom-right */}
      <svg
        viewBox="0 0 28 28"
        className="anim-float absolute right-[10%] bottom-16 h-6 w-6 opacity-55"
      >
        <path d="M14 3l2.2 8.8L25 14l-8.8 2.2L14 25l-2.2-8.8L3 14l8.8-2.2L14 3z" fill="none" stroke={stroke} strokeWidth="1.6" />
      </svg>
    </div>
  );
};
