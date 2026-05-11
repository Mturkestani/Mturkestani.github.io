export const profile = {
  name: "Mohammed Turkestani",
  title: "Cloud Engineer & CS Student",
  tagline:
    "Building production-grade cloud systems — from multi-tenant SaaS to AI-powered mobile apps.",
  blurb:
    "Final-year Computer Science student at Imam Abdulrahman Bin Faisal University, targeting cloud engineering roles. AWS Cloud Practitioner certified with hands-on project experience — currently architecting a multi-tenant SaaS HR platform and shipping an AI-powered nutrition app to iOS & Android.",
  location: "Eastern Province, Saudi Arabia",
  email: "m.turkestani.code@gmail.com",
  phone: "0507949367",
  github: "https://github.com/Mturkestani",
  githubHandle: "Mturkestani",
  linkedin: "https://www.linkedin.com/in/mohammed-turkestan",
  linkedinHandle: "mohammed-turkestan",
};

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "Imam Abdulrahman Bin Faisal University",
  location: "Khobar, Saudi Arabia",
  period: "2022 – Present",
};

export const skills = [
  {
    category: "Languages",
    items: ["Python", "Java", "JavaScript", "C++"],
  },
  {
    category: "Mobile & Frontend",
    items: ["Flutter", "Next.js", "TypeScript"],
  },
  {
    category: "Backend & Databases",
    items: ["Laravel", "Supabase", "MySQL"],
  },
  {
    category: "Cloud (AWS)",
    items: ["EC2", "S3", "IAM", "VPC", "RDS", "Aurora"],
  },
];

export const projects = [
  {
    name: "ERB",
    subtitle: "HR Management System for Charities",
    role: "Personal Project · Solo",
    period: "01/2026 – Present",
    description:
      "A multi-tenant SaaS platform where each organization gets an isolated subdomain and dedicated PostgreSQL database. Role-based access control across 8 distinct roles, complete HR module including leave-request workflows with approval cycles and real-time QR code attendance tracking.",
    stack: [
      "Laravel",
      "PostgreSQL",
      "Spatie Permission",
      "Multi-tenant",
      "AWS KSA",
    ],
    status: "Private",
    accent: "violet",
    highlights: [
      "Isolated subdomain + dedicated DB per tenant",
      "8 RBAC roles via Spatie Laravel Permission",
      "Real-time QR code attendance tracking",
      "Targeting deployment on AWS KSA region",
    ],
  },
  {
    name: "SmartBite",
    subtitle: "AI Nutrition & Meal Planning App",
    role: "Graduation Project · 5-person team",
    period: "10/2025 – Present",
    description:
      "Cross-platform iOS & Android app delivering 6+ core features for the Saudi market. AI-powered personalized meal planning via Google Gemini 2.5 Flash, plus barcode food logging — all with full Arabic RTL support and bilingual content.",
    stack: [
      "Flutter",
      "Supabase",
      "Gemini 2.5 Flash",
      "Edge Functions",
      "iOS & Android",
    ],
    status: "TestFlight",
    accent: "cyan",
    link: "https://testflight.apple.com/join/ha9VgR7V",
    highlights: [
      "AI meal-plan generation with Gemini 2.5 Flash",
      "Barcode food logging",
      "Full Arabic RTL & bilingual content",
      "Cross-platform (iOS & Android)",
    ],
  },
];

export const certificates = [
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services Fundamentals (Udemy)",
    accent: "amber",
  },
  {
    name: "ICCA Certification",
    issuer: "INE — International Network of Engineers",
    accent: "violet",
  },
];

export const leadership = [
  {
    title: "Scout Leader",
    org: "University Scouts",
    period: "08/2023 – Present",
    points: [
      "Represented the university at the World Scout Camp in Portugal, engaging 5000+ participants.",
      "Directed a team of 20+ scouts on international collaboration projects.",
      "Organized 10+ community service events with 200+ attendees.",
      "Strengthened cross-cultural communication and project management skills.",
    ],
    accent: "cyan",
  },
  {
    title: "Technical Events Organizer",
    org: "University Tech Clubs · 400+ Volunteer Hours",
    period: "02/2024 – 06/2025",
    points: [
      "Coordinated 15+ technical workshops across Web Development and Cloud Computing.",
      "Managed logistics for 3 hackathons, each attracting 200+ participants.",
      "Mentored 50+ students in coding and career development.",
    ],
    accent: "violet",
  },
];
