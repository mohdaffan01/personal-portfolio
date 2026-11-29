import React, { useState, useEffect } from "react";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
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
            //typing effect
            if (currentText.length < currentRole.length) {
                const timeout = setTimeout(() => {
                    setCurrentText(currentRole.slice(0, currentText.length + 1));
                }, typingSpeed);
                return () => clearTimeout(timeout);
            } else {
                //wait before starting to delete
                const timeout = setTimeout(() => {
                    setIsDeleting(true);
                    setTypingSpeed(100);
                }, 2000);
                return () => clearTimeout(timeout);
            }
        } else {
            //deleting effect 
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

    const scrollToAbout = (): void => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-slate-200 py-20 cursor-default"
        >
            {/* background element */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-4 -right-40 w-96 h-96 bg-slate-300/10 rounded-full opacity-30 blur-3xl animate-pulse"></div>

                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-zinc-500/20 rounded-full opacity-20 blur-3xl animate-pulse delay-1000"></div>

                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-slate-400/10 rounded-full opacity-20 blur-3xl animate-pulse delay-1000">
                </div>
            </div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 text-center h-full flex flex-col justify-center">
                <div id="hero" className={`transition-all duration-1000 ${hasAnimated.hero !== false
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'}`}>

                    {/* greeting */}
                    <div className="relative z-10 mb-4">
                        <span className="inline-block px-4 py-2 bg-zinc-900 border border-slate-700/60 text-slate-300 rounded-full text-sm font-medium animate-fade-in shadow-sm">
                            {heroData.greeting}
                        </span>
                    </div>
                    {/* name */}
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 bg-gradient-to-r from-slate-100 via-slate-300 to-zinc-400 bg-clip-text text-transparent animate-fade-in-up">
                        {heroData.name}
                    </h1>

                    {/* Typewriter Role */}
                    <div className="h-12 md:h-16 mb-6 flex items-center justify-center">
                        <h2 className="text-2xl md:text-4xl font-semibold text-slate-200">
                            I am a {' '}
                            <span className="relative">
                                <span className="text-red-500 font-extrabold drop-shadow-[0_0_12px_rgba(239,68,68,0.7)]">{currentText}
                                    <span className="animate-pulse text-red-500 font-extrabold">|</span>
                                </span>
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-500 via-red-500/80 to-transparent shadow-[0_0_10px_rgba(239,68,68,0.6)]"></span>
                            </span>
                        </h2>
                    </div>

                    {/* description */}
                    <p className="text-base md:text-lg text-zinc-400 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-200">{heroData.description}</p>

                     {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8 animate-fade-in-up delay-300">
                        {heroData.ctaButtons.map((button, index) => (
                            <a key={index} href={button.href} className={`px-6 py-3 rounded-lg transition-all duration-300 font-semibold text-sm ${button.variant === 'primary' ? 'bg-gradient-to-r from-slate-200 via-zinc-300 to-slate-300 text-zinc-950 shadow-md hover:from-slate-100 hover:to-zinc-200 hover:text-red-600 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] transform hover:scale-105' : 'border border-slate-700 bg-zinc-900/60 text-slate-300 hover:bg-zinc-800 hover:text-red-500 hover:border-red-500/60'}`}>
                                {button.text}
                            </a>
                        ))}
                    </div>

                    {/* Social links */}
                    <div className="flex justify-center space-x-6 mb-8 animate-fade-in-up delay-400">
                        {heroData.socialLinks.map((social, index) => {
                            const IconComponent =
                                social.icon === "Github"
                                    ? Github
                                    : social.icon === "Linkedin"
                                        ? Linkedin
                                        : Mail;

                            return (
                                <a key={index} href={social.url}
                                    className="group p-3 bg-zinc-900/80 border border-slate-800 rounded-full shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:border-red-500/50 hover:bg-zinc-800">
                                    <IconComponent className="w-5 h-5 text-zinc-400 group-hover:text-red-500 transition-colors" /> </a>
                            );
                        })}
                    </div>

                    {/* Stats  */}
                    <div className="grid grid-cols-2 gap-6 max-w-md mx-auto mb-8 animate-fade-in-up delay-500 border-t border-b border-zinc-800/80 py-6">
                        {heroData.stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-2xl md:text-3xl font-extrabold text-slate-200 mb-1">{stat.number}</div>
                                <div className="text-xs text-zinc-400 font-medium tracking-wide uppercase">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Scroll indicator  */}
                    <div className="animate-bounce">
                        <button onClick={scrollToAbout} className="group flex flex-col items-center text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.7)] hover:drop-shadow-[0_0_22px_rgba(239,68,68,1)] hover:scale-110 transition-all duration-300 cursor-pointer">
                            <span className="text-xs uppercase tracking-wider mb-2 font-semibold">Learn more</span>
                            <ArrowDown className="w-5 h-5 group-hover:transform group-hover:translate-y-1 transition-all duration-300 text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] group-hover:drop-shadow-[0_0_22px_rgba(239,68,68,1)]" />
                        </button>
                    </div>

                </div>
            </div>
            
            {/* Floating Element  */}
            <div className="absolute top-20 left-10 w-4 h-4 bg-zinc-700  opacity-40 animate-float"></div>
            <div className="absolute top-40 right-20 w-6 h-6 bg-red-900  opacity-40 animate-float delay-1000"></div>
            <div className="absolute bottom-40 left-20 w-3 h-3 bg-zinc-700 opacity-40 animate-float delay-2000"></div>
            <div className="absolute bottom-40 right-20 w-5 h-5 bg-zinc-700 opacity-40 animate-float delay-1000"></div>
            <div className="absolute top-60 left-30 w-4 h-4 bg-red-700 opacity-40 animate-float"></div>
            <div className="absolute top-80 right-30 w-6 h-6 bg-red-900  opacity-40 animate-float delay-2000"></div>
            <div className="absolute top-100 right-20 w-6 h-6 bg-zinc-800  opacity-40 animate-float delay-3000"></div>
            
        </section>
    );
};

export default Hero;
