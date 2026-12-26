"use client";

import React, { useEffect, useRef, useState } from "react";
import { FooterLogo } from "./FooterLogo";

const legalLinks = [
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Refund Policy", href: "#refund" },
  { label: "Code of Conduct", href: "#conduct" },
  { label: "Contact", href: "#contact" },
] as const;

const HOVER_TRANSITION =
  "color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease";

const REVEAL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function FooterSection() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    const reveal = () => setIsVisible(true);

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.99 && rect.bottom >= 0) {
        reveal();
        return true;
      }
      return false;
    };

    if (checkPosition()) {
      const raf = requestAnimationFrame(reveal);
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(el);

    const onScroll = () => {
      if (checkPosition()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const fallbackTimer = window.setTimeout(() => {
      reveal();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    }, 1500);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      id="footer"
      data-footer-visible={String(isVisible)}
      aria-label="NITRUTSAV Footer"
      className="relative flex w-full scroll-mt-24 flex-col justify-end overflow-hidden bg-[#F5E3BE] pt-16 pb-2 text-[#FBF4E5] motion-reduce:!animate-none motion-reduce:!transform-none motion-reduce:!opacity-100 sm:pt-20 md:min-h-screen md:pb-3"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, #F5E6C4 0%, #F5E3BE 18%, #F5E3BE 78%, #4A0D10 100%)",
        opacity: isVisible ? 1 : 0,
        animation: isVisible ? `footerFadeUp 600ms ${REVEAL_EASE} both` : "none",
        willChange: isVisible ? "auto" : "transform, opacity",
      }}
    >
      <div
        className="relative hidden w-full overflow-hidden md:block"
        style={{
          aspectRatio: "16 / 10",
          containerType: "size",
        }}
      >
        <img
          src="/assets/footer/mandala-watermark.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 object-contain opacity-35"
          style={{
            top: "-2%",
            width: "78%",
          }}
        />

        <img
          src="/assets/footer/corner-left.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute left-0 top-0 z-10 h-auto object-contain"
          style={{ width: "30%" }}
        />

        <img
          src="/assets/footer/corner-right.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute right-0 top-0 z-10 h-auto object-contain"
          style={{ width: "24%" }}
        />

        <div
          className="absolute left-1/2 z-20 flex w-[38%] -translate-x-1/2 justify-center motion-reduce:!animate-none motion-reduce:!transform-none motion-reduce:!opacity-100"
          style={{
            top: "7.5%",
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? `footerFadeUp 600ms ${REVEAL_EASE} 80ms both` : "none",
          }}
        >
          <FooterLogo />
        </div>

        <div
          className="pointer-events-none absolute z-10 motion-reduce:!animate-none motion-reduce:!transform-none motion-reduce:!opacity-100"
          style={{
            left: "-1.5%",
            top: "20%",
            width: "32%",
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? `handSlideLeft 650ms ${REVEAL_EASE} 100ms both` : "none",
          }}
        >
          <img
            src="/assets/footer/mehndi-hand.png"
            alt="Decorative mehndi hand"
            draggable={false}
            className="h-auto w-full -scale-x-100 object-contain drop-shadow-[0_6px_14px_rgba(60,30,10,0.22)]"
          />
        </div>

        <div
          className="pointer-events-none absolute z-10 motion-reduce:!animate-none motion-reduce:!transform-none motion-reduce:!opacity-100"
          style={{
            right: "-1.5%",
            top: "20%",
            width: "32%",
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? `handSlideRight 650ms ${REVEAL_EASE} 100ms both` : "none",
          }}
        >
          <img
            src="/assets/footer/mehndi-hand.png"
            alt="Decorative mehndi hand"
            draggable={false}
            className="h-auto w-full object-contain drop-shadow-[0_6px_14px_rgba(60,30,10,0.22)]"
          />
        </div>

        <div
          className="absolute left-1/2 z-10 flex -translate-x-1/2 flex-col items-center justify-end"
          style={{
            width: "92%",
            bottom: "-1%",
          }}
        >
          <img
            src="/assets/footer/maroon-arch.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none h-auto w-full object-contain drop-shadow-[0_-4px_18px_rgba(40,8,10,0.28)]"
          />
        </div>

        <img
          src="/assets/footer/bottom-collage.png"
          alt="Indian Maximalism cultural collage"
          draggable={false}
          className="pointer-events-none absolute bottom-0 left-0 z-20 h-auto w-full object-contain"
        />

        <div
          className="absolute left-1/2 z-30 flex -translate-x-1/2 flex-col items-center text-center motion-reduce:!animate-none motion-reduce:!transform-none motion-reduce:!opacity-100"
          style={{
            width: "52%",
            top: "61.5%",
            gap: "0.85cqw",
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? `footerFadeUp 600ms ${REVEAL_EASE} 160ms both` : "none",
          }}
        >
          <p
            className="whitespace-nowrap font-serif italic text-[#FBF4E5]"
            style={{
              fontSize: "1.48cqw",
              lineHeight: 1.4,
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.45)",
            }}
          >
            A celebration of culture, creativity and campus spirit.
          </p>

          <div
            className="flex flex-wrap items-center justify-center"
            style={{ gap: "1.5cqw" }}
          >
            <a
              href="https://www.instagram.com/nitrutsav_nitr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.5em] rounded-full font-semibold tracking-[0.12em] text-[#FBF4E5] uppercase hover:-translate-y-px hover:border-[#E6C280] hover:bg-[#6A161A]/75 hover:text-[#E6C280] focus-visible:-translate-y-px focus-visible:border-[#E6C280] focus-visible:bg-[#6A161A]/75 focus-visible:text-[#E6C280] focus-visible:outline-none"
              style={{
                border: "1px solid rgba(230, 194, 128, 0.55)",
                backgroundColor: "rgba(74, 13, 16, 0.55)",
                backdropFilter: "blur(2px)",
                fontSize: "1.02cqw",
                padding: "0.52cqw 1.45cqw",
                transition: HOVER_TRANSITION,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[1.15em] w-[1.15em] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
              <span>INSTAGRAM</span>
            </a>

            <a
              href="https://www.whatsapp.com/channel/0029Vb7VdBI4Crfn867OO73q"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.5em] rounded-full font-semibold tracking-[0.12em] text-[#FBF4E5] uppercase hover:-translate-y-px hover:border-[#E6C280] hover:bg-[#6A161A]/75 hover:text-[#E6C280] focus-visible:-translate-y-px focus-visible:border-[#E6C280] focus-visible:bg-[#6A161A]/75 focus-visible:text-[#E6C280] focus-visible:outline-none"
              style={{
                border: "1px solid rgba(230, 194, 128, 0.55)",
                backgroundColor: "rgba(74, 13, 16, 0.55)",
                backdropFilter: "blur(2px)",
                fontSize: "1.02cqw",
                padding: "0.52cqw 1.45cqw",
                transition: HOVER_TRANSITION,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[1.15em] w-[1.15em] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                aria-hidden="true"
              >
                <path d="M 20 11.5 A 8 8 0 0 1 8.5 18.7 L 4 20 L 5.3 15.6 A 8 8 0 1 1 20 11.5 Z" />
                <path
                  d="M 9.5 9.2 C 9.8 11.8, 12.2 14.2, 14.8 14.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>WHATSAPP</span>
            </a>
          </div>

          <ul
            className="flex flex-wrap items-center justify-center tracking-[0.04em]"
            style={{
              gap: "0.5cqw 1.35cqw",
              fontSize: "0.96cqw",
              color: "rgba(251, 244, 229, 0.92)",
            }}
          >
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="underline-offset-4 hover:text-[#E6C280] hover:underline focus-visible:text-[#E6C280] focus-visible:underline focus-visible:outline-none"
                  style={{ transition: HOVER_TRANSITION }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="text-[#F0DFC2]" style={{ fontSize: "0.96cqw" }}>
            Crafted with{" "}
            <span className="text-[#E6C280]" aria-label="love">
              ❤️
            </span>{" "}
            by{" "}
            <a
              href="https://gdsc-nitr.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E6C280] underline-offset-4 hover:opacity-85 hover:underline focus-visible:opacity-85 focus-visible:underline focus-visible:outline-none"
              style={{ transition: HOVER_TRANSITION }}
            >
              DSC NIT Rourkela
            </a>
          </p>

          <img
            src="/assets/footer/lotus-divider.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none h-auto w-[54%] object-contain opacity-95"
            style={{ marginTop: "-1.5cqw" }}
          />
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center overflow-hidden pt-10 md:hidden">
        <img
          src="/assets/footer/corner-left.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute left-0 top-0 h-auto w-[34%] object-contain"
        />
        <img
          src="/assets/footer/corner-right.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute right-0 top-0 h-auto w-[28%] object-contain"
        />

        <div
          className="relative z-10 mt-8 mb-6 w-[68%] max-w-[260px] motion-reduce:!animate-none motion-reduce:!transform-none motion-reduce:!opacity-100"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? `footerFadeUp 600ms ${REVEAL_EASE} 80ms both` : "none",
          }}
        >
          <FooterLogo />
        </div>

        <div
          className="relative z-10 w-full rounded-t-[2.25rem] border-t-2 border-[#D4A44C] bg-[#4A0D10] px-5 pt-7 pb-10 text-center shadow-[0_-6px_20px_rgba(40,8,10,0.25)] motion-reduce:!animate-none motion-reduce:!transform-none motion-reduce:!opacity-100"
          style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? `footerFadeUp 600ms ${REVEAL_EASE} 160ms both` : "none",
          }}
        >
          <p
            className="mx-auto max-w-xs font-serif italic text-[#FBF4E5]"
            style={{ fontSize: "clamp(0.875rem, 3.8vw, 1.05rem)" }}
          >
            A celebration of culture, creativity and campus spirit.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/nitrutsav_nitr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C280]/60 bg-[#580B10] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#FBF4E5] uppercase hover:-translate-y-px hover:border-[#E6C280] hover:bg-[#6A161A] hover:text-[#E6C280] focus-visible:-translate-y-px focus-visible:border-[#E6C280] focus-visible:bg-[#6A161A] focus-visible:text-[#E6C280] focus-visible:outline-none"
              style={{ transition: HOVER_TRANSITION }}
            >
              INSTAGRAM
            </a>
            <a
              href="https://www.whatsapp.com/channel/0029Vb7VdBI4Crfn867OO73q"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C280]/60 bg-[#580B10] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#FBF4E5] uppercase hover:-translate-y-px hover:border-[#E6C280] hover:bg-[#6A161A] hover:text-[#E6C280] focus-visible:-translate-y-px focus-visible:border-[#E6C280] focus-visible:bg-[#6A161A] focus-visible:text-[#E6C280] focus-visible:outline-none"
              style={{ transition: HOVER_TRANSITION }}
            >
              WHATSAPP
            </a>
          </div>

          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#FBF4E5]/90">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="underline-offset-4 hover:text-[#E6C280] hover:underline focus-visible:text-[#E6C280] focus-visible:underline focus-visible:outline-none"
                  style={{ transition: HOVER_TRANSITION }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-xs text-[#F0DFC2]">
            Crafted with ❤️ by{" "}
            <a
              href="https://gdsc-nitr.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E6C280] underline-offset-4 hover:opacity-85 hover:underline focus-visible:opacity-85 focus-visible:underline focus-visible:outline-none"
              style={{ transition: HOVER_TRANSITION }}
            >
              DSC NIT Rourkela
            </a>
          </p>

          <img
            src="/assets/footer/lotus-divider.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="mx-auto mt-3 h-auto w-[65%] max-w-[240px] object-contain opacity-95"
          />

          <img
            src="/assets/footer/bottom-collage.png"
            alt="Indian Maximalism cultural collage"
            draggable={false}
            className="pointer-events-none mt-4 h-auto w-full object-contain"
          />
        </div>
      </div>
    </footer>
  );
}
