import React, { useEffect, useRef, useState } from "react";

/** Fallback SVG (shows if /tablet.jpg is missing) */
const tabletSvgDataUrl =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="#f6f7f9"/>
          <stop offset="1" stop-color="#e9ecef"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="#efefef"/>
      <rect x="120" y="100" rx="32" ry="32" width="960" height="600" fill="#111"/>
      <rect x="160" y="140" rx="18" ry="18" width="880" height="520" fill="url(#g)"/>
      <circle cx="600" cy="120" r="6" fill="#222"/>
      <circle cx="600" cy="400" r="60" fill="#0b0b0b" opacity="0.85"/>
      <text x="600" y="405" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="40" fill="#22d3ee">///</text>
    </svg>
  `);

/** Use /public path (simple & robust) */
const IMAGE_URL = "/tablet.svg";

const projects = [
  {
    title: "WEBSITE REDESIGN",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum convallis, dolor sed consectetur gravida.",
    tags: ["Design", "Branding", "Development"],
    image: IMAGE_URL,
  },
  {
    title: "MOBILE PRODUCT UI",
    description:
      "Focused mobile experience with crisp typography, high‑contrast CTAs, and delightful micro‑interactions—built for speed and clarity.",
    tags: ["UI", "Motion", "Prototype"],
    image: IMAGE_URL,
  },
  {
    title: "DASHBOARD REVAMP",
    description:
      "Analytics-first redesign with clear hierarchy, data‑dense cards, and accessible color system. Reduced time‑to‑insight and boosted task completion.",
    tags: ["UX", "Design System", "Frontend"],
    image: IMAGE_URL,
  },
];

const ProjectsSection = () => {
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = (entry.target as HTMLElement).dataset.index;
            if (idx) setVisibleItems((prev) => new Set([...prev, idx]));
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
    );
    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-animate]");
    elements.forEach((el) => observerRef.current?.observe(el));
    return () => elements.forEach((el) => observerRef.current?.unobserve(el));
  }, []);

  return (
    <section className="bg-black text-white min-h-screen">
      <style>{`
        .animate-slide-in-left { animation: slideInLeft 0.8s ease-out forwards; }
        .animate-slide-in-right { animation: slideInRight 0.8s ease-out forwards; }
        .animate-slide-in-up { animation: slideInUp 0.7s ease-out forwards; }

        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-80px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(80px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .project-image { transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1); }
        .project-image:hover { transform: scale(1.05) rotate(-0.5deg); }

        .view-details-button { transition: all 0.3s ease; }
        .view-details-button:hover { color: #22d3ee; transform: translateX(8px); }

        .hidden-initial { opacity: 0; transform: translateX(-80px); }
        .hidden-initial-right { opacity: 0; transform: translateX(80px); }
        .hidden-initial-up { opacity: 0; transform: translateY(40px); }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        {/* Header */}
        <div
          className={`mb-20 hidden-initial-up ${visibleItems.has("header") ? "animate-slide-in-up" : ""}`}
          data-animate
          data-index="header"
        >
          <h2 className="text-6xl lg:text-8xl font-black leading-none tracking-tight mb-4">
            PROJECTS <span className="text-cyan-400">MY PASSION</span>
          </h2>
        </div>

        {/* Projects */}
        <div className="space-y-32">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div key={project.title} className="relative">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                  {/* IMAGE */}
                  <div
                    className={`relative ${isReversed ? "lg:order-2" : "lg:order-1"} ${
                      isReversed ? "hidden-initial-right" : "hidden-initial"
                    } ${
                      visibleItems.has(`image-${index}`)
                        ? isReversed
                          ? "animate-slide-in-right"
                          : "animate-slide-in-left"
                        : ""
                    }`}
                    data-animate
                    data-index={`image-${index}`}
                  >
                    <div className="relative overflow-hidden bg-gray-200 rounded-lg">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-auto object-contain project-image"
                        onError={(e) => {
                          // set fallback only once, avoid infinite loop
                          const img = e.currentTarget as HTMLImageElement;
                          if (img.src !== tabletSvgDataUrl) {
                            img.src = tabletSvgDataUrl;
                          }
                        }}
                      />

                      {/* Cyan accent lines */}
                      {!isReversed ? (
                        <>
                          <div className="absolute top-4 left-0 w-16 h-0.5 bg-cyan-400"></div>
                          <div className="absolute top-0 left-4 w-0.5 h-16 bg-cyan-400"></div>
                        </>
                      ) : (
                        <>
                          <div className="absolute bottom-4 right-0 w-16 h-0.5 bg-cyan-400"></div>
                          <div className="absolute bottom-0 right-4 w-0.5 h-16 bg-cyan-400"></div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div
                    className={`space-y-8 relative min-h-[420px] ${isReversed ? "lg:order-1" : "lg:order-2"} ${
                      isReversed ? "hidden-initial" : "hidden-initial-right"
                    } ${
                      visibleItems.has(`content-${index}`)
                        ? isReversed
                          ? "animate-slide-in-left"
                          : "animate-slide-in-right"
                        : ""
                    }`}
                    data-animate
                    data-index={`content-${index}`}
                    style={{ animationDelay: "0.2s" }}
                  >
                    <h3 className="text-4xl lg:text-5xl font-black leading-tight tracking-tight">
                      {project.title}
                    </h3>

                    <p className="text-gray-300 text-lg lg:text-xl leading-relaxed max-w-lg">
                      {project.description}
                    </p>

                    <div className="flex-1" />

                    {/* View Details */}
                    <div className="flex items-center justify-between">
                      <button className="text-sm font-semibold tracking-widest view-details-button uppercase">
                        VIEW DETAILS
                      </button>
                      <div className="flex gap-1 select-none" aria-hidden>
                        <div className="w-6 h-0.5 bg-cyan-400 rotate-[12deg]" />
                        <div className="w-6 h-0.5 bg-cyan-400 rotate-[12deg]" />
                        <div className="w-6 h-0.5 bg-cyan-400 rotate-[12deg]" />
                      </div>
                    </div>

                    {/* TAGS */}
                    <div className="absolute bottom-0 right-0 flex flex-col gap-2 items-end">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-[#151515] text-white text-xs uppercase tracking-[0.28em] px-4 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
