import React from "react";
import { Github, Linkedin, Mail, Code, Server, Smartphone, ExternalLink } from "lucide-react";
import { AnimatedSections } from "../hooks/useIntersectionObserver";
import { heroData } from "../data/hero";
import { aboutData, AboutFeatureIcon } from "../data/about";
import SectionHeader from "./SectionHeader";

interface AboutProps {
    hasAnimated: AnimatedSections;
}

const featureIcons: Record<AboutFeatureIcon, React.ReactNode> = {
    Code: <Code className="h-4 w-4 text-[#ff7a18]" />,
    Server: <Server className="h-4 w-4 text-[#ff7a18]" />,
    Smartphone: <Smartphone className="h-4 w-4 text-[#ff7a18]" />,
    ExternalLink: <ExternalLink className="h-4 w-4 text-[#ff7a18]" />
};

const About: React.FC<AboutProps> = ({ hasAnimated }) => {
    return (
        <section
            id="about"
            className={`relative overflow-hidden rounded-3xl border border-[#ddd6c8] bg-[#faf7f0] p-7 shadow-sm transition-all duration-1000 sm:p-10 dark:border-[#262a31] dark:bg-[#171a1e] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] ${
                hasAnimated?.about ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
            <div className="relative z-10">
                <SectionHeader
                    number="01"
                    eyebrow={aboutData.eyebrow}
                    title={aboutData.title}
                    activeDotIndex={0}
                />

                <div className="mt-8 grid items-start gap-8 lg:grid-cols-[0.95fr_1.25fr]">
                    <div className="rounded-2xl border border-[#e2dbcd] bg-[#f3eee4] p-6 dark:border-[#2a2f37] dark:bg-[#1d2025]">
                        <p className="text-sm leading-relaxed text-[#57534e] sm:text-base dark:text-[#9ca3af]">
                            {aboutData.bio}
                        </p>

                        <div className="mt-6 flex items-center gap-3 border-t border-[#e2dbcd] pt-5 dark:border-[#2a2f37]">
                            {heroData.socialLinks.map((social, idx) => {
                                const Icon =
                                    social.icon === "Github"
                                        ? Github
                                        : social.icon === "Linkedin"
                                          ? Linkedin
                                          : Mail;
                                return (
                                    <a
                                        key={idx}
                                        href={social.url}
                                        target={social.url.startsWith("http") ? "_blank" : undefined}
                                        rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                                        aria-label={social.name}
                                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d8d0c1] bg-[#faf7f0] text-[#57534e] transition-colors hover:border-[#ff7a18]/60 hover:text-[#ff7a18] dark:border-[#323741] dark:bg-[#23272e] dark:text-[#9ca3af] dark:hover:text-[#ff8a2b]"
                                    >
                                        <Icon className="h-4 w-4" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {aboutData.features.map((feature, index) => (
                            <div
                                key={index}
                                className="group relative overflow-hidden rounded-2xl border border-[#e2dbcd] bg-[#f3eee4] p-5 transition-all duration-300 hover:border-[#ff7a18]/45 dark:border-[#2a2f37] dark:bg-[#1d2025]"
                            >
                                <div className="mb-3 flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d8d0c1] bg-[#faf7f0] dark:border-[#323741] dark:bg-[#252930]">
                                        {featureIcons[feature.icon]}
                                    </div>
                                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#78716c] uppercase dark:text-[#7c828d]">
                                        {feature.eyebrow}
                                    </span>
                                </div>
                                <h3 className="mb-1.5 font-semibold text-[#1c1917] transition-colors group-hover:text-[#ff7a18] dark:text-[#f4f4f5]">
                                    {feature.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-[#57534e] dark:text-[#8b919c]">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
