import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { MapPin, Mail, Phone, Github, ArrowRight, ExternalLink } from "lucide-react";
import talhaImg from "../assets/images/talha.jpg";
import { GITHUB_REPOSITORIES_URL } from "../data/projectsData";

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Motion values for mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for parallax
  const springConfig = { damping: 30, stiffness: 100 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax movement for the image
  const imageX = useSpring(useMotionValue(0), springConfig);
  const imageY = useSpring(useMotionValue(0), springConfig);

  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(!window.matchMedia("(pointer: fine)").matches);
    };
    checkTouch();
    window.addEventListener("resize", checkTouch);
    return () => window.removeEventListener("resize", checkTouch);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isTouchDevice || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(e.clientX);
    mouseY.set(e.clientY);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const moveX = ((x - centerX) / (rect.width / 2)) * 25;
    const moveY = ((y - centerY) / (rect.height / 2)) * 25;

    imageX.set(moveX);
    imageY.set(moveY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    imageX.set(0);
    imageY.set(0);
  };

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="min-h-screen flex flex-col justify-center px-6 pt-32 pb-20 relative overflow-hidden text-white"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10 mb-16">
        {/* Text Content Column */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-soft text-xs font-mono uppercase tracking-wider mb-6 text-white/90">
              <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
              <span>Available for Enterprise IT & SysAdmin Roles</span>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.35em] mb-4 text-[#a5b8c8]">
              System Administrator / IT Infrastructure
            </p>

            <h1 className="text-[11vw] sm:text-[8vw] lg:text-[6.2vw] font-bold leading-[0.95] tracking-tighter uppercase mb-6 text-white">
              Talha <br />
              <span className="inline-block py-2 pr-4 italic font-serif font-light text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#06b6d4] to-[#ffffff]">
                Misbah
              </span>{" "}
              <br />
              Mohiuddin
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <p className="max-w-xl text-lg sm:text-xl leading-relaxed text-[#a5b8c8] font-light">
              Results-driven <strong className="font-semibold text-white">IT Infrastructure & Network Specialist</strong> with 5+ years of hands-on experience orchestrating enterprise server deployments, multi-branch network security perimeters, Active Directory governance, and mission-critical ERP systems.
            </p>

            {/* Action Buttons: View Projects & GitHub Link */}
            {/* <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={scrollToProjects}
                className="group flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#06b6d4] to-[#0284c7] text-black font-mono text-xs uppercase tracking-widest font-bold hover:shadow-[0_0_30px_rgba(6,182,212,0.45)] hover:scale-102 transition-all shadow-md cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={GITHUB_REPOSITORIES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-8 py-4 rounded-full glass glass-hover text-white font-mono text-xs uppercase tracking-widest font-bold transition-all shadow-sm"
              >
                <Github className="w-4 h-4 text-[#06b6d4]" />
                <span>GitHub Repos</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div> */}

            {/* Quick Contact Row */}
            <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-widest text-[#627d98] pt-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#06b6d4]" />
                <span>Chittagong, Bangladesh</span>
              </div>
              <a
                href="mailto:talhamisbahm@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#06b6d4]" />
                <span>talhamisbahm@gmail.com</span>
              </a>
              <a
                href="tel:+8801779930444"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#06b6d4]" />
                <span>+880 1779-930444</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Parallax Image Column */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl glass p-2 border border-white/15 shadow-2xl"
            style={{
              x: !isTouchDevice ? imageX : 0,
              y: !isTouchDevice ? imageY : 0,
            }}
          >
            <div className="w-full h-full rounded-2xl overflow-hidden relative">
              <img
                src={talhaImg}
                alt="Talha Misbah Mohiuddin"
                className="w-full h-full object-cover scale-105 filter brightness-95 contrast-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#03080e]/75 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enterprise Impact Numbers Strip - Centered Inside Glass Boxes */}
      <div className="max-w-7xl mx-auto w-full pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="p-6 glass glass-hover rounded-2xl text-center flex flex-col items-center justify-center">
          <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white">5+ Years</div>
          <div className="font-mono text-xs uppercase tracking-wider text-[#a5b8c8] mt-1">Enterprise Experience</div>
        </div>
        <div className="p-6 glass glass-hover rounded-2xl text-center flex flex-col items-center justify-center">
          <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white">10+ Branches</div>
          <div className="font-mono text-xs uppercase tracking-wider text-[#a5b8c8] mt-1">Interconnected Network</div>
        </div>
        <div className="p-6 glass glass-hover rounded-2xl text-center flex flex-col items-center justify-center">
          <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white">500+ Users</div>
          <div className="font-mono text-xs uppercase tracking-wider text-[#a5b8c8] mt-1">Supported Infrastructure</div>
        </div>
        <div className="p-6 glass glass-hover rounded-2xl text-center flex flex-col items-center justify-center">
          <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white">99.9% Uptime</div>
          <div className="font-mono text-xs uppercase tracking-wider text-[#a5b8c8] mt-1">Critical Systems SLA</div>
        </div>
      </div>
    </section>
  );
};
