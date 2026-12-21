import React from "react";

/**
 * Festive Indian folk-art patterned "ABOUT US" display header
 * with larger stylized Devanagari "हमारे बारे में" flourish above
 * and a detailed decorated red chili pepper accent.
 */
export function AboutUsTitle() {
  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Warm gold-to-amber Devanagari calligraphy tightly locked above ABOUT US */}
      <span
        className="-mb-1.5 bg-gradient-to-b from-[#F0A830] to-[#C87A14] bg-clip-text font-semibold tracking-normal text-transparent drop-shadow-[0_1px_1px_rgba(92,28,10,0.35)] sm:-mb-2"
        style={{
          fontFamily: "var(--font-devanagari), serif",
          fontSize: "clamp(20px, 1.8vw, 28px)",
        }}
        lang="hi"
      >
        हमारे बारे में
      </span>

      <div className="relative flex items-center justify-center">
        {/* Ornate Patterned "ABOUT US" SVG */}
        <svg
          viewBox="0 0 480 96"
          className="h-14 w-auto drop-shadow-[0_3px_2px_rgba(105,22,18,0.28)] sm:h-[74px] md:h-[84px] lg:h-[94px]"
          role="img"
          aria-label="ABOUT US"
        >
          <defs>
            <pattern
              id="folkLetterPattern"
              width="34"
              height="34"
              patternUnits="userSpaceOnUse"
            >
              <rect width="34" height="34" fill="#C4251E" />
              {/* Gold & teal mandala medallions */}
              <circle cx="17" cy="17" r="12.5" fill="#EDA326" />
              <circle cx="17" cy="17" r="8" fill="#186658" />
              <circle cx="17" cy="17" r="3.8" fill="#FFF0B8" />
              {/* Corner petals */}
              <circle cx="0" cy="0" r="6" fill="#F4C347" />
              <circle cx="34" cy="0" r="6" fill="#F4C347" />
              <circle cx="0" cy="34" r="6" fill="#F4C347" />
              <circle cx="34" cy="34" r="6" fill="#F4C347" />
              {/* Folk white dots */}
              <circle cx="8.5" cy="8.5" r="1.5" fill="#FFF8E3" />
              <circle cx="25.5" cy="8.5" r="1.5" fill="#FFF8E3" />
              <circle cx="8.5" cy="25.5" r="1.5" fill="#FFF8E3" />
              <circle cx="25.5" cy="25.5" r="1.5" fill="#FFF8E3" />
            </pattern>
          </defs>

          <text
            x="240"
            y="74"
            textAnchor="middle"
            fontSize="70"
            fontWeight="900"
            letterSpacing="4"
            fontFamily="Georgia, 'Times New Roman', serif"
            fill="url(#folkLetterPattern)"
            stroke="#7E1411"
            strokeWidth="2.8"
            paintOrder="stroke fill"
          >
            ABOUT US
          </text>
        </svg>

        {/* Larger, detailed illustrated red chili tilted naturally beside "US" */}
        <svg
          viewBox="0 0 90 110"
          className="-ml-2 -mt-2 h-16 w-14 rotate-12 drop-shadow-[0_3px_4px_rgba(80,20,10,0.28)] sm:h-[80px] sm:w-16 md:h-[90px] md:w-[74px] lg:h-[98px] lg:w-[82px]"
          aria-hidden="true"
        >
          {/* Green stem & calyx */}
          <path
            d="M 52 22 C 56 10, 65 6, 73 8 C 67 14, 62 19, 59 25 Z"
            fill="#3B6E28"
            stroke="#1C3613"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 38 26 C 45 20, 59 20, 66 29 C 59 34, 45 33, 38 26 Z"
            fill="#4D8833"
            stroke="#1C3613"
            strokeWidth="2.2"
          />
          {/* Chili body */}
          <path
            d="M 38 27 C 52 24, 66 32, 63 48 C 59 74, 37 94, 14 98 C 8 99, 7 94, 12 89 C 27 75, 32 54, 38 27 Z"
            fill="#C6261E"
            stroke="#59120E"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Folk-art floral & vine filigree on chili */}
          <circle cx="49" cy="43" r="6" fill="#F4C347" />
          <circle cx="49" cy="43" r="2.6" fill="#FFF8E3" />
          <circle cx="42" cy="61" r="4.8" fill="#1E6B5C" />
          <circle cx="42" cy="61" r="2" fill="#FCE59B" />
          <path
            d="M 30 78 Q 38 73 35 84"
            stroke="#F4C347"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="54" cy="34" r="1.6" fill="#FFF8E3" />
          <circle cx="57" cy="52" r="1.6" fill="#FFF8E3" />
          <circle cx="49" cy="70" r="1.6" fill="#FFF8E3" />
          <circle cx="26" cy="86" r="1.6" fill="#FFF8E3" />
        </svg>
      </div>
    </div>
  );
}
