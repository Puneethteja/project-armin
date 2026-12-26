import React from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about-us" },
  { label: "Events", href: "#events" },
  { label: "FAQs", href: "#faqs" },
  { label: "Sponsors", href: "#sponsors" },
] as const;

/**
 * Ornate gold-trimmed crimson ribbon navigation bar.
 * Clicking "About" smoothly scrolls to the #about-us section.
 */
export function Navbar() {
  return (
    <header className="pointer-events-none fixed left-0 right-0 top-0 z-50 flex w-full justify-center px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto relative flex w-full max-w-3xl items-center justify-center"
      >
        {/* Pointed gold-bordered crimson ribbon backdrop */}
        <svg
          viewBox="0 0 800 64"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_4px_10px_rgba(80,20,15,0.28)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="navCrimson" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#A81424" />
              <stop offset="50%" stopColor="#850B18" />
              <stop offset="100%" stopColor="#630610" />
            </linearGradient>
            <linearGradient id="navGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C88D2B" />
              <stop offset="50%" stopColor="#F5D374" />
              <stop offset="100%" stopColor="#C88D2B" />
            </linearGradient>
          </defs>
          <path
            d="M 28 6 L 772 6 L 796 32 L 772 58 L 28 58 L 4 32 Z"
            fill="url(#navCrimson)"
            stroke="url(#navGold)"
            strokeWidth="3"
          />
          <path
            d="M 32 11 L 768 11 L 788 32 L 768 53 L 32 53 L 12 32 Z"
            fill="none"
            stroke="#F2CC6B"
            strokeWidth="1"
            opacity="0.7"
          />
        </svg>

        <ul className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 px-6 py-2 text-[11px] font-medium tracking-wide text-[#FFF5E0] min-[420px]:gap-3.5 min-[420px]:text-xs sm:gap-9 sm:px-12 sm:py-2.5 sm:text-base">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="hover:text-[#F5D374] focus-visible:text-[#F5D374] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D374]"
                style={{
                  transition:
                    "color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease",
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
