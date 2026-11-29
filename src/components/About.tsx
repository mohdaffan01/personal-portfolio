import React from "react";
import { Github, Linkedin, Mail, Code, Server, Smartphone, ExternalLink } from 'lucide-react';
import { AnimatedSections } from "../hooks/useIntersectionObserver";

interface AboutProps {
    hasAnimated: AnimatedSections;
}

interface FeatureItem {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const About: React.FC<AboutProps> = ({ hasAnimated }) => {
    const features: FeatureItem[] = [
        {
            icon: <Code className="w-8 h-8 mb-4 text-slate-300 group-hover:text-red-500 transition-colors" />,
            title: "Clean Code",
            description: "Writing clean, readable, and maintainable code by following industry best practices and proper project structure."
        },
        {
            icon: <Server className="w-8 h-8 mb-4 text-slate-300 group-hover:text-red-500 transition-colors" />,
            title: "Backend Developer",
            description: "Building scalable and secure server-side applications, designing REST APIs, and managing databases efficiently."
        },
        {
            icon: <Smartphone className="w-8 h-8 mb-4 text-slate-300 group-hover:text-red-500 transition-colors" />,
            title: "Responsive",
            description: "Creating responsive user interfaces with a basic understanding of frontend to ensure smooth backend integration."
        },
        {
            icon: <ExternalLink className="w-8 h-8 mb-4 text-slate-300 group-hover:text-red-500 transition-colors" />,
            title: "Performance",
            description: "Optimizing backend logic, API responses, and database queries to improve application performance and reliability."
        }
    ];

    return (
        <section id="about" className="py-16 px-6 bg-black">
            <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 delay-200 ${hasAnimated?.about ? 'opacity-100 translate-y-0 ' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl font-bold mb-12 text-center text-slate-200">About me</h2>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-lg text-zinc-400 mb-6">
                                I am a full stack developer specializing in the MERN stack, building scalable web applications end to end. I am particularly strong in Java, with solid problem-solving skills, clean coding practices, and experience designing reliable, efficient back-end systems using modern tools and best development standards.
                            </p>
                            <div className="flex space-x-4 ">
                                <Github className="w-6 h-6 text-zinc-400 hover:text-red-500 cursor-pointer transition-colors" />
                                <Linkedin className="w-6 h-6 text-zinc-400 hover:text-red-500 cursor-pointer transition-colors" />
                                <Mail className="w-6 h-6 text-zinc-400 hover:text-red-500 cursor-pointer transition-colors" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6 ">
                            {features.map((feature, index) => (
                                <div key={index} className="group bg-zinc-900 p-6 rounded-lg border border-zinc-800 hover:border-red-500/60 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all duration-300"> {feature.icon}
                                    <h3 className="font-semibold mb-2 text-slate-200 group-hover:text-red-500 transition-colors"> {feature.title}</h3>
                                    <p className="text-zinc-400 text-sm">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
