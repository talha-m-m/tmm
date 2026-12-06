import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, ArrowRight, Shield } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { projectsData, GITHUB_REPOSITORIES_URL } from "../data/projectsData";

interface ProjectsSectionProps {
  onSelectProject?: (id: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Enterprise Systems",
    "Network & Security",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const handleProjectClick = (projectId: string) => {
    if (onSelectProject) {
      onSelectProject(projectId);
    } else {
      window.location.hash = `/project/${projectId}`;
    }
  };

  return (
    <section id="projects" className="py-32 px-6 relative text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <SectionHeader title="Projects" subtitle="Featured Case Studies & Work" />
          </div>

          {/* GitHub Direct Link Header Action */}
          <motion.a
            href={GITHUB_REPOSITORIES_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="self-start md:self-auto flex items-center gap-2.5 px-5 py-3 rounded-full glass glass-hover text-xs font-mono uppercase tracking-widest group shadow-sm text-white"
          >
            <Github className="w-4 h-4 text-[#06b6d4]" />
            <span>GitHub Repositories</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2.5 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-[#06b6d4] to-[#0284c7] text-black font-semibold shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                  : "glass-soft text-[#a5b8c8] hover:text-white hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => handleProjectClick(project.id)}
                className="group relative glass glass-hover rounded-3xl p-8 sm:p-10 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] uppercase tracking-widest text-[#a5b8c8]">
                      {project.category}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      {project.status}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#06b6d4] transition-all">
                    {project.title}
                  </h3>
                  <p className="font-serif italic text-base text-[#a5b8c8] mb-5 font-light">
                    {project.subtitle}
                  </p>

                  <p className="text-sm leading-relaxed text-[#a5b8c8]/90 line-clamp-3 mb-8 font-light">
                    {project.summary}
                  </p>

                  {/* Key Metrics Chips */}
                  <div className="grid grid-cols-2 gap-3 mb-8 p-4 glass-soft rounded-2xl">
                    {project.metrics.slice(0, 2).map((m, mIdx) => (
                      <div key={mIdx}>
                        <div className="text-xl font-bold text-white">{m.value}</div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#627d98] mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Section of Card */}
                <div>
                  {/* Primary Tech Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.techStack.frontend?.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider bg-white/5 rounded-md text-[#a5b8c8] border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                    {project.techStack.backend?.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider bg-white/5 rounded-md text-[#a5b8c8] border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                    {project.techStack.infrastructure?.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider bg-white/5 rounded-md text-[#a5b8c8] border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Link Row */}
                  <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono uppercase tracking-widest">
                    <span className="flex items-center gap-2 font-bold text-white group-hover:text-[#06b6d4] group-hover:translate-x-1 transition-all">
                      <span>View Detailed Breakdown</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>

                    <span className="text-[#627d98] text-[10px] flex items-center gap-1">
                      <Shield className="w-3 h-3 text-[#06b6d4]" />
                      <span>Case Study</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
