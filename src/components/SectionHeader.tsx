import { motion } from "motion/react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => (
  <div className="mb-14">
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-xs font-mono mb-3 uppercase tracking-[0.25em] text-[#06b6d4] flex items-center gap-2"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4]" />
        <span>{subtitle}</span>
      </motion.p>
    )}
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter uppercase text-white leading-none"
    >
      {title}
    </motion.h2>
    <div className="h-px bg-gradient-to-r from-white/20 via-white/10 to-transparent w-full mt-6" />
  </div>
);
