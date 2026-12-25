export type Mode = "build" | "teach";

export const PROFILE = {
  name: "S. Tatheer Hussain",
  first: "Tatheer",
  last: "Hussain",
  title: "Educationist of the Year 2026 · Software Engineer · Technology Educator",
  roleLine: "Founder & CEO – Tech4Edges® · Managing Director – Emerging Edge School of Technology (EEST)",
  location: "Peshawar, Pakistan",
  email: "tatheerabidi00@gmail.com",
  phone: "+923275792600",
  photo: "/tatheer.webp",
  photoSchema: "/tatheer.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/tatheer-hussain",
    github: "https://github.com/00tatheer00",
    youtube: "https://www.youtube.com/@statheerhussain",
    facebook: "https://www.facebook.com/tatheer_hussainsth",
    linktree: "https://linktr.ee/tatheer_hussain",
    projects: "https://tatheer-projects.vercel.app/",
    whatsapp: "https://wa.me/923275792600",
  },
};

export const PRIMARY_AWARD = {
  title: "Educationist of the Year 2026",
  event: "Connected Pakistan Awards – CPCX 2026",
  organization: "Connected Pakistan",
  year: "2026",
  recipient: "S. Tatheer Hussain",
  slug: "/awards/educationist-of-the-year-2026",
  /** Real award photographs placed in /public/awards/. */
  image: "/awards/educationist-of-the-year-2026.jpg",
  imageAlt: "S. Tatheer Hussain holding the Educationist of the Year 2026 trophy at Connected Pakistan Awards (CPCX 2026)",
  stageImage: "/awards/educationist-of-the-year-2026-stage.jpg",
  stageImageAlt: "S. Tatheer Hussain receiving the Educationist of the Year 2026 award on stage at CPCX Awards 2026",
  /** Official Connected Pakistan / CPCX 2026 verification URL. */
  verificationUrl: "https://people.connectedpakistan.pk/awards/connected-pakistan-award-2026/educationist-of-the-year",
  summary:
    "Honoured with the Educationist of the Year 2026 award at the Connected Pakistan Awards (CPCX 2026).",
};

export const ROTATE: Record<Mode, string[]> = {
  build: ["architect scalable systems", "ship secure, fast products", "lead technology teams"],
  teach: ["mentored 2,000+ developers", "lecture CS at University of Peshawar", "design curricula that get people hired"],
};

export type XP = {
  t: "build" | "teach" | "edu";
  role: string;
  org: string;
  when: string;
  live?: boolean;
  d: string;
  tags: string[];
};

export const EXPERIENCE: XP[] = [
  { t: "build", role: "Founder & CEO", org: "Tech4Edges®", when: "Jun 2025 — Present", live: true,
    d: "Leading Tech4Edges® as Founder & CEO and Senior Software Developer, architecting scalable web applications, system designs, and digital products with modern engineering practice.",
    tags: ["Leadership", "System Design", "Next.js", "Node.js"] },
  { t: "teach", role: "Managing Director", org: "Emerging Edge School of Technology (EEST)", when: "Present", live: true,
    d: "Directing Emerging Edge School of Technology (EEST) to deliver practical, industry-aligned software engineering and technology education.",
    tags: ["EdTech", "Curriculum", "Leadership", "Mentorship"] },
  { t: "teach", role: "Visiting Lecturer, Dept. of CS", org: "University of Peshawar · IHS", when: "Sep 2025 — Present", live: true,
    d: "Teaching undergraduate OOP, Software Engineering and Programming Fundamentals to CS, AI and medical students, with hands-on work that builds real problem-solving skill.",
    tags: ["OOP", "Software Engineering", "Curriculum"] },
  { t: "build", role: "Tech Manager", org: "Peaks & Plans Tours and Travels", when: "May 2025 — Present", live: true,
    d: "Directing technology operations and digital transformation: website development, branding strategy and the digital platforms behind business growth.",
    tags: ["Leadership", "Digital Transformation", "Brand"] },
  { t: "teach", role: "Full Stack PHP Trainer", org: "Arfa Karim Technology Incubator", when: "Jul 2025 — Present", live: true,
    d: "Hands-on training in PHP, MySQL and Laravel, guiding learners to build secure, database-driven, scalable applications.",
    tags: ["PHP", "Laravel", "MySQL"] },
  { t: "teach", role: "Advanced Web Application Trainer", org: "NAVTTC", when: "Aug 2025 — Dec 2025",
    d: "Delivered government-funded Full Stack programmes across React, Next.js, Node, Express, MongoDB, PHP, Laravel and Firebase.",
    tags: ["React", "Next.js", "MongoDB", "Laravel"] },
  { t: "teach", role: "Senior WMA Trainer", org: "EncoderBytes", when: "Aug 2025 — Dec 2025",
    d: "Led Web & Mobile Application Development programmes, mentoring developers on architecture, project delivery and modern workflows.",
    tags: ["Architecture", "Mobile", "Mentorship"] },
  { t: "build", role: "Graphics & Web Specialist", org: "Daastan Club and Travels", when: "Sep 2024 — Jun 2025",
    d: "Built and maintained responsive websites that grew engagement and digital presence, plus brand-aligned visual content.",
    tags: ["Responsive Web", "UI", "Brand"] },
  { t: "teach", role: "Full Stack Development Trainer", org: "Saylani Mass IT Training, Peshawar", when: "Jan 2024 — Present", live: true,
    d: "Trained and mentored 2,000+ students in MERN stack development through project-based learning.",
    tags: ["MERN", "2,000+ students", "Project-based"] },
  { t: "edu", role: "BS Computer Science", org: "University of Peshawar", when: "2020 — 2024",
    d: "Foundations in Software Engineering, Data Structures, Algorithms, Database Systems and Object-Oriented Programming.",
    tags: ["DSA", "Databases", "SE"] },
];

