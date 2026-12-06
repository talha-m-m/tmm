import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, Sparkles, ShieldCheck } from "lucide-react";
import { expertiseItems } from "../data/portfolioData";

export const ExpertiseSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  const totalItems = expertiseItems.length;

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 900);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // Handle scroll progress through the sticky container
  useEffect(() => {
    let animationFrameId: number;
    let targetProgress = 0;
    let currentProgress = 0;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;

      if (totalScrollable <= 0) return;

      // Calculates progress strictly between 0 and totalItems - 1
      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      targetProgress = (scrolled / totalScrollable) * (totalItems - 1);

      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(updateProgress);
      }
    };

    const updateProgress = () => {
      // Smooth lerp interpolation for silky motion
      currentProgress += 0.24 * (targetProgress - currentProgress);
      if (Math.abs(targetProgress - currentProgress) < 0.001) {
        currentProgress = targetProgress;
      }

      setScrollProgress(currentProgress);
      const activeIdx = Math.max(
        0,
        Math.min(totalItems - 1, Math.round(currentProgress))
      );
      setActiveItemIndex(activeIdx);

      if (Math.abs(targetProgress - currentProgress) > 0.001) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        animationFrameId = 0;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [totalItems]);

  // Jump to specific item when dot is clicked
  const handleJumpTo = useCallback(
    (index: number) => {
      if (!containerRef.current) return;
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
      const containerTop =
        containerRef.current.getBoundingClientRect().top + window.scrollY;
      const targetScroll = containerTop + (totalScrollable * index) / (totalItems - 1);

      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    },
    [totalItems]
  );

  return (
    <section
      id="expertise"
      ref={containerRef}
      // Height calibrated to ~360vh: provides smooth card shuffle without excessive scrolling
      style={{ height: `${totalItems * 60}vh` }}
      className="relative text-white"
    >
      {/* Sticky Viewport Stage - firmly fixed in view while scrolling */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full">
          {/* Main 2-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Column: Fixed Header & Dynamic Narrative */}
            <div className="lg:col-span-5 flex flex-col justify-between z-20">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2 text-xs font-mono mb-4 uppercase tracking-[0.25em] text-[#06b6d4]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
                  <span>
                    Core Strengths · 0{activeItemIndex + 1} / 0{totalItems}
                  </span>
                </motion.div>

                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter uppercase leading-[0.92] mb-6 text-white">
                  Core <br />
                  <span className="italic font-serif font-light text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#06b6d4] to-white">
                    Expertise
                  </span>
                </h2>

                {/* <p className="text-sm sm:text-base text-[#a5b8c8] font-light leading-relaxed max-w-md mb-8">
                  Scroll down to navigate through each IT infrastructure capability. Shuffling one by one through high-availability networking, server governance, enterprise firewalls, and ERP deployments.
                </p> */}
              </div>

              {/* Active Item Description Box with Smooth Transitions */}
              <div className="min-h-[140px] p-6 glass rounded-2xl border border-white/10 mb-8 relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItemIndex}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: [0.16, 0.84, 0.3, 1] }}
                  >
                    <div className="flex items-center gap-2 text-xs font-mono text-[#06b6d4] uppercase tracking-wider mb-2 font-semibold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{expertiseItems[activeItemIndex].title}</span>
                    </div>
                    <p className="text-sm text-white/90 leading-relaxed font-light line-clamp-3">
                      {expertiseItems[activeItemIndex].description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Subtle bioluminescent accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#06b6d4] via-[#0284c7] to-transparent" />
              </div>

              {/* Progress Dots & Scroll Hint */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {expertiseItems.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      onClick={() => handleJumpTo(dotIdx)}
                      className={`h-2 rounded-full transition-all duration-400 cursor-pointer ${
                        activeItemIndex === dotIdx
                          ? "w-8 bg-[#06b6d4] shadow-[0_0_12px_rgba(6,182,212,0.6)]"
                          : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                      aria-label={`Jump to expertise item ${dotIdx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#627d98]">
                  <span>Scroll to shuffle</span>
                  <ArrowDown className="w-3.5 h-3.5 text-[#06b6d4] animate-bounce" />
                </div>
              </div>
            </div>

            {/* Right Column: 3D Shuffle Card Stage */}
            <div className="lg:col-span-7 relative h-[440px] sm:h-[500px] lg:h-[560px] w-full flex items-center justify-center">
              <div
                className="relative w-full h-full flex items-center justify-center"
                style={{
                  perspective: isDesktop ? "1900px" : "1200px",
                  perspectiveOrigin: "50% 50%",
                }}
              >
                {expertiseItems.map((item, idx) => {
                  // Mathematical 3D card layout from Torque Studio
                  const s = idx - scrollProgress;
                  const absS = Math.abs(s);
                  const d = Math.min(absS, 3);

                  // Calculate 3D transforms
                  const translateX = isDesktop ? 86 * s : 45 * s;
                  const translateZ = -240 * d;
                  const rotateY = isDesktop
                    ? Math.max(-26, Math.min(26, -18 * s))
                    : 0;
                  const scale = 1 - 0.12 * d;
                  const opacity = Math.max(0, 1 - 0.45 * d);
                  const isCurrent = absS < 0.5;
                  const zIndex = 200 - Math.round(15 * absS);
                  const blur = absS >= 0.5 ? Math.min(6, (absS - 0.5) * 8) : 0;

                  return (
                    <div
                      key={idx}
                      onClick={() => handleJumpTo(idx)}
                      style={{
                        transform: `translate3d(-50%, -50%, 0) translateX(${translateX.toFixed(
                          2
                        )}%) translateZ(${translateZ.toFixed(
                          1
                        )}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(
                          3
                        )})`,
                        opacity: opacity.toFixed(3),
                        filter: blur > 0 ? `blur(${blur.toFixed(1)}px)` : "none",
                        zIndex,
                        pointerEvents: isCurrent ? "auto" : "none",
                        transformOrigin: "center center",
                      }}
                      className={`absolute top-1/2 left-1/2 w-[85%] sm:w-[75%] md:w-[65%] lg:w-[420px] h-[380px] sm:h-[440px] lg:h-[480px] rounded-3xl glass p-6 sm:p-7 flex flex-col justify-between transition-colors duration-400 cursor-pointer select-none ${
                        isCurrent
                          ? "border-[#06b6d4]/60 shadow-[0_0_35px_rgba(6,182,212,0.25)]"
                          : "border-white/10"
                      }`}
                    >
                      {/* Top Bar of Card */}
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs uppercase tracking-widest text-[#06b6d4] font-bold">
                          0{idx + 1}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] uppercase tracking-wider text-[#a5b8c8]">
                          Infrastructure Pillar
                        </span>
                      </div>

                      {/* Card Visual Photo Frame */}
                      <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden glass-soft my-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover filter brightness-90 contrast-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#03080e]/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                      {/* Bottom Info */}
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white mb-2 line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#a5b8c8] font-light leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      {/* Status pill inside card */}
                      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#627d98]">
                        <span className="flex items-center gap-1.5 text-cyan-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4] animate-pulse" />
                          <span>Active Production</span>
                        </span>
                        <span className="flex items-center gap-1 text-[#a5b8c8]">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#06b6d4]" />
                          <span>Enterprise SLA</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
