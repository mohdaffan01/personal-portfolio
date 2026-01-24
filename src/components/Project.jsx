import React from "react";
import {projects} from "../data/projects.js"
import ProjectCard from "./ProjectCard.jsx";

const Projects = ({hasAnimated}) => {
    return (
        <section id="projects" className="py-16 bg-gray-900 text-gray-400 px-16">
            <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 delay-300 ${hasAnimated.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-10'}`}>
                    <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
                    <div className="grid md:grid-cols-2 lg-grid-cols-3 gap-8">
                        {projects.map((project , index) =>(
                            <ProjectCard key={index} project={project} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
};

export default Projects;