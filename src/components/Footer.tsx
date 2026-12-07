import React from "react";
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, ArrowUpRight } from "lucide-react";
import { LINKEDIN_PROFILE_URL } from "../data/portfolioData";
import { GITHUB_REPOSITORIES_URL } from "../data/projectsData";

export const Footer = () => {
  return (
    <footer id="contact" className="py-28 px-6 border-t border-white/10 relative text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#06b6d4] mb-4">
            Initiate Conversation
          </p>
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-8 leading-none">
            Let's <br />{" "}
            <span className="italic font-serif font-light text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#06b6d4] to-[#ffffff]">
              Connect
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#a5b8c8] font-light leading-relaxed max-w-2xl mx-auto">
            Open for Senior IT Infrastructure, Systems Administration, Network Engineering, and Enterprise Technology leadership roles.
          </p>
        </div>

        {/* Contact & Social Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-20">
          {/* GitHub Repositories Card */}
          <a
            href={GITHUB_REPOSITORIES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 glass glass-hover rounded-3xl transition-all duration-300 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-white flex items-center justify-center mb-6 group-hover:border-[#06b6d4]/40 group-hover:bg-[#06b6d4]/10 transition-all">
                <Github className="w-6 h-6 text-[#06b6d4]" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#627d98] mb-2">
                Code & Infrastructure
              </p>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 flex items-center gap-2 text-white">
                GitHub Repositories
                <ArrowUpRight className="w-5 h-5 text-[#06b6d4] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </h3>
              <p className="text-sm text-[#a5b8c8] leading-relaxed font-light">
                Explore source code, PowerShell runbooks, Docker setups, and public repositories.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 font-mono text-xs text-[#627d98] group-hover:text-[#06b6d4] transition-colors truncate">
              github.com/talha-m-m
            </div>
          </a>

          <a
            href={LINKEDIN_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 glass glass-hover rounded-3xl transition-all duration-300 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-[#06b6d4]/40 group-hover:bg-[#06b6d4]/10 transition-all">
                <Linkedin className="w-6 h-6 text-[#06b6d4]" aria-hidden="true" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#627d98] mb-2">
                Professional Profile
              </p>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 flex items-center gap-2 text-white">
                LinkedIn
                <ArrowUpRight className="w-5 h-5 text-[#06b6d4] opacity-60 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </h3>
              <p className="text-sm text-[#a5b8c8] leading-relaxed font-light">
                View my experience and connect with me on LinkedIn.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 font-mono text-xs text-[#627d98] group-hover:text-[#06b6d4] transition-colors">
              linkedin.com/in/talhamm
            </div>
          </a>

          {/* Email Direct */}
          <a
            href="mailto:talhamisbahm@gmail.com"
            className="group p-8 glass glass-hover rounded-3xl transition-all duration-300 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-white flex items-center justify-center mb-6 group-hover:border-[#06b6d4]/40 group-hover:bg-[#06b6d4]/10 transition-all">
                <Mail className="w-6 h-6 text-[#06b6d4]" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#627d98] mb-2">
                Direct Email
              </p>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 flex items-center gap-2 text-white">
                Email Inquiry
                <ArrowUpRight className="w-5 h-5 text-[#06b6d4] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </h3>
              <p className="text-sm text-[#a5b8c8] leading-relaxed font-light">
                For career opportunities, infrastructure consulting, or enterprise projects.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 font-mono text-xs text-[#627d98] group-hover:text-[#06b6d4] transition-colors truncate">
              talhamisbahm@gmail.com
            </div>
          </a>

          {/* Phone / WhatsApp */}
          <a
            href="tel:+8801779930444"
            className="group p-8 glass glass-hover rounded-3xl transition-all duration-300 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-white flex items-center justify-center mb-6 group-hover:border-[#06b6d4]/40 group-hover:bg-[#06b6d4]/10 transition-all">
                <Phone className="w-6 h-6 text-[#06b6d4]" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#627d98] mb-2">
                Phone & WhatsApp
              </p>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 flex items-center gap-2 text-white">
                +880 1779-930444
                <ArrowUpRight className="w-5 h-5 text-[#06b6d4] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </h3>
              <p className="text-sm text-[#a5b8c8] leading-relaxed font-light">
                Available for urgent operational consulting and scheduled technical interviews.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 font-mono text-xs text-[#627d98] flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#06b6d4]" />
              <span>Chittagong, Bangladesh</span>
            </div>
          </a>
        </div>

        {/* Bottom Copyright & Tech Stack Strip */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-10 border-t border-white/10 font-mono text-[11px] uppercase tracking-widest text-[#627d98] text-center sm:text-left">
          <p>© 2026 Talha Misbah Mohiuddin. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href={GITHUB_REPOSITORIES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <span>GitHub Repositories</span>
              <ExternalLink className="w-3 h-3 text-[#06b6d4]" />
            </a>
            <span>•</span>
            <p>React + TypeScript + Tailwind</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
