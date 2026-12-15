import React from "react";
import { ArrowRight, ArrowUpRight, Github, Image as ImageIcon } from "lucide-react";
import { Project } from "../data/projects";

interface ProjectCardProps {
    project: Project;
    index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
    const numLabel = String(index + 1).padStart(2, "0");
    const primaryTag = project.tech[0] ? project.tech[0].toUpperCase() : "PROJECT";

    return (
        <article className="group rounded-2xl border border-[#e2dbcd] bg-[#f3eee4] p-5 transition-all duration-300 hover:border-[#ff7a18]/50 hover:shadow-[0_12px_35px_rgba(255,122,24,0.08)] sm:p-6 dark:border-[#2a2f37] dark:bg-[#1d2025] dark:hover:border-[#ff7a18]/45 dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
            <div className="grid items-center gap-6 md:grid-cols-[310px_1fr]">
                {/* Left Project Preview Image */}
                <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} preview`}
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#e2dbcd] bg-[#faf7f0] dark:border-white/10 dark:bg-[#14171b]"
                >
                    {project.image ? (
                        <img
                            src={project.image}
                            alt={`${project.title} preview`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-[#78716c] dark:text-[#8b919c]">
                            <ImageIcon className="h-7 w-7 text-[#ff7a18]/80" />
                            <span className="font-mono text-[11px] tracking-[0.12em] uppercase">
                                {project.title}
                            </span>
                        </div>
                    )}
                </a>

                {/* Right Project Details */}
                <div className="flex h-full flex-col justify-between">
                    <div>
                        <div className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#78716c] uppercase dark:text-[#7c828d]">
                            <span>{numLabel}</span>
                            <span className="text-[#ff7a18]">—</span>
                            <span>{primaryTag}</span>
                        </div>

                        <h3 className="text-xl font-bold tracking-tight text-[#1c1917] transition-colors group-hover:text-[#ff7a18] sm:text-2xl dark:text-[#f4f4f5]">
                            {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#57534e] dark:text-[#9ca3af]">
                            {project.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.tech.map((tech, techIndex) => (
                                <span
                                    key={techIndex}
                                    className="rounded-full border border-[#ddd6c8] bg-[#faf7f0] px-2.5 py-0.5 font-mono text-[11px] text-[#44403c] dark:border-[#2e343d] dark:bg-[#242830] dark:text-[#cbd5e1]"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Bottom Action Row */}
                    <div className="mt-5 flex items-center justify-between border-t border-[#e2dbcd] pt-4 dark:border-[#2a2f37]">
                        <div className="flex items-center gap-5">
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#44403c] transition-colors hover:text-[#ff7a18] dark:text-[#d4d4d8] dark:hover:text-[#ff8a2b]"
                            >
                                <Github className="h-4 w-4" />
                                <span>View Code</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>

                            <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-sm font-medium text-[#57534e] transition-colors hover:text-[#ff7a18] dark:text-[#9ca3af] dark:hover:text-[#ff8a2b]"
                            >
                                <span>Live Demo</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                        </div>

                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title}`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8d0c1] bg-[#faf7f0] text-[#ff7a18] transition-all duration-300 hover:border-[#ff7a18] hover:bg-[#ff7a18] hover:text-white dark:border-[#343a44] dark:bg-[#252930] dark:text-[#ff8a2b] dark:hover:bg-[#ff7a18] dark:hover:text-white"
                        >
                            <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default ProjectCard;
