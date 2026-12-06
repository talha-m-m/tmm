import React from "react";
import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface SkillCardProps {
  icon: LucideIcon;
  title: string;
  skills: string[];
}

export const SkillCard: React.FC<SkillCardProps> = ({ icon: Icon, title, skills }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="p-7 glass glass-hover rounded-2xl group transition-all duration-300"
  >
    <div className="flex items-center gap-3.5 mb-5">
      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#06b6d4]/40 group-hover:bg-[#06b6d4]/10 transition-all">
        <Icon className="w-5 h-5 text-[#06b6d4] group-hover:scale-110 transition-transform" />
      </div>
      <h3 className="font-bold uppercase tracking-tight text-white text-lg">{title}</h3>
    </div>
    <ul className="space-y-2">
      {skills.map((skill, i) => (
        <li
          key={i}
          className="text-xs font-mono text-[#a5b8c8] group-hover:text-white flex items-center gap-2.5 transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4]/60 group-hover:bg-[#06b6d4]" />
          <span>{skill}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);
