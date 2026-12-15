
export interface SkillCategory {
  category: string;
  itmes: string[];
}

export const skills:SkillCategory[] = [
    {
        category: "Frontend & Framework",
        itmes: ["React", "Css", "Tailwind CSS", "html"]
    },
    {
        category: "Backend",
        itmes: ["Node.js", "Express", "MongoDb", "Kafka", "Redis", "MySql" ]
    },
    {
        category: "Tools",
        itmes: ["Git", "Github", "Docker", "linux", "Postman"]
    },
    {
        category: "Languages",
        itmes: ["JavaScript", "TypeScript", "Java", "C", "Python"]
    },
    {
        category: "Backend Concepts",
        itmes: [
            "AI-Powered Workflows",
            "RESTful API Architecture",
            "JWT & OAuth Security",
            "System Design (HLD & LLD)",
            "Caching & Rate Limiting"
        ]
    },
    {
        category: "Databases",
        itmes: [
            "MongoDB",
            "MySQL",
            "Redis",
            "Database Design",
            "Schema Modeling",
        ]
    }


]