import React from "react";
import { Mail, Github, Linkedin, Sparkles, Sprout } from "lucide-react";
import { contactLinks } from "../data/contact";
import { AnimatedSections } from "../hooks/useIntersectionObserver";
import SectionHeader from "./SectionHeader";

interface ContactProps {
    hasAnimated: AnimatedSections;
}

const Contact: React.FC<ContactProps> = ({ hasAnimated }) => {
    const iconMap: Record<string, React.ReactNode> = {
        "Email Me": <Mail className="h-4 w-4" />,
        "Github": <Github className="h-4 w-4" />,
        "LinkedIn": <Linkedin className="h-4 w-4" />,
    };

    const contactLinksWithIcons = contactLinks.map((link) => ({
        ...link,
        icon: iconMap[link.label],
    }));

    return (
        <section
            id="contact"
            className={`relative overflow-hidden rounded-3xl border border-[#ddd6c8] bg-[#faf7f0] p-7 shadow-sm transition-all duration-1000 delay-300 sm:p-10 dark:border-[#262a31] dark:bg-[#171a1e] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] ${
                hasAnimated.contact ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
            <div className="relative z-10">
                <SectionHeader
                    number="04"
                    eyebrow="// CONTACT"
                    title="Let's Work Together"
                    subtitle="I'm always interested in new opportunities and exciting projects. Feel free to reach out if you'd like to collaborate or just say hello!"
                    activeDotIndex={2}
                />

                {/* Two Info Cards Matching Reference Contact Layout */}
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#e2dbcd] bg-[#f3eee4] p-6 transition-colors hover:border-[#ff7a18]/45 sm:p-7 dark:border-[#2a2f37] dark:bg-[#1d2025]">
                        <div className="mb-5 flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d8d0c1] bg-[#faf7f0] text-[#ff7a18] dark:border-[#323741] dark:bg-[#252930]">
                                <Sparkles className="h-4 w-4" />
                            </div>
                            <span className="font-mono text-[11px] tracking-[0.18em] text-[#78716c] uppercase dark:text-[#7c828d]">
                                PROJECTS &amp; IDEAS
                            </span>
                        </div>
                        <h3 className="text-xl font-bold tracking-tight text-[#1c1917] dark:text-[#f4f4f5]">
                            Have a project or an idea?
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#57534e] dark:text-[#9ca3af]">
                            Want to check my availability for a full-stack or backend role, or just want to geek out about an idea you have? My inbox is open.
                        </p>
                    </div>

                    <div className="relative overflow-hidden rounded-2xl border border-[#e2dbcd] bg-[#f3eee4] p-6 transition-colors hover:border-[#ff7a18]/45 sm:p-7 dark:border-[#2a2f37] dark:bg-[#1d2025]">
                        {/* Subtle Warm Top-Right Glow Like Reference */}
                        <div className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[#ff7a18]/18 blur-2xl" />

                        <div className="relative z-10">
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d8d0c1] bg-[#faf7f0] text-[#ff7a18] dark:border-[#323741] dark:bg-[#252930]">
                                    <Sprout className="h-4 w-4" />
                                </div>
                                <span className="font-mono text-[11px] tracking-[0.18em] text-[#78716c] uppercase dark:text-[#7c828d]">
                                    OPEN TO COLLABORATE
                                </span>
                            </div>
                            <h3 className="text-xl font-bold tracking-tight text-[#1c1917] dark:text-[#f4f4f5]">
                                Building something impactful?
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-[#57534e] dark:text-[#9ca3af]">
                                If you or your team need scalable MERN stack or Java backend engineering with clean architecture and reliable performance, just reach out.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Centered Glowing Orange-Icon CTA Pills (Using Exact contactLinks Data) */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                    {contactLinksWithIcons.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 rounded-full border border-zinc-800 bg-[#1c2026] py-1.5 pr-5 pl-1.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:border-[#ff7a18]/70 hover:shadow-[0_0_22px_rgba(255,122,24,0.28)] dark:border-[#343a44] dark:bg-[#242830]"
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#ff8a2b] to-[#f96302] text-white shadow-[0_0_16px_rgba(255,122,24,0.65)] transition-transform duration-300 group-hover:scale-105">
                                {link.icon}
                            </span>
                            <span>{link.label}</span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Contact;
