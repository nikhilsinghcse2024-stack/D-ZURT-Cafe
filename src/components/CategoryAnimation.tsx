import React from "react";

interface CategoryAnimationProps {
  type: string;
  gifUrl?: string;
  alt: string;
}

export const CategoryAnimation: React.FC<CategoryAnimationProps> = ({
  type,
  gifUrl,
  alt,
}) => {
  // If user adds a custom GIF in /public/gifs and fills gifUrl in menu.js, display it instead.
  if (gifUrl && gifUrl.trim() !== "") {
    return (
      <img
        src={gifUrl}
        alt={alt}
        loading="lazy"
        className="h-16 w-16 shrink-0 rounded-2xl border border-[#C58B4E]/35 object-cover shadow-md sm:h-[72px] sm:w-[72px]"
      />
    );
  }

  const wrapper =
    "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#E7D8C6]/75 text-[#2A1A14] border border-[#C58B4E]/35 shadow-sm sm:h-[72px] sm:w-[72px] dark:bg-[#3A251D] dark:text-[#F6EFE6]";
  const svgClass = "h-11 w-11 sm:h-12 sm:w-12";

  switch (type) {
    case "burger":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <path d="M8 18c0-7 5.5-10 12-10s12 3 12 10H8z" fill="#C58B4E" className="anim-bounce-soft" />
            <circle cx="15" cy="12.5" r="1" fill="#FBF7F1" />
            <circle cx="21" cy="11" r="1" fill="#FBF7F1" />
            <circle cx="26" cy="13" r="1" fill="#FBF7F1" />
            <path d="M8 19c4 2 8-2 12 0s8 2 12 0" stroke="#7A8A6A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <rect x="7" y="21" width="26" height="4" rx="2" fill="#4A2F25" />
            <path d="M10 21h20l-2 3-4-2-4 2-4-2-4 2z" fill="#E8B949" />
            <path d="M7 26.5h26c0 4-3 5.5-6 5.5H13c-3 0-6-1.5-6-5.5z" fill="#D4A373" />
          </svg>
        </div>
      );

    case "pizza":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <g className="anim-wiggle" style={{ transformOrigin: "20px 20px" }}>
              <path d="M20 6L33 30c-8 4-18 4-26 0L20 6z" fill="#E8B949" stroke="#C58B4E" strokeWidth="1" />
              <path d="M9 28c7 3 15 3 22 0" stroke="#8C5327" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <circle cx="18" cy="20" r="2.2" fill="#B8432E" />
              <circle cx="24" cy="23.5" r="2" fill="#B8432E" />
              <circle cx="20" cy="14" r="1.5" fill="#7A8A6A" />
              <path d="M24 19l4 3" stroke="#FBF7F1" strokeWidth="1.6" strokeLinecap="round" className="anim-cheese" />
            </g>
          </svg>
        </div>
      );

    case "lasagna":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <path d="M14 12c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.6" fill="none" strokeLinecap="round" className="anim-steam" />
            <path d="M22 12c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.6" fill="none" strokeLinecap="round" className="anim-steam-delay" />
            {/* Baking dish & distinct lasagna layers */}
            <rect x="7" y="16" width="26" height="15" rx="3" fill="#4A2F25" />
            <rect x="9" y="17" width="22" height="4" rx="1" fill="#E8B949" className="anim-bounce-soft" />
            <rect x="9" y="21.5" width="22" height="2.8" fill="#B8432E" />
            <rect x="9" y="24.5" width="22" height="2.5" fill="#F6EFE6" />
            <rect x="9" y="27" width="22" height="2.5" fill="#B8432E" />
            <rect x="5" y="16" width="3" height="3" rx="1" fill="#C58B4E" />
            <rect x="32" y="16" width="3" height="3" rx="1" fill="#C58B4E" />
          </svg>
        </div>
      );

    case "wraps":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <g className="anim-wiggle" style={{ transformOrigin: "20px 22px" }}>
              {/* Diagonal rolled tortilla wrap */}
              <path d="M10 27L22 9c2-2 6-1 8 1s2 5 0 7L17 33c-3 2-8-3-7-6z" fill="#E5C89B" stroke="#A66E36" strokeWidth="1.4" />
              {/* Open top showing fresh veg filling */}
              <ellipse cx="26" cy="13" rx="5.5" ry="3.5" transform="rotate(35 26 13)" fill="#FBF7F1" stroke="#A66E36" strokeWidth="1.2" />
              <circle cx="25" cy="12" r="2" fill="#7A8A6A" />
              <circle cx="28" cy="13.5" r="1.6" fill="#C94F35" />
              <circle cx="24" cy="14.5" r="1.4" fill="#E8B949" />
              {/* Fold seam */}
              <path d="M12 24l9 6" stroke="#C58B4E" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          </svg>
        </div>
      );

    case "quesadilla":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            {/* Folded grilled half-moon tortilla with melted cheese peeking out */}
            <path d="M6 27c0-9 6.5-16 14-16s14 7 14 16H6z" fill="#D9A86C" stroke="#8C5327" strokeWidth="1.5" className="anim-bounce-soft" />
            {/* Grill stripes */}
            <line x1="13" y1="15" x2="10" y2="26" stroke="#8C5327" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
            <line x1="20" y1="12" x2="18" y2="26" stroke="#8C5327" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
            <line x1="27" y1="15" x2="26" y2="26" stroke="#8C5327" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
            {/* Melting cheese edge */}
            <path d="M7 27h26l-2 2.5-4-1.5-4 2-4-2-4 2-4-1.5z" fill="#E8B949" className="anim-cheese" />
            <circle cx="15" cy="27" r="1.3" fill="#7A8A6A" />
            <circle cx="25" cy="27" r="1.3" fill="#B8432E" />
          </svg>
        </div>
      );

    case "sandwich":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <g className="anim-bounce-soft">
              {/* Triangular club sandwich layers */}
              <path d="M7 28L20 11l13 17H7z" fill="#E5C89B" stroke="#8C5327" strokeWidth="1.5" strokeLinejoin="round" />
              <line x1="9.5" y1="24" x2="30.5" y2="24" stroke="#7A8A6A" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="11.5" y1="21" x2="28.5" y2="21" stroke="#E8B949" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="13.5" y1="18" x2="26.5" y2="18" stroke="#C94F35" strokeWidth="1.8" strokeLinecap="round" />
              {/* Toothpick */}
              <line x1="20" y1="6" x2="20" y2="12" stroke="#4A2F25" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="20" cy="6" r="1.7" fill="#C94F35" />
            </g>
          </svg>
        </div>
      );

    case "nachos":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <path d="M9 28l7-15 7 15H9z" fill="#C58B4E" className="anim-bounce-soft" />
            <path d="M17 28l7-14 7 14H17z" fill="#E8B949" stroke="#8C5327" strokeWidth="1.2" />
            <path d="M12 24c4 1 6-1 10 0s4 1 8 0" stroke="#B8432E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <path d="M8 29c7 4 17 4 24 0" stroke="#4A2F25" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "pasta":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <ellipse cx="20" cy="26" rx="13" ry="6.5" fill="#4A2F25" />
            <path d="M10 24c3-5.5 17-5.5 20 0" stroke="#E8B949" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            <path d="M12 26c4-3.5 12-3.5 16 0" stroke="#C58B4E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <circle cx="16" cy="23" r="1.2" fill="#7A8A6A" />
            <circle cx="24" cy="23.5" r="1.2" fill="#B8432E" />
            <g className="anim-twirl">
              <line x1="20" y1="6" x2="20" y2="21" stroke="#C58B4E" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M16 14h8" stroke="#E8B949" strokeWidth="2.6" strokeLinecap="round" />
            </g>
          </svg>
        </div>
      );

    case "fries":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <g className="anim-shake-fry">
              <rect x="12" y="9" width="3.5" height="14" rx="1" fill="#E8B949" />
              <rect x="16.5" y="6.5" width="3.5" height="16" rx="1" fill="#C58B4E" />
              <rect x="21" y="8" width="3.5" height="15" rx="1" fill="#E8B949" />
              <rect x="25" y="10" width="3.5" height="13" rx="1" fill="#C58B4E" />
            </g>
            <path d="M10 19h20l-2.5 14h-15L10 19z" fill="#B8432E" />
            <path d="M11 24h18" stroke="#F6EFE6" strokeWidth="1.2" opacity="0.5" />
          </svg>
        </div>
      );

    case "garlic-bread":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <path d="M14 11c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.6" fill="none" strokeLinecap="round" className="anim-steam" />
            <path d="M23 11c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.6" fill="none" strokeLinecap="round" className="anim-steam-delay" />
            {/* Toasted baguette slice */}
            <rect x="6" y="16" width="28" height="14" rx="6" fill="#C58B4E" stroke="#8C5327" strokeWidth="1.4" className="anim-bounce-soft" />
            <rect x="9" y="18.5" width="22" height="9" rx="4" fill="#F2D7A0" />
            {/* Melted butter + herb flecks */}
            <circle cx="14" cy="22" r="1.3" fill="#7A8A6A" />
            <circle cx="20" cy="24" r="1.4" fill="#7A8A6A" />
            <circle cx="25" cy="21.5" r="1.2" fill="#7A8A6A" />
            <line x1="16" y1="20" x2="22" y2="20" stroke="#E8B949" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "momos":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <path d="M15 11c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.8" fill="none" strokeLinecap="round" className="anim-steam" />
            <path d="M23 11c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.8" fill="none" strokeLinecap="round" className="anim-steam-delay" />
            <path d="M7 27c0-7.5 5.5-13 13-13s13 5.5 13 13H7z" fill="#FBF7F1" stroke="#4A2F25" strokeWidth="2" className="anim-bounce-soft" />
            <path d="M13.5 16.5c2 3.5 4.2 3.5 6.5 0 2.3 3.5 4.5 3.5 6.5 0" stroke="#C58B4E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <line x1="8" y1="30" x2="32" y2="30" stroke="#8C5327" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "salads":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <g className="anim-wiggle" style={{ transformOrigin: "20px 18px" }}>
              <path d="M11 19c0-6 6-8 9-3 3-5 9-3 9 3" stroke="#5A8F4A" strokeWidth="3.2" fill="none" strokeLinecap="round" />
              <circle cx="15" cy="17" r="2.2" fill="#C94F35" />
              <circle cx="24" cy="16.5" r="2" fill="#E8B949" />
            </g>
            <path d="M8 21h24c0 7-5.5 11.5-12 11.5S8 28 8 21z" fill="#4A2F25" />
          </svg>
        </div>
      );

    case "chinese":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            {/* Chopsticks lifting bouncing noodles */}
            <g className="anim-bounce-soft">
              <line x1="16" y1="5" x2="29" y2="14" stroke="#8C5327" strokeWidth="2" strokeLinecap="round" />
              <line x1="19" y1="4" x2="32" y2="12" stroke="#4A2F25" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M16 11v9M20 12v8M24 13v7" stroke="#E8B949" strokeWidth="2" strokeLinecap="round" />
            </g>
            {/* Takeout noodle box */}
            <path d="M9 19h22l-3 14H12L9 19z" fill="#FBF7F1" stroke="#B8432E" strokeWidth="2" />
            <path d="M13 26c3-2 11-2 14 0" stroke="#B8432E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "rice":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <path d="M16 11c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.6" fill="none" strokeLinecap="round" className="anim-steam" />
            <path d="M23 11c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.6" fill="none" strokeLinecap="round" className="anim-steam-delay" />
            {/* Fluffy rice mound */}
            <path d="M9 21c0-6 5-10 11-10s11 4 11 10H9z" fill="#FBF7F1" stroke="#D4C2AD" strokeWidth="1.2" className="anim-bounce-soft" />
            {/* Fried rice herb & carrot flecks */}
            <circle cx="15" cy="17" r="1.2" fill="#7A8A6A" />
            <circle cx="21" cy="15" r="1.2" fill="#C94F35" />
            <circle cx="25" cy="18" r="1.2" fill="#E8B949" />
            {/* Ceramic bowl */}
            <path d="M7 21h26c0 7.5-5.8 11.5-13 11.5S7 28.5 7 21z" fill="#4A2F25" />
          </svg>
        </div>
      );

    case "soups":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <path d="M14 13c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.8" fill="none" strokeLinecap="round" className="anim-steam" />
            <path d="M22 13c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.8" fill="none" strokeLinecap="round" className="anim-steam-delay" />
            <line x1="25" y1="9" x2="31" y2="21" stroke="#C58B4E" strokeWidth="2" strokeLinecap="round" />
            <path d="M7 20h26c0 8-5.8 12.5-13 12.5S7 28 7 20z" fill="#4A2F25" />
            <ellipse cx="20" cy="20" rx="11.5" ry="2.6" fill="#D97A36" />
          </svg>
        </div>
      );

    case "indian-starters":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <path d="M18 10c0-2 2-3 2-5" stroke="#C94F35" strokeWidth="1.6" fill="none" strokeLinecap="round" className="anim-steam" />
            {/* Tandoori tikka skewer */}
            <g className="anim-wiggle" style={{ transformOrigin: "20px 20px" }}>
              <line x1="7" y1="33" x2="33" y2="7" stroke="#4A2F25" strokeWidth="2.4" strokeLinecap="round" />
              <rect x="11" y="21" width="7" height="7" rx="1.5" transform="rotate(-45 14.5 24.5)" fill="#D96832" stroke="#8C3A14" strokeWidth="1.2" />
              <rect x="17" y="15" width="7" height="7" rx="1.5" transform="rotate(-45 20.5 18.5)" fill="#E8B949" stroke="#8C5327" strokeWidth="1.2" />
              <rect x="23" y="9" width="7" height="7" rx="1.5" transform="rotate(-45 26.5 12.5)" fill="#D96832" stroke="#8C3A14" strokeWidth="1.2" />
            </g>
            {/* Fresh mint dot accent */}
            <circle cx="29" cy="28" r="2.2" fill="#7A8A6A" />
          </svg>
        </div>
      );

    case "brownie":
    case "brownie-town":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <rect x="7" y="16" width="26" height="15" rx="3" fill="#4A2F25" />
            <path d="M7 16h26v5.5c-3 3-6-1-9 2s-5 2-8 0-6 1-9-2V16z" fill="#2A1A14" />
            <rect x="12" y="20" width="3.2" height="7" rx="1.6" fill="#C58B4E" className="anim-drip" />
            <rect x="23" y="20" width="3.2" height="6" rx="1.6" fill="#C58B4E" className="anim-drip" />
          </svg>
        </div>
      );

    case "waffle":
    case "waffle-station":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={`${svgClass} anim-flip`}>
            <rect x="8" y="10" width="24" height="22" rx="6" fill="#C58B4E" stroke="#8C5327" strokeWidth="1.6" />
            <path d="M14 10v22M20 10v22M26 10v22M8 16h24M8 22h24M8 28h24" stroke="#4A2F25" strokeWidth="1.4" />
            <circle cx="20" cy="18" r="3" fill="#4A2F25" />
          </svg>
        </div>
      );

    case "coffee":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <path d="M14 14c-1.5-2.5 1.5-4.5 0-7" stroke="#C58B4E" strokeWidth="1.8" fill="none" strokeLinecap="round" className="anim-steam" />
            <path d="M21 14c-1.5-2.5 1.5-4.5 0-7" stroke="#C58B4E" strokeWidth="1.8" fill="none" strokeLinecap="round" className="anim-steam-delay" />
            <path d="M9 17h17v9c0 4.5-3.8 8-8.5 8S9 30.5 9 26v-9z" fill="#4A2F25" />
            <path d="M26 19h3a3 3 0 010 6h-3" stroke="#4A2F25" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <line x1="8" y1="35.5" x2="30" y2="35.5" stroke="#C58B4E" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "mocktails":
    case "mocktails-coolers":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <line x1="23" y1="5" x2="19" y2="25" stroke="#C58B4E" strokeWidth="2.2" strokeLinecap="round" className="anim-wiggle" />
            <circle cx="28" cy="13" r="4" fill="#A6C468" stroke="#5A8F4A" strokeWidth="1.2" />
            <path d="M11 13h18l-2.5 21h-13L11 13z" fill="#7A8A6A" fillOpacity="0.32" stroke="#4A2F25" strokeWidth="2" />
            <circle cx="17" cy="24" r="2" fill="#7A8A6A" className="anim-bubble" />
            <circle cx="22" cy="28" r="1.6" fill="#C58B4E" className="anim-bubble-delay" />
          </svg>
        </div>
      );

    case "shakes":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <line x1="23" y1="5" x2="20" y2="17" stroke="#C58B4E" strokeWidth="2.2" strokeLinecap="round" className="anim-wiggle" />
            <path d="M12 16c0-4 3.5-6 8-6s8 2 8 6" fill="#FBF7F1" stroke="#D4C2AD" strokeWidth="1.4" className="anim-bounce-soft" />
            <path d="M12.5 16h15l-2 18h-11l-2-18z" fill="#9E6B4B" stroke="#4A2F25" strokeWidth="1.6" />
            <path d="M14 22h12" stroke="#E8C9BE" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "thick-shakes":
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            {/* Wafer stick + straw */}
            <line x1="24" y1="4" x2="21" y2="15" stroke="#C58B4E" strokeWidth="2.4" strokeLinecap="round" className="anim-wiggle" />
            <rect x="13" y="6" width="3.5" height="10" rx="1" transform="rotate(-18 14 11)" fill="#D9A86C" stroke="#8C5327" strokeWidth="1" />
            {/* Oversized whipped cream dome + cherry */}
            <path d="M10 17c0-5 4.5-8 10-8s10 3 10 8" fill="#FBF7F1" stroke="#D4C2AD" strokeWidth="1.4" className="anim-bounce-soft" />
            <circle cx="20" cy="8.5" r="2.2" fill="#B8432E" />
            {/* Rich dark chocolate body with glaze drips */}
            <path d="M11 17h18l-2 17H13l-2-17z" fill="#4A2F25" />
            <path d="M11 17h18v3.5c-2 2-3.5-1-5.5 2s-3-1-5 1.5-3.5-1.5-5.5 1-2-3-2-3V17z" fill="#2A1A14" />
            <rect x="14.5" y="19" width="2.4" height="6" rx="1.2" fill="#C58B4E" className="anim-drip" />
          </svg>
        </div>
      );

    default:
      return (
        <div className={wrapper} aria-hidden="true">
          <svg viewBox="0 0 40 40" className={svgClass}>
            <path d="M15 14c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.8" fill="none" strokeLinecap="round" className="anim-steam" />
            <path d="M23 14c0-2 2-3 2-5" stroke="#C58B4E" strokeWidth="1.8" fill="none" strokeLinecap="round" className="anim-steam-delay" />
            <path d="M9 19h22c0 8-5 13-11 13S9 27 9 19z" fill="#4A2F25" />
          </svg>
        </div>
      );
  }
};
