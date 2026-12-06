import { SectionHeader } from "./SectionHeader";
import { SkillCard } from "./SkillCard";
import { skillsData } from "../data/portfolioData";

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-32 px-6 relative text-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Capabilities" subtitle="Technical Proficiency & Tools" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((skill, index) => (
            <SkillCard
              key={index}
              icon={skill.icon}
              title={skill.title}
              skills={skill.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
