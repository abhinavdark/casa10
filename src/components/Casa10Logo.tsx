import React from "react";

interface Casa10LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

const HOUSE_DOTS: Array<[number, number]> = [
  [4, 0],
  [3, 1], [4, 1], [5, 1],
  [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [8, 2],
  [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [9, 3],
  [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4],
  [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5],
  [1, 6], [2, 6], [4, 6], [5, 6], [6, 6], [7, 6],
  [1, 7], [2, 7], [3, 7], [5, 7], [6, 7], [7, 7],
  [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8],
  [1, 9], [2, 9], [3, 9], [4, 9], [5, 9], [7, 9],
];

// Single compound SVG path for all 59 dots (1 DOM node instead of 59)
const DOTS_PATH = HOUSE_DOTS.map(([col, row]) => {
  const cx = (5 + col * 5.2).toFixed(1);
  const cy = (4 + row * 4.9).toFixed(1);
  const r = 2.05;
  return `M${cx} ${cy}m-${r},0a${r},${r} 0 1,0 ${r * 2},0a${r},${r} 0 1,0 -${r * 2},0`;
}).join("");

/**
 * Vector recreation of Casa10 Mediação Imobiliária's official dotted-house
 * emblem and wordmark using a single compound SVG path for minimal DOM weight.
 */
export function Casa10Logo({ variant = "dark", className = "" }: Casa10LogoProps) {
  const isLight = variant === "light";
  const inkColor = isLight ? "#FFFFFF" : "#101010";
  const mutedInk = isLight ? "rgba(255,255,255,0.82)" : "#555253";
  const gradId = isLight ? "casa10-grad-light" : "casa10-grad-dark";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="44"
        height="40"
        viewBox="0 0 60 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="2" x2="54" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F21250" />
            <stop offset="52%" stopColor={isLight ? "#D84B74" : "#7A0D2E"} />
            <stop offset="100%" stopColor={inkColor} />
          </linearGradient>
        </defs>
        <path d={DOTS_PATH} fill={`url(#${gradId})`} />
      </svg>

      <span className="flex flex-col leading-none" aria-hidden="true">
        <span
          className="text-[9px] font-semibold uppercase tracking-[0.26em] mb-0.5"
          style={{ color: mutedInk }}
        >
          Imobiliária
        </span>
        <span className="inline-flex items-baseline text-[22px] sm:text-[24px] font-bold tracking-tight leading-none">
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: isLight
                ? "linear-gradient(90deg, #FFFFFF 0%, #F598B3 60%, #F21250 100%)"
                : "linear-gradient(90deg, #101010 0%, #6D0B28 60%, #F21250 100%)",
            }}
          >
            casa
          </span>
          <span className="text-[24px] sm:text-[26px] font-bold text-[#F21250]">10</span>
        </span>
      </span>
    </span>
  );
}
