import React from "react";
import { skills } from "../data/skills";
import { AnimatedSections } from "../hooks/useIntersectionObserver";

interface SkillsProps {
    hasAnimated: AnimatedSections;
}

const Skills: React.FC<SkillsProps> = ({ hasAnimated }) => {
    return (
        <section id="skills" className="py-20 px-6 bg-zinc-950 text-white border-t border-zinc-800/80">
            <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 ${hasAnimated.skills ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}> 
                    <h2 className="text-4xl font-extrabold mb-12 text-center text-slate-200 tracking-tight">Skills & Technologies</h2>
                    <div className="grid md:grid-cols-3 gap-8">{skills.map((skillGroup, index) => (
                        <div key={index} className="bg-zinc-900/70 p-8 rounded-xl border border-zinc-800 hover:border-red-500/60 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all duration-300">
                            <h3 className="text-xl font-semibold mb-6 text-slate-200 text-center border-b border-zinc-800 pb-3">
                                {skillGroup.category}
                            </h3>
                            <div className="space-y-3">
                                {skillGroup.itmes.map((skill, skillIndex) => (
                                    <div key={skillIndex} className="flex items-center">
                                        <div className="w-2 h-2 bg-slate-300 rounded-full mr-3 shadow-[0_0_8px_rgba(203,213,225,0.8)]"></div>
                                        <span className="text-zinc-300 font-medium">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
