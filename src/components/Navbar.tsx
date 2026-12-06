import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Github, ExternalLink } from "lucide-react";
import { GITHUB_REPOSITORIES_URL } from "../data/projectsData";

interface NavbarProps {
  onNavigateHome?: () => void;
  isProjectView?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateHome, isProjectView = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navLinks = [
    { name: "Expertise", href: "#expertise" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    if (isProjectView && onNavigateHome) {
      onNavigateHome();
      setTimeout(() => {
        const id = href.replace("#", "");
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBrandClick = () => {
    if (isProjectView && onNavigateHome) {
      onNavigateHome();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-5 flex justify-between items-center transition-all duration-300 ${
          scrolled
            ? "bg-[#03080e]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/50"
            : "bg-transparent"
        }`}
      >
        <button
          onClick={handleBrandClick}
          className="group flex items-center gap-2.5 cursor-pointer text-left"
        >
          <span className="font-bold tracking-tighter text-2xl uppercase text-white group-hover:text-[#06b6d4] transition-colors">
            TMM.
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-widest text-[#627d98] group-hover:text-[#a5b8c8] transition-colors">
            Talha Misbah Mohiuddin
          </span>
        </button>

        {/* Desktop Links & GitHub CTA */}
        <div className="hidden lg:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-[#a5b8c8]">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.href)}
              className="hover:text-white transition-colors cursor-pointer font-medium"
            >
              {link.name}
            </button>
          ))}

          {/* GitHub Repository CTA Button */}
          <a
            href={GITHUB_REPOSITORIES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full glass-soft hover:bg-white/10 hover:border-[#06b6d4]/50 text-white transition-all duration-300 shadow-sm"
          >
            <Github className="w-3.5 h-3.5 text-[#06b6d4]" />
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={GITHUB_REPOSITORIES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-white/80 hover:text-white transition-opacity"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5 text-[#06b6d4]" />
          </a>

          <button
            onClick={() => setIsOpen(true)}
            className="p-2 -mr-2 text-white hover:text-[#06b6d4] transition-colors cursor-pointer"
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-[60] lg:hidden"
            />

            {/* Sidebar Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[78%] max-w-sm bg-[#03080e]/95 backdrop-blur-2xl border-l border-white/10 z-[70] lg:hidden p-8 flex flex-col justify-between text-white"
            >
              <div>
                <div className="flex justify-between items-center mb-10">
                  <button
                    onClick={handleBrandClick}
                    className="font-bold tracking-tighter text-2xl uppercase text-white cursor-pointer"
                  >
                    TMM.
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 -mr-2 text-white/70 hover:text-white transition-opacity cursor-pointer"
                    aria-label="Close Menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex flex-col gap-6">
                  {navLinks.map((link, index) => (
                    <motion.button
                      key={link.name}
                      onClick={() => handleLinkClick(link.href)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + index * 0.05 }}
                      className="text-left text-2xl font-bold uppercase tracking-tight text-[#a5b8c8] hover:text-white hover:italic transition-all cursor-pointer"
                    >
                      {link.name}
                    </motion.button>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <a
                    href={GITHUB_REPOSITORIES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between w-full p-4 rounded-xl glass text-xs font-mono uppercase tracking-widest font-bold text-white shadow-sm"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="w-4 h-4 text-[#06b6d4]" />
                      <span>GitHub Repositories</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </div>
              </div>

              <div className="pt-8 border-t border-white/10 flex flex-col gap-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#627d98] mb-1">
                  Get in touch
                </p>
                <a
                  href="mailto:talhamisbahm@gmail.com"
                  className="text-sm font-medium text-white hover:text-[#06b6d4] transition-colors"
                >
                  talhamisbahm@gmail.com
                </a>
                <a
                  href="tel:+8801779930444"
                  className="text-sm font-medium text-white hover:text-[#06b6d4] transition-colors"
                >
                  +880 1779-930444
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
