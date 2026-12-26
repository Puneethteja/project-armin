import React from "react";
import { AboutUsTitle } from "./AboutUsTitle";

/**
 * NITRUTSAV 2026 "About Us" section.
 * Desktop (`md+`) uses a 16:9 aspect-ratio-locked canvas with `container-type: size`
 * so the parchment frame, folk-art illustrations, and typography scale together
 * proportionally to match the reference composition.
 * Mobile (`< md`) switches to a stacked, legible layout with the same assets.
 */
export function AboutUsSection() {
  return (
    <section
      id="about-us"
      aria-labelledby="about-us-heading"
      className="relative w-full overflow-hidden bg-[#F5E6C4] pt-14 text-[#1F1410] md:pt-0"
    >
      <h2 id="about-us-heading" className="sr-only">
        About Us — NITRUTSAV 2026
      </h2>

      {/* Desktop / Tablet Proportional Canvas */}
      <div
        className="relative hidden w-full overflow-hidden md:block"
        style={{
          aspectRatio: "155 / 100",
          backgroundImage: "url('/assets/about/parchment-bg.jpg')",
          backgroundSize: "100% 100%",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          containerType: "size",
        }}
      >
        {/* Left: Nimbu Mirchi ("NAZAR NA LAGE") hanging inside the Mughal arch */}
        <img
          src="/assets/about/nimbu-mirchi.png"
          alt="Nazar Na Lage nimbu mirchi charm"
          draggable={false}
          className="pointer-events-auto absolute z-10 h-auto origin-top cursor-pointer object-contain drop-shadow-[0_2px_4px_rgba(60,30,10,0.2)] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:scale-[1.05] hover:rotate-[4deg] hover:drop-shadow-[0_6px_12px_rgba(60,30,10,0.28)] motion-reduce:transition-none motion-reduce:hover:transform-none"
          style={{
            left: "-1.5%",
            top: "19%",
            width: "21%",
          }}
        />

        {/* Bottom-Left: Jamini Roy style woman illustration (facing right toward copy) */}
        <div
          className="pointer-events-auto absolute z-10 origin-bottom cursor-pointer transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:scale-[1.03] hover:-translate-y-[0.5%] drop-shadow-[0_4px_8px_rgba(60,30,10,0.18)] hover:drop-shadow-[0_8px_16px_rgba(60,30,10,0.26)] motion-reduce:transition-none motion-reduce:hover:transform-none"
          style={{
            left: "7.5%",
            bottom: "-1%",
            width: "26.5%",
          }}
        >
          <img
            src="/assets/about/woman.png"
            alt="Traditional Indian folk-art woman illustration"
            draggable={false}
            className="h-auto w-full -scale-x-100 object-contain"
          />
        </div>

        {/* Upper-Right: Pani Puri plate */}
        <img
          src="/assets/about/pani-puri.png"
          alt="Plate of pani puri"
          draggable={false}
          className="pointer-events-auto absolute z-10 h-auto cursor-pointer object-contain drop-shadow-[0_4px_8px_rgba(60,30,10,0.22)] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:scale-[1.06] hover:rotate-[4deg] hover:drop-shadow-[0_8px_16px_rgba(60,30,10,0.3)] motion-reduce:transition-none motion-reduce:hover:transform-none"
          style={{
            right: "-5.5%",
            top: "23%",
            width: "25.5%",
          }}
        />

        {/* Bottom-Right: Henna hand holding cutting chai glass */}
        <img
          src="/assets/about/chai-hand.png"
          alt="Mehndi hand holding a glass of masala chai"
          draggable={false}
          className="pointer-events-auto absolute z-20 h-auto origin-bottom-right cursor-pointer object-contain drop-shadow-[0_4px_10px_rgba(60,30,10,0.25)] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:scale-[1.05] hover:-translate-y-[0.5%] hover:-rotate-[2deg] hover:drop-shadow-[0_8px_18px_rgba(60,30,10,0.34)] motion-reduce:transition-none motion-reduce:hover:transform-none"
          style={{
            right: "-2%",
            bottom: "-1%",
            width: "28%",
          }}
        />

        {/* Center Column: Header + Body Copy + Taglines */}
        <div
          className="absolute z-20 flex flex-col items-center"
          style={{
            left: "36.2%",
            width: "38.5%",
            top: "12%",
            bottom: "3%",
            justifyContent: "space-between",
          }}
        >
          {/* Title block */}
          <div className="w-[82%]">
            <AboutUsTitle />
          </div>

          {/* Body paragraph with splash accents */}
          <div className="relative mx-auto w-[95%] text-[#1F1410]">
            <img
              src="/assets/about/splash.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none absolute -scale-x-100 object-contain"
              style={{
                left: "-10%",
                top: "-6.5%",
                width: "3.3cqw",
              }}
            />

            <div
              className="text-justify font-normal"
              style={{
                fontFamily:
                  "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: "1.64cqw",
                lineHeight: 1.44,
              }}
            >
              <p>
                <strong className="font-bold text-[#1F1410]">
                  NITRUTSAV 2026
                </strong>{" "}
                is a celebration of everything that makes us vibrantly,
                unapologetically desi. Embracing the spirit of{" "}
                <strong className="font-bold text-[#1F1410]">
                  Indian Maximalism
                </strong>
                , this year&apos;s edition brings traditions that meet trends,
                and the joy of being more. From electrifying performances to
                artistic expressions, NIT Rourkela comes alive with three days
                of creativity, culture, and chaos.
              </p>
              <p className="text-left" style={{ marginTop: "0.7cqw" }}>
                Come for the fest. Stay for the feeling.
              </p>
            </div>

            <img
              src="/assets/about/splash.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none absolute rotate-90 object-contain"
              style={{
                right: "-2%",
                bottom: "-3%",
                width: "3.3cqw",
              }}
            />
          </div>

          {/* Bottom Taglines */}
          <div
            className="flex flex-col items-center text-center"
            style={{ gap: "0.65cqw", marginBottom: "1.8cqw" }}
          >
            <p
              className="font-semibold tracking-normal text-[#000000]"
              style={{
                fontFamily: "var(--font-athiti), var(--font-sans), sans-serif",
                fontSize: "1.85cqw",
                lineHeight: 1.2,
              }}
            >
              Culture served with a little extra masala.
            </p>
            <p
              className="font-normal tracking-wide text-[#A8240C]"
              style={{
                fontFamily:
                  "var(--font-bakbak), var(--font-devanagari), sans-serif",
                fontSize: "3.5cqw",
                lineHeight: 1.08,
              }}
              lang="hi"
            >
              थोड़ा देसी, थोड़ा ड्रामा
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Responsive Layout */}
      <div
        className="relative flex flex-col items-center gap-6 px-6 py-10 md:hidden"
        style={{
          backgroundImage: "url('/assets/about/parchment-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="w-[85%] max-w-[320px]">
          <AboutUsTitle />
        </div>

        <div className="relative z-10 max-w-md text-justify text-sm leading-snug text-[#231815] sm:text-base">
          <p>
            <strong className="font-bold">NITRUTSAV 2026</strong> is a
            celebration of everything that makes us vibrantly, unapologetically
            desi. Embracing the spirit of{" "}
            <strong className="font-bold">Indian Maximalism</strong>, this
            year&apos;s edition brings traditions that meet trends, and the joy
            of being more. From electrifying performances to artistic
            expressions, NIT Rourkela comes alive with three days of creativity,
            culture, and chaos.
          </p>
          <p className="text-left">
            Come for the fest. Stay for the feeling.
          </p>
        </div>

        <div className="z-10 flex flex-col items-center gap-1 text-center">
          <p
            className="text-sm font-semibold text-[#000000]"
            style={{
              fontFamily: "var(--font-athiti), var(--font-sans), sans-serif",
            }}
          >
            Culture served with a little extra masala.
          </p>
          <p
            className="text-2xl font-normal text-[#A8240C]"
            style={{
              fontFamily:
                "var(--font-bakbak), var(--font-devanagari), sans-serif",
            }}
            lang="hi"
          >
            थोड़ा देसी, थोड़ा ड्रामा
          </p>
        </div>

        <div className="flex w-full items-end justify-between pt-2">
          <img
            src="/assets/about/woman.png"
            alt="Traditional Indian folk-art woman illustration"
            draggable={false}
            className="h-auto w-[42%] max-w-[180px] -scale-x-100 object-contain"
          />
          <img
            src="/assets/about/chai-hand.png"
            alt="Mehndi hand holding a glass of masala chai"
            draggable={false}
            className="h-auto w-[42%] max-w-[180px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
