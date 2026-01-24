import React, { useState, useEffect } from "react";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

import { heroData } from "../data/hero.js";

const Hero = ({ hasAnimated }) => {
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);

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
                    setCurrentText(currentText.slice(0, currentText.length - 1))
                }, typingSpeed);
                return () => clearTimeout(timeout);
            } else {
                setIsDeleting(false);
                setCurrentTextIndex((prev) => (prev + 1) % roles.length);
                setTypingSpeed(150);
            }
        }
    }, [currentText, currentTextIndex, isDeleting, typingSpeed, roles]);

    const scrollToAbout = () => {
        document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-gray-500 via-gray-900 to-gray-900 pt-2"> {/**change here */}
            {/* background element */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-4 -right-40 w-80 h-80 bg-linear-to-br from-blue-900 to-purple-900 rounded-full opacity-10 blur-3xl animate-pulse"></div>

                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-linear-to-br from-green-900 to-blue-900 rounded-full opacity-10 blur-3xl animate-pulse delay-1000"></div>

                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-linear-to-br from-green-900 to-blue-900 rounded-full opacity-5 blur-3xl animate-pulse delay-1000">
                </div>
            </div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-size-[50px_50px]"></div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 text-center h-full flex flex-col justify-center">
                <div id="hero" className={`transition-all duration-1000 ${hasAnimated.hero !== false
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'}`}>

                    {/* greeting */}
                    <div className="relative z-10 mb-4">
                        <span className="inline-block px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-medium animate-fade-in">
                            {heroData.greeting}
                        </span>
                    </div>
                    {/* name */}
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4 bg-linear-to-br from-gray-500 via-blue-800 to-gray-600 bg-clip-text text-transparent animate-fade-in-up ">
                        {heroData.name}
                    </h1>

                    {/* Typewriter Role */}
                    <div className="h-12 md:h-16 mb-6 flex items-center justify-center">
                        <h2 className="text-2xl md:text-4xl font-semibold text-gray-500">
                            I am a {' '}
                            <span className="relative">
                                <span className="text-blue-700 font-bold">{currentText}
                                    <span className="animate-pulse"></span>
                                </span>
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-linear-to-br from-blue-500 to-gray-600"></span>
                            </span>
                        </h2>
                    </div>

                    {/* description */}
                    <p className="text-base md:text-lg text-gray-500 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up dealy-200 ">{heroData.description}</p>

                     {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8 animate-fade-in-up delay-300">
                        {heroData.ctaButtons.map((button, index) => (
                            <a key={index} href={button.href} className={`group relative px-5 py-2.5 rounded-lg transition-all duration-300 font-medium text-sm ${button.variant === 'primary' ? 'bg-gray-900 text-blue-100 shadow-lg hover:shadow-xl hover:bg-gray-900' : 'border-2 border-black text-gray-200 hover:bg-gray-900 hover:text-gray-200'}`}>
                                {button.variant === 'primary' && (
                                    <div className="absolute inset-0 bg-linear-to-r from-gray-500 to-blue-900 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                )}
                                <span className={button.variant === 'primary' ? 'relative z-10' : ''}>
                                    {button.text}
                                </span>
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
                                    className="group p-3 bg-blue-900 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-110 hover:translate-y-1">
                                    <IconComponent className="w-6 h-6  text-gray-400 group-hover:text-black transition-colors" /> </a>
                            );
                        })}
                    </div>

                    {/* Stats  */}
                    <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-8 animate-fade-in-up delay-500">
                        {heroData.stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-2xl font-bold text-gray-600 mb-1">{stat.number}</div>
                                <div className="text-xs text-blue-900 ">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Scroll indicator  */}
                    <div className="animate-bounce">
                        <button onClick={scrollToAbout} className="group flex flex-col items-center text-gray-600 hover:text-black transition-colors cursor-pointer">
                            <span className="text-sm mb-2">Learn more</span>
                            <ArrowDown className="w-6 h-6 group-hover:transform group-hover:translate-y-1 transition-transform" />
                        </button>
                    </div>

                </div>
            </div>
            
            {/* Floating Element  */}
            <div className="absolute top-20 left-10 w-4 h-4 bg-blue-900 square opacity-60 animate-float"></div>
            <div className="absolute top-40 right-20 w-6 h-6 bg-green-900 square opacity-60 animate-float delay-1000"></div>
            <div className="absolute bottom-40 left-20 w-3 h-3 bg-green-900 square opacity-60 animate-float delay-2000"></div>
            <div className="absolute bottom-40 right-20 w-5 h-5 bg-blue-700 square opacity-60 animate-float delay-1000"></div>
            <div className="absolute top-60 left-30 w-4 h-4 bg-blue-400 square opacity-60 animate-float"></div>
            <div className="absolute top-80 right-30 w-6 h-6 bg-green-900 square opacity-60 animate-float delay-3000"></div>
            
        </section>
    );


};

export default Hero;