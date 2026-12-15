"use client";

import { useState, useEffect } from "react";

export default function IntroAnimation() {
  const [phase, setPhase] = useState<"intro" | "done">("intro");

  useEffect(() => {
    // After 2.4s hide the intro
    const t = setTimeout(() => setPhase("done"), 2400);
    return () => clearTimeout(t);
  }, []);

  if (phase === "done") return null;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 99999,
      background: "#0a0a0a",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      animation: "introFadeOut 0.5s ease forwards",
      animationDelay: "1.9s",
    }}>
      <style>{`
        @keyframes introFadeOut {
          to { opacity: 0; pointer-events: none; }
        }
        @keyframes cFromLeft {
          0%   { transform: translateX(-180px); opacity: 0; }
          40%  { opacity: 1; }
          70%  { transform: translateX(4px); }
          85%  { transform: translateX(-2px); }
          100% { transform: translateX(0); }
        }
        @keyframes cFromRight {
          0%   { transform: translateX(180px); opacity: 0; }
          40%  { opacity: 1; }
          70%  { transform: translateX(-4px); }
          85%  { transform: translateX(2px); }
          100% { transform: translateX(0); }
        }
        @keyframes brandFadeUp {
          0%   { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes flash {
          0%   { opacity: 0; }
          50%  { opacity: 0.15; }
          100% { opacity: 0; }
        }
        .intro-c1 {
          animation: cFromLeft 0.9s cubic-bezier(.4,0,.2,1) forwards;
          animation-delay: 0.2s;
          opacity: 0;
        }
        .intro-c2 {
          animation: cFromRight 0.9s cubic-bezier(.4,0,.2,1) forwards;
          animation-delay: 0.2s;
          opacity: 0;
        }
        .intro-brand {
          animation: brandFadeUp 0.5s ease forwards;
          animation-delay: 1.2s;
          opacity: 0;
        }
        .intro-flash {
          animation: flash 0.25s ease forwards;
          animation-delay: 1.1s;
        }
      `}</style>

      {/* Flash on impact */}
      <div className="intro-flash" style={{
        position: "absolute", inset: 0,
        background: "#fff", pointerEvents: "none",
      }} />

      {/* CC Letters */}
      <div style={{ display: "flex", alignItems: "center", position: "relative" }}>
        <span className="intro-c1" style={{
          fontSize: "clamp(80px, 18vw, 140px)",
          fontWeight: 900,
          fontFamily: "Arial Black, sans-serif",
          color: "#fff",
          lineHeight: 1,
          letterSpacing: "-0.05em",
          display: "block",
        }}>C</span>
        <span className="intro-c2" style={{
          fontSize: "clamp(80px, 18vw, 140px)",
          fontWeight: 900,
          fontFamily: "Arial Black, sans-serif",
          color: "#fff",
          lineHeight: 1,
          letterSpacing: "-0.05em",
          display: "block",
          marginLeft: "-0.08em",
        }}>C</span>
      </div>

      {/* Brand name */}
      <div className="intro-brand" style={{ textAlign: "center", marginTop: 16 }}>
        <div style={{
          fontSize: "clamp(14px, 3vw, 20px)",
          fontWeight: 700,
          letterSpacing: "0.25em",
          color: "#fff",
          textTransform: "uppercase",
        }}>Cash Cow</div>
        <div style={{
          fontSize: "clamp(11px, 2vw, 14px)",
          color: "#555",
          marginTop: 6,
          letterSpacing: "0.1em",
        }}>لجملة الجملة</div>
      </div>
    </div>
  );
}
