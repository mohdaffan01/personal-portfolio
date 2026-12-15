import React, { useState, useEffect } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { heroData } from "../data/hero";
import { AnimatedSections } from "../hooks/useIntersectionObserver";
import profileSilhouette from "../assets/profile-silhouette.png";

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
            className={`relative overflow-hidden rounded-3xl border border-[#ddd6c8] bg-[#faf7f0] p-7 shadow-sm transition-all duration-1000 sm:p-11 dark:border-[#262a31] dark:bg-[#171a1e] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${hasAnimated.hero !== false
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
                }`}
        >
            {/* Ambient Orange Corner Glow */}
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#ff7a18]/12 blur-[90px]" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.25fr_0.95fr]">
                {/* Left Content */}
                <div className="order-2 lg:order-1">
                    {/* Section Number Badge + Greeting Eyebrow */}
                    <div className="mb-6 flex items-start gap-4">
                        <div className="flex flex-col items-center gap-1.5 pt-0.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ddd6c8] bg-[#f2ede2] font-mono text-xs font-medium text-[#57534e] dark:border-[#2d323a] dark:bg-[#20242a] dark:text-[#9ca3af]">
                                00
                            </div>
                            <div className="flex items-center gap-1">
                                <span className="h-1 w-1 rounded-full bg-[#57534e] dark:bg-zinc-300" />
                                <span className="h-1 w-1 rounded-full bg-[#d6cfc2] dark:bg-zinc-600" />
                                <span className="h-1 w-1 rounded-full bg-[#d6cfc2] dark:bg-zinc-600" />
                            </div>
                        </div>

                        <div className="mt-1 hidden h-8 w-px bg-[#e2dbcd] dark:bg-[#2a2f37] sm:block" />

                        <div className="flex items-center gap-2 pt-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a18] shadow-[0_0_8px_#ff7a18]" />
                            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#78716c] uppercase dark:text-[#7c828d]">
                                PORTFOLIO // {heroData.greeting}
                            </span>
                        </div>
                    </div>

                    {/* Name */}
                    <h1 className="text-4xl font-extrabold tracking-tight text-[#1c1917] sm:text-6xl dark:text-[#f4f4f5]">
                        {heroData.name}
                    </h1>

                    {/* Typewriter Role */}
                    <div className="mt-3 min-h-[3.2rem] sm:min-h-[3.5rem]">
                        <h2 className="text-xl font-medium text-[#57534e] sm:text-2xl dark:text-[#a1a6b0]">
                            {heroData.rolePrefix && (
                                <span className="mr-2 font-mono text-sm tracking-[0.12em] text-[#78716c] sm:text-base dark:text-[#7c828d]">
                                    {heroData.rolePrefix}
                                </span>
                            )}
                            <span className="font-semibold text-[#ff7a18]">
                                {currentText}
                                <span className="animate-pulse font-bold text-[#ff7a18]">|</span>
                            </span>
                        </h2>
                    </div>

                    {/* Description */}
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#57534e] sm:text-base dark:text-[#8b919c]">
                        {heroData.description}
                    </p>

                    {/* CTA Pill Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                        {heroData.ctaButtons.map((button, index) =>
                            button.variant === "primary" ? (
                                <a
                                    key={index}
                                    href={button.href}
                                    className="group inline-flex items-center gap-3 rounded-full border border-[#292524] bg-[#1c1917] py-1.5 pr-5 pl-1.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:border-[#ff7a18]/70 hover:shadow-[0_0_20px_rgba(255,122,24,0.25)] dark:border-[#343a44] dark:bg-[#23272e]"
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
                                    className="inline-flex items-center rounded-full border border-[#d8d0c1] bg-[#f2ede2] px-5 py-2.5 text-sm font-semibold text-[#1c1917] transition-all duration-300 hover:border-[#ff7a18]/60 hover:text-[#ff7a18] dark:border-[#2e333c] dark:bg-[#1e2228] dark:text-[#d4d4d8] dark:hover:text-white"
                                >
                                    {button.text}
                                </a>
                            )
                        )}
                    </div>

                    {/* Social Links + Stats */}
                    <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-[#e2dbcd] pt-6 dark:border-[#262a31]">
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
                                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8d0c1] bg-[#f2ede2] text-[#57534e] transition-all duration-300 hover:scale-105 hover:border-[#ff7a18]/60 hover:text-[#ff7a18] dark:border-[#2e333c] dark:bg-[#1f2329] dark:text-[#9ca3af] dark:hover:text-[#ff8a2b]"
                                    >
                                        <IconComponent className="h-4 w-4" />
                                    </a>
                                );
                            })}
                        </div>

                        <div className="hidden h-7 w-px bg-[#e2dbcd] sm:block dark:bg-[#2a2f37]" />

                        <div className="flex items-center gap-6">
                            {heroData.stats.map((stat, index) => (
                                <div key={index}>
                                    <div className="text-lg font-bold text-[#1c1917] dark:text-[#f4f4f5]">
                                        {stat.number}
                                    </div>
                                    <div className="font-mono text-[10px] tracking-[0.12em] text-[#78716c] uppercase dark:text-[#7c828d]">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Theme-Aware Silhouette Portrait inside Orbital Rings */}
                <div className="order-1 lg:order-2 relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
                    {/* Back Measurement Rings & Halo */}
                    <svg
                        viewBox="0 0 320 320"
                        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                        aria-hidden="true"
                    >
                        <defs>
                            <radialGradient id="heroOrangeGlow" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="#ff7a18" stopOpacity="0.42" />
                                <stop offset="100%" stopColor="#ff7a18" stopOpacity="0" />
                            </radialGradient>
                        </defs>

                        {/* Soft Orange Halo */}
                        <circle cx="160" cy="160" r="115" fill="url(#heroOrangeGlow)" />

                        {/* Concentric Solid Rings */}
                        <circle
                            cx="160"
                            cy="160"
                            r="142"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            className="text-zinc-300 dark:text-white/15"
                        />
                        <circle
                            cx="160"
                            cy="160"
                            r="116"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="3 6"
                            className="text-zinc-300 dark:text-white/18"
                        />
                        <circle
                            cx="160"
                            cy="160"
                            r="88"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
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
                    </svg>

                    {/* Center Silhouette Portrait (Clipped to Middle Circle, Overlaps Inner Ring) */}
                    <div className="relative z-10 flex h-[208px] w-[208px] items-end justify-center overflow-hidden rounded-full sm:h-[232px] sm:w-[232px]">
                        <img
                            src={profileSilhouette}
                            alt={heroData.name}
                            className="h-[92%] w-[92%] object-contain object-bottom transition-all duration-300 dark:invert"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
