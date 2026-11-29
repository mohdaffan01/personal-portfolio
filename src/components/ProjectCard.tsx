import React from "react";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Project } from "../data/projects";

interface ProjectCardProps {
    project: Project;
    index: number;
}

const renderPreviewDiagram = (index: number): React.ReactNode => {
    switch (index % 4) {
        case 0:
            // API Gateway / Load Balancer Architecture Diagram
            return (
                <svg viewBox="0 0 180 110" className="h-24 w-36 shrink-0" aria-hidden="true">
                    <rect x="6" y="42" width="38" height="26" rx="5" fill="#fff" stroke="#d6d3cd" />
                    <text x="25" y="58" textAnchor="middle" fontSize="8" fontWeight="600" fill="#27272a">
                        LB
                    </text>
                    <path d="M44 55 H64 M64 25 V85 M64 25 H82 M64 55 H82 M64 85 H82" stroke="#a1a1aa" strokeWidth="1.2" fill="none" />
                    <rect x="82" y="13" width="46" height="24" rx="5" fill="#fde6d8" stroke="#ff7a18" />
                    <text x="105" y="28" textAnchor="middle" fontSize="7" fontWeight="600" fill="#18181b">
                        Node 1
                    </text>
                    <rect x="82" y="43" width="46" height="24" rx="5" fill="#fff" stroke="#d6d3cd" />
                    <text x="105" y="58" textAnchor="middle" fontSize="7" fontWeight="600" fill="#27272a">
                        Node 2
                    </text>
                    <rect x="82" y="73" width="46" height="24" rx="5" fill="#fff" stroke="#d6d3cd" />
                    <text x="105" y="88" textAnchor="middle" fontSize="7" fontWeight="600" fill="#27272a">
                        Node 3
                    </text>
                    <path d="M128 25 H142 M128 55 H142 M142 25 V55 M142 40 H150" stroke="#a1a1aa" strokeWidth="1.2" fill="none" />
                    <rect x="148" y="24" width="26" height="34" rx="5" fill="#18181b" />
                    <text x="161" y="44" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#ff8a2b">
                        Redis
                    </text>
                </svg>
            );
        case 1:
            // Multithreaded Proxy + LRU Cache Stack Diagram
            return (
                <svg viewBox="0 0 180 110" className="h-24 w-36 shrink-0" aria-hidden="true">
                    <rect x="12" y="18" width="46" height="20" rx="4" fill="#fff" stroke="#d6d3cd" />
                    <text x="35" y="31" textAnchor="middle" fontSize="7" fontWeight="600" fill="#27272a">
                        Socket
                    </text>
                    <rect x="12" y="46" width="46" height="20" rx="4" fill="#fff" stroke="#d6d3cd" />
                    <text x="35" y="59" textAnchor="middle" fontSize="7" fontWeight="600" fill="#27272a">
                        pthread
                    </text>
                    <rect x="12" y="74" width="46" height="20" rx="4" fill="#fff" stroke="#d6d3cd" />
                    <text x="35" y="87" textAnchor="middle" fontSize="7" fontWeight="600" fill="#27272a">
                        Mutex
                    </text>
                    <path d="M58 28 H82 M58 56 H82 M58 84 H82 M82 28 V84 M82 56 H98" stroke="#a1a1aa" strokeWidth="1.2" fill="none" />
                    <rect x="98" y="18" width="68" height="22" rx="4" fill="#fde6d8" stroke="#ff7a18" />
                    <text x="132" y="32" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#18181b">
                        LRU: HIT
                    </text>
                    <rect x="98" y="45" width="68" height="22" rx="4" fill="#fff" stroke="#d6d3cd" />
                    <text x="132" y="59" textAnchor="middle" fontSize="7" fontWeight="600" fill="#52525b">
                        Block 02
                    </text>
                    <rect x="98" y="72" width="68" height="22" rx="4" fill="#fff" stroke="#d6d3cd" />
                    <text x="132" y="86" textAnchor="middle" fontSize="7" fontWeight="600" fill="#52525b">
                        Block 03
                    </text>
                </svg>
            );
        case 2:
            // Admin Dashboard UI Wireframe
            return (
                <svg viewBox="0 0 180 110" className="h-24 w-36 shrink-0" aria-hidden="true">
                    <rect x="10" y="12" width="160" height="86" rx="8" fill="#fff" stroke="#d6d3cd" />
                    <rect x="18" y="20" width="30" height="70" rx="4" fill="#f4f1ea" />
                    <rect x="23" y="27" width="20" height="5" rx="2" fill="#ff7a18" />
                    <rect x="23" y="37" width="16" height="4" rx="2" fill="#d4d4d8" />
                    <rect x="23" y="46" width="18" height="4" rx="2" fill="#d4d4d8" />
                    <rect x="56" y="20" width="32" height="22" rx="4" fill="#fde6d8" stroke="#ff7a18" />
                    <rect x="94" y="20" width="32" height="22" rx="4" fill="#f4f1ea" />
                    <rect x="132" y="20" width="30" height="22" rx="4" fill="#f4f1ea" />
                    <rect x="56" y="48" width="106" height="42" rx="5" fill="#f9f7f3" stroke="#e4e1da" />
                    <polyline
                        points="64,80 82,66 102,73 124,56 154,62"
                        fill="none"
                        stroke="#ff7a18"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );
        default:
            // Portfolio / Orbital Preview Card
            return (
                <svg viewBox="0 0 180 110" className="h-24 w-36 shrink-0" aria-hidden="true">
                    <rect x="10" y="12" width="160" height="86" rx="8" fill="#181b1f" />
                    <rect x="44" y="19" width="92" height="10" rx="5" fill="#252930" />
                    <circle cx="52" cy="24" r="2.2" fill="#ff7a18" />
                    <rect x="22" y="40" width="62" height="7" rx="3" fill="#f4f4f5" />
                    <rect x="22" y="52" width="46" height="4" rx="2" fill="#71717a" />
                    <rect x="22" y="66" width="38" height="12" rx="6" fill="#ff7a18" />
                    <circle cx="132" cy="62" r="20" fill="none" stroke="#3f3f46" strokeWidth="1" />
                    <ellipse cx="132" cy="62" rx="24" ry="8" transform="rotate(-18 132 62)" fill="none" stroke="#ff7a18" strokeWidth="1.2" />
                    <circle cx="132" cy="62" r="8" fill="#e4e4e7" />
                    <circle cx="132" cy="62" r="2" fill="#ff7a18" />
                </svg>
            );
    }
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
    const numLabel = String(index + 1).padStart(2, "0");
    const primaryTag = project.tech[0] ? project.tech[0].toUpperCase() : "PROJECT";

    return (
        <article className="group rounded-2xl border border-[#e2dbcd] bg-[#f3eee4] p-5 transition-all duration-300 hover:border-[#ff7a18]/50 hover:shadow-[0_12px_35px_rgba(255,122,24,0.08)] sm:p-6 dark:border-[#2a2f37] dark:bg-[#1d2025] dark:hover:border-[#ff7a18]/45 dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
            <div className="grid items-center gap-6 md:grid-cols-[310px_1fr]">
                {/* Left Cream Thumbnail Card (Primers Style) */}
                <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-xl border border-[#e2dbcd] bg-[#faf7f0] p-4 text-[#18181b] transition-transform duration-300 group-hover:scale-[1.01] dark:border-white/10"
                >
                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-zinc-800 shadow-2xs">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a18]" />
                            {project.title}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500">#{numLabel}</span>
                    </div>

                    <div className="my-2 flex items-center justify-between gap-2">
                        <div className="space-y-1.5">
                            <div className="text-xs font-bold leading-snug text-zinc-900">
                                {project.tech.slice(0, 2).join(" + ")}
                            </div>
                            <span className="inline-block rounded bg-[#fde2cf] px-1.5 py-0.5 text-[10px] font-semibold text-[#c2410c]">
                                {project.tech[2] ?? "Production"}
                            </span>
                        </div>
                        {renderPreviewDiagram(index)}
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-zinc-500">
                        <span>built by @mohdaffan01</span>
                        <span className="font-mono font-medium text-zinc-700">view →</span>
                    </div>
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
