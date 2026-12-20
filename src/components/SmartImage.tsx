import React, { useState } from "react";
import { Coffee } from "lucide-react";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#E7D8C6] to-[#E8C9BE] text-[#4A2F25] dark:from-[#3A251D] dark:to-[#2A1A14] dark:text-[#E7D8C6] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col items-center gap-2 p-4 text-center opacity-75">
          <Coffee className="h-7 w-7 text-[#C58B4E]" />
          <span className="text-xs font-medium">{alt}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E7D8C6]/50 dark:bg-[#2A1A14] ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#E7D8C6]/70 via-[#F6EFE6]/40 to-[#E8C9BE]/50 dark:from-[#3A251D] dark:via-[#2A1A14] dark:to-[#3A251D]" />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`h-full w-full object-cover transition-all duration-500 ${
          loaded ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-105 blur-sm"
        } ${imgClassName}`}
      />
    </div>
  );
};
