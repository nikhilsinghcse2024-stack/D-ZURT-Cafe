import React from "react";

interface VegDotProps {
  className?: string;
  size?: "sm" | "md";
}

export const VegDot: React.FC<VegDotProps> = ({ className = "", size = "sm" }) => {
  const outer = size === "md" ? "h-4 w-4 p-[2px]" : "h-3.5 w-3.5 p-[2px]";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[3px] border border-[#2E7D32] bg-[#FBF7F1] dark:bg-[#2A1A14] ${outer} ${className}`}
      title="100% Vegetarian"
      aria-label="Vegetarian"
    >
      <span className="h-full w-full rounded-full bg-[#2E7D32]" />
    </span>
  );
};
