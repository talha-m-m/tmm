import React, { useEffect } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Shield,
  CheckCircle2,
  Layers,
  Building2,
  Users,
  Network,
  BarChart3,
  Lock,
  Code2,
  ChevronRight,
  ChevronLeft,
  Terminal,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { ProjectItem, projectsData, GITHUB_REPOSITORIES_URL } from "../data/projectsData";

interface ProjectDetailsPageProps {
  projectId: string;
  onBack: () => void;
  onSelectProject: (id: string) => void;
}

export const ProjectDetailsPage: React.FC<ProjectDetailsPageProps> = ({
  projectId,
  onBack,
  onSelectProject,
}) => {
  const currentIndex = projectsData.findIndex((p) => p.id === projectId);
  const project: ProjectItem = projectsData[currentIndex] || projectsData[0];
  const showcase = project.showcase;
  const topology = project.topology;
  const topologyUrl = topology && `${import.meta.env.BASE_URL}${topology.image}`;

  const prevProject =
    currentIndex > 0
      ? projectsData[currentIndex - 1]
      : projectsData[projectsData.length - 1];
  const nextProject =
    currentIndex < projectsData.length - 1
      ? projectsData[currentIndex + 1]
      : projectsData[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [projectId]);

  return (
    <div className="min-h-screen text-white pt-32 pb-24 px-6 relative z-10 selection:bg-[#06b6d4] selection:text-black">
      <div className="max-w-6xl mx-auto">
        {/* Top Navigation Bar & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12 pb-6 border-b border-white/10">
          <button
            onClick={onBack}
            className="group flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded-full glass glass-hover text-white transition-all duration-300 shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#06b6d4] transition-transform group-hover:-translate-x-1" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-widest text-[#627d98]">
              Project {currentIndex + 1} of {projectsData.length}
            </span>
            {!project.sourcePrivate && <a
              href={GITHUB_REPOSITORIES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded-full glass glass-hover text-white transition-all duration-300 shadow-sm"
            >
              <Github className="w-4 h-4 text-[#06b6d4]" />
              <span>GitHub Repos</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>}
          </div>
        </div>

        {/* Project Header Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3.5 py-1 text-xs font-mono uppercase tracking-wider bg-white/10 text-white rounded-full border border-white/10">
              {project.category}
            </span>
            <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider border border-[#06b6d4]/30 text-[#06b6d4] bg-[#06b6d4]/10 rounded-full">
              {project.badge}
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 text-xs font-mono uppercase tracking-wider border border-cyan-500/30 text-cyan-300 bg-cyan-500/10 rounded-full">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              {project.status}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter uppercase leading-[1.02] mb-6 text-white">
            {project.title}
          </h1>

          <p className="text-xl sm:text-2xl font-light text-[#a5b8c8] max-w-4xl leading-relaxed mb-8 font-serif italic">
            {project.subtitle}
          </p>

          <p className="text-base sm:text-lg text-[#a5b8c8] max-w-4xl leading-relaxed whitespace-pre-line border-l-2 border-[#06b6d4] pl-6 font-light mb-10">
            {showcase ? project.overview : project.summary}
          </p>

          {showcase && (
            <div className="flex flex-wrap gap-4 mb-8">
              <a href={showcase.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-300">
                Explore the read-only demo <ExternalLink size={16} />
              </a>
              <a href={showcase.repository} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full glass glass-hover px-5 py-3">
                <Github size={18} /> GitHub showcase
              </a>
            </div>
          )}
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 glass rounded-2xl shadow-sm">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-lg sm:text-2xl lg:text-3xl font-bold uppercase tracking-tight text-white">
                  {m.value}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-[#627d98] mt-1">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Project Meta Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 glass glass-hover rounded-2xl flex items-start gap-4">
            <Building2 className="w-6 h-6 flex-shrink-0 mt-1 text-[#06b6d4]" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#627d98] mb-1">
                Organization / Deployment
              </p>
              <p className="font-semibold text-base text-white">{project.organization}</p>
              <p className="text-xs text-[#a5b8c8] mt-1">{project.period}</p>
            </div>
          </div>

          <div className="p-6 glass glass-hover rounded-2xl flex items-start gap-4">
            <Users className="w-6 h-6 flex-shrink-0 mt-1 text-[#06b6d4]" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#627d98] mb-1">
                My Role
              </p>
              <p className="font-semibold text-base text-white">{project.role}</p>
              <p className="text-xs text-[#a5b8c8] mt-1">{project.isLab ? "Architecture & Lab Validation" : "Architecture & Deployment"}</p>
            </div>
          </div>

          <div className="p-6 glass glass-hover rounded-2xl flex items-start gap-4">
            <Network className="w-6 h-6 flex-shrink-0 mt-1 text-[#06b6d4]" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#627d98] mb-1">
                Deployment Scale
              </p>
              <p className="font-semibold text-base text-white">{project.scale}</p>
              <p className="text-xs text-[#a5b8c8] mt-1">{project.scaleNote ?? (project.isLab ? "Simulated in Cisco Packet Tracer" : "Continuous SLA Uptime")}</p>
            </div>
          </div>
        </div>

        {showcase && (
          <section className="glass rounded-3xl p-5 sm:p-8 mb-12">
            <h2 className="text-2xl font-bold uppercase tracking-tight">From registration to monitoring</h2>
            <p className="my-4 max-w-3xl leading-relaxed text-[#a5b8c8]">
              The read-only demo connects 50 employees, 58 assets, 10 vendors and five maintenance jobs. Follow a device across all three tabs. The product screenshots below use separate test records. Open any image for a closer look.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-[2.3fr_1fr] gap-6">
              {[
                ["web.png", "Web dashboard showing staff and device totals by category"],
                ["mobile.png", "Android hardware tab showing a tagged memory module"],
                ["architecture.svg", "Web and Android share the ERP API. Windows imports inventory and stores checks locally."],
              ].map(([file, caption], index) => (
                <figure key={file} className={index === 2 ? "sm:col-span-2" : ""}>
                  <a href={import.meta.env.BASE_URL + "images/itvault/" + file} target="_blank" rel="noopener noreferrer">
                    <img src={import.meta.env.BASE_URL + "images/itvault/" + file} alt={caption} loading="lazy"
                      className={index === 1 ? "mx-auto w-full max-w-[260px] rounded-xl" : "w-full rounded-xl"} />
                  </a>
                  <figcaption className="mt-3 text-sm text-[#a5b8c8]">{caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {topology && topologyUrl && (
          <section aria-labelledby="topology-heading" className="glass rounded-3xl p-5 sm:p-8 mb-12">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 id="topology-heading" className="flex items-center gap-3 text-2xl font-bold uppercase tracking-tight text-white">
                <Network className="w-5 h-5 shrink-0 text-[#06b6d4]" aria-hidden="true" />
                Network Topology
              </h2>
              <a href={topologyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-4 py-2 glass-soft text-sm text-cyan-200 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-300">
                View full size
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            <figure>
              <img src={topologyUrl} alt={topology.alt} width={2775} height={1240} className="w-full h-auto rounded-xl bg-white" decoding="async" />
              <figcaption className="mt-4 text-sm leading-relaxed text-[#a5b8c8]">{topology.caption}</figcaption>
            </figure>
          </section>
        )}

        {/* Content Layout: Main In-Depth Technical Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-start">
          {/* Left Column: Narrative & Technical Depth */}
          <div className="lg:col-span-8 space-y-12">
            {/* The Challenge / Problem */}
            <section className="glass rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-[#06b6d4] flex items-center justify-center font-bold">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-tight text-white">
                  The Problem & Challenge
                </h2>
              </div>
              <p className="text-base sm:text-lg leading-relaxed text-[#a5b8c8] font-light">
                {project.problemStatement}
              </p>
            </section>

            {/* The Solution & Architecture */}
            <section className="glass rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-[#06b6d4]/15 border border-[#06b6d4]/30 text-[#06b6d4] flex items-center justify-center font-bold">
                  <Layers className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-tight text-white">
                  Solution Architecture
                </h2>
              </div>
              <p className="text-base sm:text-lg leading-relaxed text-[#a5b8c8] font-light mb-6">
                {project.solutionArchitecture}
              </p>
              <div className="space-y-3 pt-5 border-t border-white/10">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#06b6d4]">
                  Architectural Highlights
                </h4>
                <ul className="grid grid-cols-1 gap-3">
                  {project.technicalHighlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#a5b8c8]">
                      <Terminal className="w-4 h-4 mt-0.5 text-[#06b6d4] flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Key Capabilities & Features */}
            <section className="glass rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-300 flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-tight text-white">
                  Key Capabilities & Features
                </h2>
              </div>
              <div className="space-y-5">
                {project.keyFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl glass-soft hover:border-white/20 transition-all duration-300"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="font-mono text-xs font-bold text-[#06b6d4]">
                        0{idx + 1}.
                      </span>
                      <h3 className="font-bold uppercase tracking-tight text-base sm:text-lg text-white">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#a5b8c8] pl-7 font-light">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {showcase && (
              <section className="glass rounded-3xl p-8">
                <h2 className="text-2xl font-bold uppercase tracking-tight mb-5">Possible future upgrades</h2>
                <ul className="list-disc pl-5 space-y-3 text-[#a5b8c8] marker:text-cyan-400">
                  {showcase.upgrades.map(item => <li key={item}>{item}</li>)}
                </ul>
              </section>
            )}

            {/* Security, Compliance & Resilience */}
            <section className="glass rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center font-bold">
                  <Shield className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-tight text-white">
                  {project.securityHeading ?? (project.isLab ? "Security, Resilience & Lab Limits" : "Security, Governance & Compliance")}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.securityAndReliability.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl glass-soft flex items-start gap-3"
                  >
                    <Lock className="w-4 h-4 mt-1 text-[#06b6d4] flex-shrink-0" />
                    <span className="text-sm text-[#a5b8c8] leading-relaxed font-light">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Measurable Business Impact */}
            <section className="glass rounded-3xl p-8 sm:p-10 border border-[#06b6d4]/30 shadow-2xl relative overflow-hidden">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl bg-[#06b6d4] text-black flex items-center justify-center font-bold">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-tight text-white">
                  {project.outcomesHeading ?? (project.isLab ? "Validation Results & Outcomes" : "Quantifiable Business Outcomes")}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.businessImpact.map((impact, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 mt-1 text-cyan-400 flex-shrink-0" />
                    <span className="text-sm text-[#a5b8c8] leading-relaxed font-light">
                      {impact}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Tech Stack Sidebar & Repository Callout */}
          <div className="lg:col-span-4 space-y-8 sticky top-28">
            {/* GitHub Repository Spotlight */}
            <div className="p-8 glass rounded-3xl border border-[#06b6d4]/40 shadow-xl relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#06b6d4] mb-3">
                  {project.sourcePrivate ? <Shield className="w-4 h-4" /> : <Github className="w-4 h-4" />}
                  <span>{project.sourcePrivate ? "Project Showcase" : "GitHub Repository"}</span>
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-3 text-white">
                  {project.sourcePrivate ? "Independently Built" : project.githubUrl ? "Explore Code & Repositories" : "Repository Coming Soon"}
                </h3>
                <p className="text-sm text-[#a5b8c8] leading-relaxed mb-6 font-light">
                  {project.sourcePrivate
                    ? "Open maintenance job JOB-001 in Web and select printer PR-001. Switch to Mobile to check its address, then open Desktop to inspect the simulated outage."
                    : project.githubUrl
                    ? "Explore project source code, documentation, and build instructions on GitHub."
                    : "The Packet Tracer project, topology, validation evidence, and runbooks will be linked here after the lab is uploaded to GitHub."}
                </p>

                {!project.sourcePrivate && (project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#06b6d4] to-[#0284c7] text-black font-mono text-xs uppercase tracking-widest font-bold hover:shadow-[0_0_25px_rgba(6,182,212,0.45)] transition-all shadow-md group/btn"
                >
                  <Github className="w-4 h-4" />
                  <span>{project.githubUrl === GITHUB_REPOSITORIES_URL ? "View GitHub Repos" : "View Project Repository"}</span>
                  <ExternalLink className="w-4 h-4 opacity-70 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
                ) : (
                  <p className="px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-sm text-[#a5b8c8]">
                    Repository link coming soon.
                  </p>
                ))}

                {project.confidentiality && (
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-start gap-2">
                    <Shield className="w-3.5 h-3.5 mt-0.5 text-[#06b6d4] flex-shrink-0" />
                    <p className="text-[11px] font-mono text-[#627d98] leading-tight">
                      {project.confidentiality}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Technologies Breakdown */}
            <div className="p-8 glass rounded-3xl shadow-sm">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] mb-6 flex items-center gap-2 text-white">
                <Code2 className="w-4 h-4 text-[#06b6d4]" />
                Technologies & Tools
              </h3>

              <div className="space-y-6">
                {project.techStack.frontend && (
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-[#627d98] mb-2">
                      Frontend & UI
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.frontend.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 glass-soft rounded-lg text-xs font-mono text-[#a5b8c8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.techStack.backend && (
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-[#627d98] mb-2">
                      Backend & Logic
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.backend.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 glass-soft rounded-lg text-xs font-mono text-[#a5b8c8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.techStack.database && (
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-[#627d98] mb-2">
                      Database & Caching
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.database.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 glass-soft rounded-lg text-xs font-mono text-[#a5b8c8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.techStack.infrastructure && (
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-[#627d98] mb-2">
                      Infrastructure & Hardware
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.infrastructure.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 glass-soft rounded-lg text-xs font-mono text-[#a5b8c8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.techStack.security && (
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-[#627d98] mb-2">
                      Security & Policies
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.security.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 glass-soft rounded-lg text-xs font-mono text-[#a5b8c8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.techStack.tools && (
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-[#627d98] mb-2">
                      Monitoring & Operations
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.tools.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 glass-soft rounded-lg text-xs font-mono text-[#a5b8c8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Contact CTA */}
            <div className="p-6 glass-soft rounded-2xl text-center">
              <p className="font-mono text-xs uppercase tracking-widest text-[#627d98] mb-2">
                Need similar infrastructure?
              </p>
              <a
                href="mailto:talhamisbahm@gmail.com"
                className="inline-block font-bold text-sm text-[#06b6d4] underline hover:text-white transition-colors"
              >
                talhamisbahm@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Pagination: Previous / Next Projects */}
        <div className="pt-12 border-t border-white/10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#627d98] text-center mb-8">
            Navigate Projects
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <button
              onClick={() => onSelectProject(prevProject.id)}
              className="group p-6 glass glass-hover rounded-2xl text-left transition-all duration-300 shadow-sm cursor-pointer flex items-center justify-between"
            >
              <div>
                <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-[#06b6d4] mb-1">
                  <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  Previous Project
                </span>
                <h4 className="font-bold text-lg uppercase tracking-tight text-white group-hover:text-[#06b6d4] transition-colors">
                  {prevProject.shortTitle}
                </h4>
                <p className="text-xs text-[#627d98] mt-1 line-clamp-1">
                  {prevProject.category}
                </p>
              </div>
            </button>

            <button
              onClick={() => onSelectProject(nextProject.id)}
              className="group p-6 glass glass-hover rounded-2xl text-right transition-all duration-300 shadow-sm cursor-pointer flex items-center justify-between sm:flex-row-reverse"
            >
              <div>
                <span className="flex items-center justify-end gap-1 font-mono text-[10px] uppercase tracking-widest text-[#06b6d4] mb-1">
                  Next Project
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
                <h4 className="font-bold text-lg uppercase tracking-tight text-white group-hover:text-[#06b6d4] transition-colors">
                  {nextProject.shortTitle}
                </h4>
                <p className="text-xs text-[#627d98] mt-1 line-clamp-1">
                  {nextProject.category}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
