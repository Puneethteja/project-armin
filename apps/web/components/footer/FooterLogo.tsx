import React from "react";

export function FooterLogo() {
  return (
    <div className="relative flex w-full flex-col items-center select-none">
      <img
        src="/assets/footer/nitrutsav-logo.png"
        alt="NITRUTSAV 2026"
        draggable={false}
        className="h-auto w-full object-contain"
        style={{
          filter: "drop-shadow(0 3px 8px rgba(74, 13, 16, 0.25))",
        }}
      />
    </div>
  );
}
