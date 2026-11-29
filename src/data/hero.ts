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
    description: "I specialize in building secure, scalable, and high-performance server-side applications. I also have a good understanding of frontend development, which helps me create well-integrated, user-friendly web applications with real-world impact.",
    stats: [
        { number: "20+", label: "Projects Completed" },
        { number: "100+", label: "DSA Problems Solved" }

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