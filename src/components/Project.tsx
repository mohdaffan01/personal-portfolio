import React from "react";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import { AnimatedSections } from "../hooks/useIntersectionObserver";
import SectionHeader from "./SectionHeader";

interface ProjectsProps {
    hasAnimated: AnimatedSections;
}

const Projects: React.FC<ProjectsProps> = ({ hasAnimated }) => {
    return (
        <section
            id="projects"
            className={`relative overflow-hidden rounded-3xl border border-[#ddd6c8] bg-[#faf7f0] p-7 shadow-sm transition-all duration-1000 delay-200 sm:p-10 dark:border-[#262a31] dark:bg-[#171a1e] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] ${
                hasAnimated.projects ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
            <div className="relative z-10">
                <SectionHeader
                    number="02"
                    eyebrow="// PROJECTS"
                    title="Projects"
                    subtitle="Scalable backend architectures, systems programming in C, and full-stack web applications."
                    activeDotIndex={1}
                    rightSlot={
                        <a
                            href="https://github.com/mohdaffan01"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 rounded-full border border-[#d8d0c1] bg-[#f2ede2] py-1.5 pr-1.5 pl-4 font-mono text-[11px] font-medium tracking-[0.14em] text-[#1c1917] uppercase transition-all duration-300 hover:border-[#ff7a18]/60 dark:border-[#2e333c] dark:bg-[#1e2228] dark:text-[#d4d4d8]"
                        >
                            <span>ALL PROJECTS</span>
                            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d8d0c1] bg-[#faf7f0] text-[#ff7a18] transition-colors group-hover:border-[#ff7a18] group-hover:bg-[#ff7a18] group-hover:text-white dark:border-[#353b45] dark:bg-[#252930]">
                                <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                        </a>
                    }
                />

                <div className="mt-8 space-y-5">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
