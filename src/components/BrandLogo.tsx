import React from "react";
import { siteConfig } from "../data/siteConfig";

export const BrandLogo: React.FC<{ className?: string; inverse?: boolean }> = ({
  className = "",
  inverse = false,
}) => {
  return (
    <span
      className={`font-display whitespace-nowrap shrink-0 text-xl font-bold tracking-tight sm:text-2xl ${
        inverse ? "text-[#F6EFE6]" : "text-[#2A1A14] dark:text-[#F6EFE6]"
      } ${className}`}
    >
      {siteConfig.brand.name}
    </span>
  );
};
