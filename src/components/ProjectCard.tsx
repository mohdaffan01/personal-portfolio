import React from "react";
import { Github, ExternalLink } from 'lucide-react';
import { Project } from "../data/projects";

interface ProjectCardProps {
    project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    return (
        <div className="group bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden hover:border-red-500/60 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
            <div className="h-48 bg-linear-to-br from-zinc-800 to-black flex items-center justify-center border-b border-zinc-800/60">
                <div className="text-6xl font-bold text-slate-400 group-hover:text-red-500 transition-colors">{project.title.charAt(0)}</div>
            </div>
            <div className="p-6 flex flex-col grow">
                <h3 className="text-xl font-semibold mb-3 text-slate-200 group-hover:text-red-500 transition-colors">
                    {project.title}
                </h3>
                <p className="text-zinc-400 mb-4 text-sm leading-relaxed grow">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                        <span key={techIndex} className="px-3 py-1 bg-zinc-800/90 text-slate-300 border border-slate-700/40 rounded-full text-xs font-medium">
                            {tech}
                        </span>
                    ))}
                </div>
                <div className="flex space-x-4 mt-auto">
                    <a href={project.github} className="flex items-center text-zinc-400 hover:text-red-500 transition-colors text-sm font-medium">
                        <Github className="w-4 h-4 mr-1" />
                        Code
                    </a>
                    <a href={project.demo} className="flex items-center text-zinc-400 hover:text-red-500 transition-colors text-sm font-medium">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Demo
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
