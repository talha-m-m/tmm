import { SectionHeader } from "./SectionHeader";
import { educationData } from "../data/portfolioData";

export const EducationSection = () => {
  return (
    <section className="py-32 px-6 relative text-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Education" subtitle="Academic Background & Credentials" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationData.map((edu) => (
            <div key={edu.institution} className="p-6 sm:p-8 glass glass-hover rounded-3xl">
              <div className="flex items-center gap-4 mb-5">
                <img
                  src={`${import.meta.env.BASE_URL}${edu.logo}`}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="size-14 sm:size-16 shrink-0 rounded-xl bg-white object-contain p-2"
                />
                <p className="font-mono text-xs uppercase tracking-widest text-[#06b6d4]">
                  {edu.period}
                </p>
              </div>
              <h3 className="text-2xl font-bold uppercase mb-1 text-white">
                {edu.degree}
              </h3>
              <p className="text-lg font-medium text-[#a5b8c8] mb-2">{edu.subject}</p>
              <p className="italic font-serif text-[#627d98]">{edu.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
