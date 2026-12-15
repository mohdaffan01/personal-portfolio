export type AboutFeatureIcon = "Code" | "Server" | "Smartphone" | "ExternalLink";

export interface AboutFeature {
    icon: AboutFeatureIcon;
    eyebrow: string;
    title: string;
    description: string;
}

export interface AboutData {
    eyebrow: string;
    title: string;
    bio: string;
    features: AboutFeature[];
}

export const aboutData: AboutData = {
    eyebrow: "// ABOUT ME",
    title: "About me",
    bio: "I am a full stack developer specializing in the MERN stack, building scalable web applications end to end. I am particularly strong in Java, with solid problem-solving skills, clean coding practices, and experience designing reliable, efficient back-end systems using modern tools and best development standards.",
    features: [
        {
            icon: "Code",
            eyebrow: "ARCHITECTURE",
            title: "Clean Code",
            description: "Writing clean, readable, and maintainable code by following industry best practices and proper project structure."
        },
        {
            icon: "Server",
            eyebrow: "SYSTEMS",
            title: "Backend Developer",
            description: "Building scalable and secure server-side applications, designing REST APIs, and managing databases efficiently."
        },
        {
            icon: "Smartphone",
            eyebrow: "INTERFACES",
            title: "Responsive",
            description: "Creating responsive user interfaces with a basic understanding of frontend to ensure smooth backend integration."
        },
        {
            icon: "ExternalLink",
            eyebrow: "OPTIMIZATION",
            title: "Performance",
            description: "Optimizing backend logic, API responses, and database queries to improve application performance and reliability."
        }
    ]
};
