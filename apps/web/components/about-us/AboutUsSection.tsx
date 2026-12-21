import React from "react";
import { AboutUsTitle } from "./AboutUsTitle";

/**
 * NITRUTSAV 2026 "About Us" section using the custom Indian Maximalism
 * mandala & folk-art background image with centered typography inside the inner circle.
 */
export function AboutUsSection() {
  return (
    <section
      id="about-us"
      aria-labelledby="about-us-heading"
      className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F3E0B8] bg-cover bg-center bg-no-repeat px-4 pb-10 pt-20 text-[#2B1A12] sm:px-8 sm:pb-12 sm:pt-24"
      style={{
        backgroundImage: "url('/assets/about/about-bg.jpg')",
      }}
    >
      {/* Single centered container fitted cleanly inside the dotted inner rim */}
      <div className="relative z-10 mx-auto flex flex-col items-center px-2 pt-[3%] text-center sm:px-4">
        <h2 id="about-us-heading" className="sr-only">
          About Us — NITRUTSAV 2026
        </h2>

        <AboutUsTitle />

        <div
          className="mx-auto mt-6 w-[min(86vw,400px)] space-y-4 text-center text-[#2B1A12] sm:mt-7 sm:w-[min(62vw,520px)] md:w-[min(50vw,560px)]"
          style={{
            fontSize: "clamp(16px, 1.4vw, 20px)",
            lineHeight: 1.58,
          }}
        >
          <p>
            <strong className="font-bold text-[#2B1A12]">NITRUTSAV 2026</strong>{" "}
            is a celebration of everything that makes us vibrantly,
            unapologetically desi. Embracing the spirit of{" "}
            <strong className="font-bold text-[#2B1A12]">
              Indian Maximalism
            </strong>
            , this year&apos;s edition brings traditions that meet trends, and
            the joy of being more. From electrifying performances to artistic
            expressions, NIT Rourkela comes alive with three days of creativity,
            culture, and chaos.
          </p>
          <p className="font-medium text-[#2B1A12]">
            Come for the fest. Stay for the feeling.
          </p>
        </div>

        {/* Bottom Taglines */}
        <div className="mt-8 flex flex-col items-center gap-1.5 pb-2 sm:mt-10 sm:pb-4">
          <p
            className="font-semibold tracking-tight text-[#2B1A12]"
            style={{ fontSize: "clamp(15px, 1.25vw, 19px)" }}
          >
            Culture served with a little extra masala.
          </p>
          <p
            className="font-bold tracking-wide text-[#9E1B16]"
            style={{
              fontFamily: "var(--font-devanagari), serif",
              fontSize: "clamp(24px, 2.2vw, 34px)",
              textShadow: "0 1px 0 rgba(255, 255, 255, 0.4)",
            }}
            lang="hi"
          >
            थोड़ा देसी, थोड़ा ड्रामा
          </p>
        </div>
      </div>
    </section>
  );
}
