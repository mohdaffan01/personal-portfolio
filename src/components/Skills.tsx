import React from "react";
import { skills } from "../data/skills";
import { AnimatedSections } from "../hooks/useIntersectionObserver";
import SectionHeader from "./SectionHeader";

interface SkillsProps {
    hasAnimated: AnimatedSections;
}

const Skills: React.FC<SkillsProps> = ({ hasAnimated }) => {
    return (
        <section
            id="skills"
            className={`relative overflow-hidden rounded-3xl border border-[#ddd6c8] bg-[#faf7f0] p-7 shadow-sm transition-all duration-1000 sm:p-10 dark:border-[#262a31] dark:bg-[#171a1e] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] ${
                hasAnimated.skills ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
            <div className="relative z-10">
                <SectionHeader
                    number="03"
                    eyebrow="// TECH STACK"
                    title="Skills & Technologies"
                    activeDotIndex={1}
                />

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    {skills.map((skillGroup, index) => (
                        <div
                            key={index}
                            className="group rounded-2xl border border-[#e2dbcd] bg-[#f3eee4] p-6 transition-all duration-300 hover:border-[#ff7a18]/45 dark:border-[#2a2f37] dark:bg-[#1d2025]"
                        >
                            <div className="mb-4 flex items-center justify-between border-b border-[#e2dbcd] pb-3 dark:border-[#2a2f37]">
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-[11px] text-[#78716c] dark:text-[#6b7280]">
                                        0{index + 1}
                                    </span>
                                    <span className="text-[#ff7a18]">—</span>
                                    <h3 className="text-base font-semibold text-[#1c1917] dark:text-[#f4f4f5]">
                                        {skillGroup.category}
                                    </h3>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {skillGroup.itmes.map((skill, skillIndex) => (
                                    <span
                                        key={skillIndex}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-[#ddd6c8] bg-[#faf7f0] px-3 py-1 text-xs font-medium text-[#44403c] dark:border-[#2e343d] dark:bg-[#23272e] dark:text-[#cbd5e1]"
                                    >
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a18]" />
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
