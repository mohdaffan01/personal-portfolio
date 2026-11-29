import React, { useState, useEffect } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { heroData } from "../data/hero";
import { AnimatedSections } from "../hooks/useIntersectionObserver";

interface HeroProps {
    hasAnimated: AnimatedSections;
}

const Hero: React.FC<HeroProps> = ({ hasAnimated }) => {
    const [currentTextIndex, setCurrentTextIndex] = useState<number>(0);
    const [currentText, setCurrentText] = useState<string>('');
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const [typingSpeed, setTypingSpeed] = useState<number>(150);

    const { roles } = heroData;

    useEffect(() => {
        const currentRole = roles[currentTextIndex];
        if (!isDeleting) {
            if (currentText.length < currentRole.length) {
                const timeout = setTimeout(() => {
                    setCurrentText(currentRole.slice(0, currentText.length + 1));
                }, typingSpeed);
                return () => clearTimeout(timeout);
            } else {
                const timeout = setTimeout(() => {
                    setIsDeleting(true);
                    setTypingSpeed(100);
                }, 2000);
                return () => clearTimeout(timeout);
            }
        } else {
            if (currentText.length > 0) {
                const timeout = setTimeout(() => {
                    setCurrentText(currentText.slice(0, currentText.length - 1));
                }, typingSpeed);
                return () => clearTimeout(timeout);
            } else {
                setIsDeleting(false);
                setCurrentTextIndex((prev) => (prev + 1) % roles.length);
                setTypingSpeed(150);
            }
        }
    }, [currentText, currentTextIndex, isDeleting, typingSpeed, roles]);

    return (
        <section
            id="hero"
            className={`relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition-all duration-1000 sm:p-11 dark:border-[#262a31] dark:bg-[#171a1e] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${
                hasAnimated.hero !== false
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
            }`}
        >
            {/* Ambient Orange Corner Glow */}
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#ff7a18]/12 blur-[90px]" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.25fr_0.95fr]">
                {/* Left Content */}
                <div>
                    {/* Section Number Badge + Greeting Eyebrow */}
                    <div className="mb-6 flex items-start gap-4">
                        <div className="flex flex-col items-center gap-1.5 pt-0.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-300 bg-zinc-100 font-mono text-xs font-medium text-zinc-600 dark:border-[#2d323a] dark:bg-[#20242a] dark:text-[#9ca3af]">
                                00
                            </div>
                            <div className="flex items-center gap-1">
                                <span className="h-1 w-1 rounded-full bg-zinc-600 dark:bg-zinc-300" />
                                <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                                <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                            </div>
                        </div>

                        <div className="mt-1 hidden h-8 w-px bg-zinc-200 dark:bg-[#2a2f37] sm:block" />

                        <div className="flex items-center gap-2 pt-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a18] shadow-[0_0_8px_#ff7a18]" />
                            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-zinc-500 uppercase dark:text-[#7c828d]">
                                PORTFOLIO // {heroData.greeting}
                            </span>
                        </div>
                    </div>

                    {/* Name */}
                    <h1 className="text-4xl font-extrabold tracking-tight text-[#111315] sm:text-6xl dark:text-[#f4f4f5]">
                        {heroData.name}
                    </h1>

                    {/* Typewriter Role */}
                    <div className="mt-3 min-h-[3.2rem] sm:min-h-[3.5rem]">
                        <h2 className="text-xl font-medium text-zinc-600 sm:text-2xl dark:text-[#a1a6b0]">
                            I am a{" "}
                            <span className="font-semibold text-[#ff7a18]">
                                {currentText}
                                <span className="animate-pulse font-bold text-[#ff7a18]">|</span>
                            </span>
                        </h2>
                    </div>

                    {/* Description */}
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#8b919c]">
                        {heroData.description}
                    </p>

                    {/* CTA Pill Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                        {heroData.ctaButtons.map((button, index) =>
                            button.variant === "primary" ? (
                                <a
                                    key={index}
                                    href={button.href}
                                    className="group inline-flex items-center gap-3 rounded-full border border-zinc-800 bg-[#1c2026] py-1.5 pr-5 pl-1.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:border-[#ff7a18]/70 hover:shadow-[0_0_20px_rgba(255,122,24,0.25)] dark:border-[#343a44] dark:bg-[#23272e]"
                                >
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ff8a2b] to-[#f96302] text-white shadow-[0_0_16px_rgba(255,122,24,0.65)] transition-transform duration-300 group-hover:scale-105">
                                        <ArrowRight className="h-4 w-4" />
                                    </span>
                                    <span>{button.text}</span>
                                </a>
                            ) : (
                                <a
                                    key={index}
                                    href={button.href}
                                    className="inline-flex items-center rounded-full border border-zinc-300 bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-all duration-300 hover:border-[#ff7a18]/60 hover:text-[#ff7a18] dark:border-[#2e333c] dark:bg-[#1e2228] dark:text-[#d4d4d8] dark:hover:text-white"
                                >
                                    {button.text}
                                </a>
                            )
                        )}
                    </div>

                    {/* Social Links + Stats */}
                    <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-zinc-200 pt-6 dark:border-[#262a31]">
                        <div className="flex items-center gap-2.5">
                            {heroData.socialLinks.map((social, index) => {
                                const IconComponent =
                                    social.icon === "Github"
                                        ? Github
                                        : social.icon === "Linkedin"
                                          ? Linkedin
                                          : Mail;

                                return (
                                    <a
                                        key={index}
                                        href={social.url}
                                        target={social.url.startsWith("http") ? "_blank" : undefined}
                                        rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                                        aria-label={social.name}
                                        className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-zinc-100 text-zinc-600 transition-all duration-300 hover:scale-105 hover:border-[#ff7a18]/60 hover:text-[#ff7a18] dark:border-[#2e333c] dark:bg-[#1f2329] dark:text-[#9ca3af] dark:hover:text-[#ff8a2b]"
                                    >
                                        <IconComponent className="h-4 w-4" />
                                    </a>
                                );
                            })}
                        </div>

                        <div className="hidden h-7 w-px bg-zinc-200 sm:block dark:bg-[#2a2f37]" />

                        <div className="flex items-center gap-6">
                            {heroData.stats.map((stat, index) => (
                                <div key={index}>
                                    <div className="text-lg font-bold text-[#111315] dark:text-[#f4f4f5]">
                                        {stat.number}
                                    </div>
                                    <div className="font-mono text-[10px] tracking-[0.12em] text-zinc-500 uppercase dark:text-[#7c828d]">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Orbital Sphere Visual (Inspired by Reference Hero) */}
                <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
                    <svg
                        viewBox="0 0 320 320"
                        className="h-full w-full overflow-visible"
                        aria-hidden="true"
                    >
                        <defs>
                            <radialGradient id="heroSphereGrad" cx="35%" cy="32%" r="65%">
                                <stop offset="0%" stopColor="#ffffff" />
                                <stop offset="45%" stopColor="#d4d4d8" />
                                <stop offset="85%" stopColor="#52525b" />
                                <stop offset="100%" stopColor="#27272a" />
                            </radialGradient>
                            <radialGradient id="heroOrangeGlow" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="#ff7a18" stopOpacity="0.45" />
                                <stop offset="100%" stopColor="#ff7a18" stopOpacity="0" />
                            </radialGradient>
                            <filter id="orangeDotGlow" x="-100%" y="-100%" width="300%" height="300%">
                                <feGaussianBlur stdDeviation="4" result="blur" />
                                <feMerge>
                                    <feMergeNode in="blur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* Soft Orange Halo */}
                        <circle cx="160" cy="160" r="105" fill="url(#heroOrangeGlow)" />

                        {/* Concentric Measurement Rings */}
                        <circle
                            cx="160"
                            cy="160"
                            r="142"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            className="text-zinc-300 dark:text-white/12"
                        />
                        <circle
                            cx="160"
                            cy="160"
                            r="116"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="3 6"
                            className="text-zinc-300 dark:text-white/15"
                        />
                        <circle
                            cx="160"
                            cy="160"
                            r="88"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="1 5"
                            className="text-zinc-400/70 dark:text-white/20"
                        />

                        {/* Crosshair Axis Lines */}
                        <line
                            x1="12"
                            y1="160"
                            x2="308"
                            y2="160"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="2 4"
                            className="text-zinc-300 dark:text-white/10"
                        />
                        <line
                            x1="160"
                            y1="12"
                            x2="160"
                            y2="308"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="2 4"
                            className="text-zinc-300 dark:text-white/10"
                        />

                        {/* Center 3D Sphere */}
                        <circle cx="160" cy="160" r="56" fill="url(#heroSphereGrad)" />
                        <ellipse
                            cx="142"
                            cy="140"
                            rx="16"
                            ry="10"
                            transform="rotate(-28 142 140)"
                            fill="#ffffff"
                            opacity="0.55"
                        />

                        {/* Glowing Center Core Dot */}
                        <circle
                            cx="160"
                            cy="160"
                            r="4"
                            fill="#ff7a18"
                            filter="url(#orangeDotGlow)"
                        />

                        {/* Tilted Orange Orbital Ring */}
                        <g transform="rotate(-16 160 160)">
                            <ellipse
                                cx="160"
                                cy="160"
                                rx="126"
                                ry="44"
                                fill="none"
                                stroke="#ff7a18"
                                strokeWidth="1.5"
                                strokeOpacity="0.85"
                            />
                            {/* Orbiting Glowing Node */}
                            <circle
                                cx="268"
                                cy="184"
                                r="4.5"
                                fill="#ff7a18"
                                filter="url(#orangeDotGlow)"
                            />
                            <circle cx="48" cy="142" r="2.5" fill="#9ca3af" opacity="0.7" />
                        </g>
                    </svg>
                </div>
            </div>
        </section>
    );
};

export default Hero;
