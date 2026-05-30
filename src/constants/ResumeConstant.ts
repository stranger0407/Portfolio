export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  score?: string;
}

export const profile = {
  name: "Raja Jha",
  title: "Java Software Engineer",
  location: "India",
  email: "rgjha2001@gmail.com",
  phone: "+91 9106813893",
  linkedin: "https://linkedin.com/in/raja",
  github: "https://github.com/stranger0407",
  leetcode: "https://leetcode.com/u/rgjha2001",
};

export const heroRoles = [
  "Java Software Engineer",
  "Spring Boot & REST API Specialist",
  "AWS & Azure Certified Developer",
  "Full-Stack Product Builder",
];

export const heroHighlights = [
  { label: "Azure Developer Associate", value: "AZ-204" },
  { label: "Enterprise Backend", value: "Java EE + EJB" },
  { label: "Cloud Delivery", value: "AWS + Azure" },
  { label: "LeetCode", value: "1600+ Rating" },
];

export const summaryTags = [
  "Java 17",
  "Spring Boot",
  "JPA/Hibernate",
  "REST APIs",
  "AWS",
  "Azure",
];

export const aboutParagraphs = [
  "Java Software Engineer with professional experience at Cognizant building enterprise backend systems using Java EE, EJB, and AWS.",
  "Certified Azure Developer Associate with hands-on knowledge of Spring Boot, JPA/Hibernate, and REST API development.",
  "Comfortable across the full backend stack and capable of contributing to frontend work in Angular and React when needed.",
];

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Cognizant Technology Solutions India",
    period: "2025 - Present",
    highlights: [
      "Delivering backend module development on an enterprise Java EE and EJB system on AWS with Oracle DB as the primary data store.",
      "Owning business logic implementation, exception handling, and SQL-level data operations to ensure accuracy across data flows.",
      "Completed structured training across OOP, Collections, JDBC, JPA/Hibernate, REST API design, Angular, and Maven to contribute quickly.",
      "Maintained consistent sprint delivery using JIRA and independently verified backend APIs in Postman before QA handoff.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Engineering in Computer Engineering",
    school: "L.D. College of Engineering, Ahmedabad",
    period: "2021 - 2025",
    score: "CGPA: 8.6/10.0",
  },
  {
    degree: "Higher Secondary (CBSE, 91%)",
    school: "Lions English School, Silvassa",
    period: "2019 - 2020",
  },
  {
    degree: "Senior Secondary (CBSE, 93.2%)",
    school: "ShivPrakash Memorial School, Silvassa",
    period: "2017 - 2018",
  },
];

export const certifications = [
  "Microsoft Azure Developer Associate (AZ-204)",
  "AWS Certified AI Practitioner",
  "Google Cloud Foundations",
  "Frontend Masters – TypeScript",
  "Web Development v3",
];

export const achievements = [
  "1600+ LeetCode rating with consistent algorithm practice.",
  "3500+ Coding Ninjas Code360 rating.",
  "Represented GTU at SSIP Hackathon (state-level).",
];

export const toolingHighlights = [
  "JUnit & Mockito testing",
  "Postman API verification",
  "JIRA Agile delivery",
  "Git & GitHub workflows",
  "CI/CD fundamentals",
  "AI tools: GitHub Copilot, Claude, ChatGPT, Cursor",
];
