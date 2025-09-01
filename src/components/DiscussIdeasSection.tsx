// DiscussIdeasSection.tsx
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const BG_URL =
  "https://cdn.prod.website-files.com/657acd3ac7be3a539ce3543a/657af2b99409666607173840_ParallaxImage.jpg";

const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max);

const DiscussIdeasSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const raf = useRef<number | null>(null);

  // subtle parallax
  useEffect(() => {
    const el = sectionRef.current;
    const bg = bgRef.current;
    if (!el || !bg) return;

    const onScroll = () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const progress = clamp(
          1 - (rect.top + rect.height) / (vh + rect.height),
          0,
          1
        );
        const y = Math.round(progress * 80);
        bg.style.transform = `translate3d(0, ${y}px, 0)`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate bg-black text-white overflow-hidden"
    >
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp .6s ease-out both; }
        .fade-up-1 { animation-delay: .10s; }
        .fade-up-2 { animation-delay: .20s; }
        .fade-up-3 { animation-delay: .30s; }
        @media (prefers-reduced-motion: reduce) {
          .fade-up,.fade-up-1,.fade-up-2,.fade-up-3 { animation: none !important; }
        }
      `}</style>

      {/* Background + overlay */}
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10 bg-center bg-cover will-change-transform"
        style={{ backgroundImage: `url('${BG_URL}')` }}
      />
      <div className="absolute inset-0 -z-10 bg-black/60" />

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-24 md:py-32 text-center">
        {/* kicker */}
        <p className="fade-up uppercase tracking-[0.32em] text-gray-300 text-[11px] md:text-xs mb-6">
          Design + Development
        </p>

        {/* headline block (2 lines exactly like the mock) */}
        <h1 className="fade-up fade-up-1 leading-[1.05] tracking-[-0.01em] font-extrabold">
          {/* Line 1 */}
          <span className="block text-[44px] sm:text-[64px] md:text-[88px]">
            LET&apos;S DISCUSS
          </span>
          {/* Line 2 (cyan italic) */}
          <span className="block italic font-light text-cyan-400 text-[40px] sm:text-[58px] md:text-[80px]">
            YOUR IDEAS
          </span>
        </h1>

        {/* paragraph */}
        <p className="fade-up fade-up-2 mt-6 text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum
          convallis, dolor sed consectetur gravida.
        </p>

        {/* CTA */}
        <div className="fade-up fade-up-3 mt-10">
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 rounded-full px-7 py-3 md:px-8 md:py-3.5 bg-cyan-400 text-black font-semibold shadow-lg hover:shadow-cyan-400/30 transition-transform hover:-translate-y-0.5"
          >
            GET IN TOUCH <span className="font-bold text-black/70">///</span>
          </Link>
        </div>
      </div>

      {/* thin black caps top/bottom to match screenshot framing */}
      <div className="absolute top-0 left-0 right-0 h-6 bg-black -z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-black -z-10" />
    </section>
  );
};

export default DiscussIdeasSection;
