export interface Skill {
  name: string
  level: number
}

export interface Project {
  language: string
  title: string
  mark: string
}

export interface TimelineEntry {
    date: string
    title: string
    text: string
    badge?: string
}

export const PROFILE = {
  initials: "KB",
  firstName: "Kiervin Geda",
  lastName: "Binayug.",
  role: "Aspiring Software Engineer",
  intro: "An IT student turning curiosity into clean, purposeful code — one project at a time.",
  location: "Cavite, Philippines",
  email: "binayugkiel7@gmail.com",
  phone: "0991-926-3048",
  phoneHref: "+639919263048",
    objective:
    "To grow as a developer through hands-on experience, continuous learning, and collaboration — building software that is useful and meaningful.",
  socials: [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/kier-binayug-625127417/", icon: "linkedin" as const },
    { name: "GitHub", href: "https://github.com/kiyerpogi", icon: "github" as const },
    { name: "Email", href: "mailto:binayugkiel7@gmail.com", icon: "email" as const }
  ]
}

export const SKILLS: Skill[] = [
  { name: "C++", level: 82 },
  { name: "C#", level: 74 },
  { name: "Python", level: 68 },
  { name: "JavaScript", level: 70 },
  { name: "HTML5", level: 92 },
  { name: "CSS3", level: 88 },
  { name: "Java", level: 80 }
]

export const TOOLS = [
    "VS Code", 
    "React", 
    "Git", 
    "GitHub", 
    "Figma", 
    "Chrome DevTools"
]

export const SOFT_SKILLS = [
    "Problem Solving",
    "Logical Thinking",
    "Team Collaboration",
    "Time Management",
    "Eager to Learn"
]

export const HOBBIES = [
  "Gaming",
  "Listening to Music",
  "Playing Basketball",
  "Exploring New Technologies",
]

export const EDUCATION: TimelineEntry[] = [
    {
        date: "2025-Present",
        title: "Cavite State University - Silang Campus, Cavite",
        text: "Bachelor of Science in Information Technology",
        badge: "1st Year · Dean's Lister"
    },
    {
        date: "2023-2025",
        title: "Senior High School",
        text: "Cavite State University - Silang Campus, Cavite",
        badge: "With Highest Honors"
    },
    {
        date: "2025-Present",
        title: "Web Development Bootcamp",
        text: "Online Coursework",
        badge: "Web Development NCIII - Holder"
    }
]

export const EXPERIENCE: TimelineEntry[] = [
    {
        date: "2 years",
        title: "Qtek Dynamic Training Inc.",
        text: "Technical Support"
    }
]

export const PROJECTS: Project[] = [
    { language: "C++", title: "Basic Calculator", mark: "++" },
    { language: "Java", title: "Quiz Me, Baby", mark: "J" },
    { language: "C#", title: "Guess the Nummber, Baby", mark: "#" }
]
