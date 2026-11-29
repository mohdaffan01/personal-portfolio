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
    roles: string[];
    description: string;
    stats: HeroStat[];
    socialLinks: HeroSocialLink[];
    ctaButtons: HeroCtaButton[];
}

export const heroData: HeroData = {
    greeting: "⚫Hello, I'm",
    name: "Mohd Affan",
    roles: [
        "MERN Stack Developer",
        "Java developer",
        "Node.js Specialist",
        "Creative Coder"
    ],
    description: "I specialize in building secure, scalable, and high-performance full-stack applications using React, Node.js, JavaScript, and TypeScript. I have a strong understanding of System Design (HLD & LLD), SQL, Docker, and AI-powered application development, enabling me to build efficient, reliable, and user-friendly applications that solve real-world problems.",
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