export const STACK: [string, string, string[]][] = [
  ["L01", "Client", ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Responsive Design"]],
  ["L02", "Server", ["Node.js", "Express.js", "PHP", "Laravel", "REST APIs", "Auth & AuthZ", "MVC", "Microservices"]],
  ["L03", "Data", ["MongoDB", "PostgreSQL", "MySQL", "SQLite", "Firebase", "Supabase"]],
  ["L04", "Cloud", ["AWS", "Vercel", "Render", "Netlify", "Heroku", "Firebase Hosting"]],
  ["L05", "Ops", ["Git", "GitHub", "Docker", "CI/CD", "Postman", "Testing"]],
];

export const WINS = [
  { k: "Connected Pakistan Awards · CPCX 2026", h: "Educationist of the Year 2026", s: "Honoured at the Connected Pakistan Awards (CPCX 2026).", award: true },
  { k: "SMIT International · 2025", h: "Best Teacher Appreciation Award", s: "Recognised for teaching excellence across the Saylani network.", award: true },
  { k: "Impact", h: "2,000+ Developers Mentored", s: "Full-stack web development, from zero to employable." },
  { k: "Speaker", h: "Conferences, Seminars & Workshops", s: "University of Peshawar · Islamia College · UET · Agriculture University Peshawar" },
  { k: "UET Peshawar", h: "University Panelist", s: "Invited to judge and evaluate student work." },
  { k: "Competition", h: "Runner-Up, Speed Programming", s: "Fast, correct and calm under pressure.", award: true },
  { k: "SMIT Peshawar", h: "Hackathon Prize Winner", s: "Coding Night.", award: true },
  { k: "Academic", h: "FSc Scholarship Recipient", s: "Merit-based scholarship.", award: true },
];

export const CERTS: [string, string, string][] = [
  ["2025", "Cloud Services & Deployment", "Firebase / Supabase"],
  ["2025", "PHP & Laravel Development", "NAVTTC"],
  ["2025", "Full-Stack Web Development", "freeCodeCamp"],
  ["2024", "Front-End Developer Professional", "Meta"],
  ["2024", "Certified MERN Stack Developer", "Saylani Mass IT Training"],
  ["2023", "MERN Stack Development", "EncoderBytes"],
  ["2023", "Version Control with Git & GitHub", "LinkedIn Learning"],
];

export const RESEARCH = [
  "AI & Machine Learning",
  "Software Engineering",
  "Distributed & Cloud Computing",
  "Web Application Security",
  "Intelligent EdTech",
  "Human–Computer Interaction",
  "Software Architecture",
];

export const SERVICES = [
  { n: "01", t: "Software Engineering", d: "Full-stack web applications with React, Next.js, Node and Laravel. Secure, fast and built to scale.", tags: ["Next.js", "Node.js", "Laravel", "REST"] },
  { n: "02", t: "System Design", d: "Architecture that survives real traffic: microservices, auth, data modelling, CI/CD and cloud deployment.", tags: ["Microservices", "AWS", "Docker", "CI/CD"] },
  { n: "03", t: "Teaching & Curriculum", d: "Industry-aligned courses and bootcamps. 2,000+ developers trained, from first line of code to first job.", tags: ["MERN", "OOP", "Bootcamps", "University"] },
  { n: "04", t: "Tech Leadership", d: "Leading teams and digital transformation: strategy, branding, platforms and the people who build them.", tags: ["Teams", "Strategy", "Mentorship"] },
];
