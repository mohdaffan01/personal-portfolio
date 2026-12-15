export interface HeroStat {
    number: string;
    label: string;
}

export interface HeroSocialLink {
    name: string;
    url: string;
    icon: string;
}

export interface HeroCtaButton {
    text: string;
    href: string;
    variant: "primary" | "secondary";
}

export interface HeroData {
    greeting: string;
    name: string;
    rolePrefix: string;
    roles: string[];
    description: string;
    stats: HeroStat[];
    socialLinks: HeroSocialLink[];
    ctaButtons: HeroCtaButton[];
}

export const heroData: HeroData = {
    greeting: "⚫Hello, I'm",
    name: "Mohd Affan",
    rolePrefix: "role //",
    roles: [
        "MERN Stack Developer",
        "Java developer",
        "Node.js Backend Architect",
        "Distributed Systems & HLD",

    ],
    description: "I architect and engineer production-grade, low-latency systems using JavaScript, TypeScript, Node.js, and React, specializing in secure and scalable full-stack MERN applications. Backed by strong High-Level & Low-Level System Design (HLD/LLD), SQL optimization, and Dockerized deployments, I connect intuitive user interfaces with resilient backend architecture—enhanced with AI-powered workflows to solve complex, real-world problems.",
    stats: [
        { number: "50+", label: "Projects Completed" },
        { number: "130+", label: "DSA Problems Solved" }

    ],
    socialLinks: [
        {
            name: "GitHub",
            url: "https://github.com/mohdaffan01",
            icon: "Github"
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/mohdaffan01/",
            icon: "Linkedin"
        },
        {
            name: "Email",
            url: "mailto:mohdaffan338@gmail.com",
            icon: "Mail"
        }
    ],
    ctaButtons: [
        {
            text: "View My Work",
            href: "#projects",
            variant: "primary"
        },
        {
            text: "Let's Connect",
            href: "#contact",
            variant: "secondary"
        }
    ]
};