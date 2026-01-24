import React from "react";
import { Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project }) => {
    return (
        <div className="group bg-white-900 border border-blue-900 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
            <div className="h-48 bg-linear-to-br from-blue-900 to-gray-800 flex items-center justify-center">
                <div className="text-6xl font-bold text-gray-300">{project.title.charAt(0)}</div>
            </div>
            <div className="p-6 flex flex-col grow">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-gray-600 transition-colors">
                    {project.title}
                </h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed grow">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                        <span key={techIndex} className="px-3 py-1 bg-blue-900 text-gray-400 rounded-full text-xs">
                            {tech}
                        </span>
                    ))}
                </div>
                <div className="flex space-x-4 mt-auto">
                    <a href={project.github} className="flex items-center text-gray-600 hover:text-black transition-colors text-sm">
                        <Github className="w-4 h-4 mr-1" />
                        Code
                    </a>
                    <a href={project.demo} className="flex items-center text-gray-600 hover:text-black transition-colors text-sm">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Demo
                    </a>
                </div>
            </div>
        </div>
    )
}

export default ProjectCard;