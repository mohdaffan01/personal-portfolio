
export interface SkillCategory {
  category: string;
  itmes: string[];
}

export const skills:SkillCategory[] = [
    {
        category: "Frontend & Framework",
        itmes: ["React", "Css", "Tailwind CSS", "BootStrap"]
    },
    {
        category: "Backend",
        itmes: ["Node.js", "Express", "MongoDb", "MySql" , "Redis"]
    },
    {
        category: "Tools",
        itmes: ["Git", "Docker", "Postman" ,"Github", "linux"]
    },
    {
        category: "Languages",
        itmes: ["JavaScript", "Java", "C", "Python"]
    },
    {
        category: "Backend Concepts",
        itmes: [
            "RESTful APIs",
            "CRUD Operations",
            "Authentication Basics",
            "Json Web Token"
        ]
    },
    {
        category: "Databases",
        itmes: [
            "MongoDB",
            "MySQL",
            "Database Design",
            "Schema Modeling",
        ]
    }


]