import { SectionHeader } from "./SectionHeader";
import { ExperienceItem } from "./ExperienceItem";
import { experienceData } from "../data/portfolioData";

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-32 px-6 relative text-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Experience" subtitle="Professional Journey & Roles" />
        <div className="divide-y divide-white/10">
          {experienceData.map((exp, index) => (
            <ExperienceItem
              key={index}
              role={exp.role}
              company={exp.company}
              logo={exp.logo}
              url={exp.url}
              period={exp.period}
              description={exp.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
