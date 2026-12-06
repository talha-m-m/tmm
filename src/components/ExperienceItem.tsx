import React from "react";
import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";

interface ExperienceItemProps {
  role: string;
  company: string;
  logo?: string;
  url?: string;
  period: string;
  description: string[];
}

const formatDescription = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-white text-opacity-95">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
};

export const ExperienceItem: React.FC<ExperienceItemProps> = ({
  role,
  company,
  logo,
  url,
  period,
  description,
}) => {
  const CompanyContent = (
    <div className="flex items-center gap-4 mb-6">
      {logo && (
        <div className="p-2 bg-white rounded-xl shadow-md flex items-center justify-center">
          <motion.img
            src={logo}
            alt={`${company} logo`}
            className="h-7 w-auto object-contain"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}
      <p className="text-lg italic font-serif text-[#a5b8c8] group-hover/link:text-white transition-colors">
        {company}
      </p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8 py-12 border-b border-white/10 last:border-0 group">
      <div className="font-mono text-xs uppercase tracking-widest text-[#06b6d4]">
        {period}
      </div>
      <div>
        <h3 className="text-2xl sm:text-3xl font-bold mb-3 uppercase tracking-tight text-white">
          {role}
        </h3>
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block group/link"
          >
            {CompanyContent}
          </a>
        ) : (
          <div className="inline-block">{CompanyContent}</div>
        )}
        <ul className="space-y-3.5 max-w-3xl">
          {description.map((item, i) => (
            <li
              key={i}
              className="text-sm leading-relaxed text-[#a5b8c8] flex gap-3 font-light"
            >
              <ChevronRight className="w-4 h-4 mt-1 flex-shrink-0 text-[#06b6d4]" />
              <span>{formatDescription(item)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
