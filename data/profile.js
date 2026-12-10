/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — the only file you need to edit.
 * ─────────────────────────────────────────────────────────────
 *  - Add/remove a project, job, skill or social link by editing
 *    the arrays below. The page re-renders from this data.
 *  - Reorder or hide whole sections in `sections` at the bottom.
 *  - Icons use Font Awesome 6 class names: https://fontawesome.com/icons
 *  - Set any optional field to `null` (or delete it) to hide it.
 */

export default {
  meta: {
    title: "Ashok Kumar | SDE and backend developer",
    description:
      "Ashok Kumar is a backend-focused software engineer building scalable systems, efficient APIs and AI-powered applications.",
    url: "https://ashok-kumar.me",
  },

  person: {
    name: "Ashok Kumar",
    logo: "ASHOK", // text shown in the header
    role: "SDE | Backend developer",
    photo: "assets/profile.png",
    resume: "assets/Ashok_Kumar_Resume.pdf",
    email: "ashokkumar.vg2@gmail.com",
    location: "Guntur, Andhra Pradesh, India",
    availability: "Available for opportunities", // null to hide the badge
  },

  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ashok-kumar-767298260/", icon: "fa-brands fa-linkedin-in" },
    { label: "GitHub", url: "https://github.com/ashokkumar272", icon: "fa-brands fa-github" },
    { label: "X", url: "https://x.com/Ashok_Kumar_272", icon: "fa-brands fa-x-twitter" },
    { label: "Instagram", url: "https://www.instagram.com/ashok_kumar.272/", icon: "fa-brands fa-instagram" },
  ],

  hero: {
    greeting: "Hi, I'm",
    tagline:
      "I build scalable backend systems and intelligent applications with a strong focus on performance, clean architecture, and reliability.",
    // `href: "resume"` is a shortcut for person.resume
    actions: [
      { label: "Resume", href: "resume", icon: "fa-solid fa-file-arrow-down", variant: "primary", external: true },
      { label: "See projects", href: "#portfolio", variant: "outline" },
    ],
  },

  about: {
    paragraphs: [
      "Computer Science undergraduate at SRM University-AP with a 9.04/10 CGPA, focused on backend engineering, system design, and AI. I build scalable systems and efficient APIs, and enjoy solving performance-critical problems with clean, well-structured code.",
    ],
  },

  skills: [
    { group: "Languages", icon: "fa-solid fa-code", items: ["Java", "Python", "C++", "JavaScript", "TypeScript", "HTML/CSS", "SQL"] },
    { group: "Frameworks", icon: "fa-solid fa-layer-group", items: ["React.js", "Node.js", "Express.js", "Flask", "Qt", "Tailwind CSS"] },
    {
      group: "Developer tools",
      icon: "fa-solid fa-screwdriver-wrench",
      items: ["Linux", "Docker", "Git", "GitHub Actions", "Postman", "REST APIs", "Socket.IO", "VS Code", "Copilot"],
    },
    { group: "Libraries", icon: "fa-solid fa-book", items: ["Pandas", "NumPy", "Matplotlib", "Scikit-Learn"] },
    { group: "Databases", icon: "fa-solid fa-database", items: ["PostgreSQL", "MongoDB", "MySQL"] },
    { group: "Cloud platforms", icon: "fa-solid fa-cloud", items: ["Microsoft Azure", "Azure OpenAI", "Oracle Cloud Infrastructure (OCI)", "AWS"] },
    { group: "Core CS concepts", icon: "fa-solid fa-diagram-project", items: ["Data Structures & Algorithms", "OOP", "DBMS/RDBMS", "Multithreading", "System Design", "Software Engineering"] },
    {
      group: "Certifications",
      icon: "fa-solid fa-certificate",
      items: ["Oracle Certified Professional: Java SE 17 Developer", "Oracle Cloud Infrastructure Architect Associate", "AWS Educate: Machine Learning Foundations", "AWS Educate: Cloud 101"],
    },
  ],

  experience: [
    {
      role: "Software Development Engineer (SDE) Intern",
      org: "Autodesk",
      period: "July 2026–December 2026",
      description:
        "Engineered Autodesk Fusion licensing diagnostics in C++, owning core functionality through end-to-end delivery. Built rule-based diagnostics that analyzed application caches, logs, and account data with 90%+ detection accuracy, enabling automated recovery. Integrated Qt interfaces with diagnostic workflows and one-click support reporting to eliminate manual log collection and streamline issue investigation.",
    },
    {
      role: "Software engineering intern",
      org: "Edubot Technologies",
      period: "May 2025–July 2025",
      description:
        "Built and owned FinLogix, a full-stack personal finance platform using React, TypeScript, Flask, and PostgreSQL. Implemented transaction tracking, analytics, JWT authentication, and AI-powered financial insights. Designed REST APIs and optimized PostgreSQL queries to maintain sub-200 ms response times under concurrent load.",
    },
    {
      role: "Member",
      org: "NextTech Lab",
      period: "September 2023–September 2025",
      description:
        "Actively involved in peer-driven learning and technical problem solving. Worked on multiple full-stack and backend-focused projects. Participated in technical discussions, code reviews, and collaborative development.",
    },
  ],

  education: [
    {
      role: "B.Tech Computer Science",
      org: "SRM University",
      period: "August 2023–May 2027",
      current: true,
      description:
        "Pursuing a B.Tech in Computer Science with a 9.04/10 CGPA. Building a strong foundation in data structures and algorithms, object-oriented programming, DBMS, system design, and software engineering, with hands-on work in backend, full-stack, and AI applications.",
    },
  ],

  /**
   * Projects render in this order. `category` drives the filter chips
   * (a project can have several). `demo` / `source` are optional.
   */
  projects: [
    {
      title: "Multithreaded chat server",
      image: "assets/chatServer.png",
      category: ["Backend"],
      description:
        "Engineered a Java chat server that handles 120+ simultaneous clients with thread pools and non-blocking TCP/IP sockets. Thread-safe messaging reduced delivery latency by 35%, while a modular command-dispatch protocol cut new-feature integration time by 40%.",
      tags: ["Java", "Socket programming", "Multithreading", "Thread pools", "TCP/IP", "OOP"],
      demo: null,
      source: "https://github.com/ashokkumar272/Multithreaded-Chat-Server",
    },
    {
      title: "Calmify – Mental health support platform",
      image: "assets/calmify.png",
      category: ["AI", "Full stack"],
      description:
        "Built a full-stack mental wellness platform with an AI triage chatbot integrating PHQ-9 assessments and directing users to appropriate care 3x faster than manual intake. AES-256 encrypted chat, JWT-based role access, and a multilingual resource library reduced crisis-resource access time by 40%.",
      tags: ["React.js", "Node.js", "MongoDB", "Azure OpenAI", "Socket.IO", "AES-256", "JWT/RBAC"],
      demo: "https://calmify-frontend-363o.onrender.com/",
      source: "https://github.com/ashokkumar272/Calmify",
    },
    {
      title: "StudyGenie – AI learning assistant",
      image: "assets/studygenie.png",
      category: ["AI", "Full stack"],
      description:
        "An AI-driven study assistant that provides instant doubt resolution and contextual responses using NLP and real-time communication.",
      tags: ["React.js", "Node.js", "MongoDB", "Google Gemini API", "Socket.IO", "Tailwind CSS"],
      demo: "https://studygenie-7fc7.onrender.com/",
      source: "https://github.com/ashokkumar272/StudyGenie.git",
    },
    {
      title: "TrainBuddy – Social travel platform",
      image: "assets/trainbuddy.png",
      category: ["Full stack"],
      description: "A real-time platform connecting train travelers using WebSockets and interest-based matching.",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO", "REST APIs"],
      demo: "https://trainbuddy.onrender.com/",
      source: "https://github.com/ashokkumar272/TrainBuddy.git",
    },
    {
      title: "RunDown – AI task manager",
      image: "assets/rundown.png",
      category: ["AI", "Backend"],
      description: "Built an AI productivity assistant with Gemini and natural-language task extraction from Gmail and Google Calendar. OAuth 2.0 integrations automated scheduling, reached 90%+ deadline interpretation accuracy, and improved measured user productivity by 30%; adopted by 20+ beta testers within two weeks.",
      tags: ["Python", "Flask", "Gemini API", "Google Calendar/Gmail APIs", "Natural language processing", "OAuth 2.0"],
      demo: "https://rundown-sx8n.onrender.com/",
      source: "https://github.com/ashokkumar272/RunDown.git",
    },
    {
      title: "FinLogix – Personal finance manager",
      image: "assets/finlogix.png",
      category: ["Full stack"],
      description: "Full-stack personal finance platform with transaction tracking, dashboard analytics, JWT authentication, and AI-powered financial insights. Optimized PostgreSQL query patterns to maintain sub-200 ms response times under concurrent load.",
      tags: ["React", "TypeScript", "Flask", "PostgreSQL", "JWT", "REST APIs"],
      demo: "https://fin-logix.vercel.app",
      source: "https://github.com/ashokkumar272/Finlogix",
    },
    {
      title: "Forever – Full-stack ecommerce platform",
      image: "assets/forever.png",
      category: ["Full stack"],
      description: "Scalable ecommerce platform with secure authentication, product management, and payment integration.",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "Stripe API"],
      demo: "https://forever-dl1q.onrender.com/",
      source: "https://github.com/ashokkumar272/Forever.git",
    },
  ],

  contact: {
    scheduling: {
      title: "Schedule a meeting",
      text: "Want to chat? Book a time that works for you.",
      label: "Book a call",
      url: "https://cal.com/ashok-kumar",
    },
  },

  /**
   * Page layout. Order here = order on the page and in the nav.
   * `type` picks the renderer in js/sections/index.js.
   * Remove an entry (or set `hidden: true`) to hide a section.
   */
  sections: [
    { id: "home", type: "hero", nav: "Home" },
    {
      id: "about",
      type: "about",
      nav: "About",
      heading: { eyebrow: "Who I am", title: "About", highlight: "me" },
    },
    {
      id: "experience",
      type: "experience",
      nav: "Experience",
      heading: { eyebrow: "Journey", title: "Experience and", highlight: "education" },
    },
    {
      id: "portfolio",
      type: "projects",
      nav: "Projects",
      heading: {
        eyebrow: "Selected work",
        title: "My",
        highlight: "projects",
        intro:
          "Recent projects that showcase my skills in backend engineering, full-stack development, AI integration, and modern web technologies.",
      },
    },
    {
      id: "contact",
      type: "contact",
      nav: "Contact",
      heading: {
        eyebrow: "Say hello",
        title: "Get in",
        highlight: "touch",
        intro: "Let's discuss opportunities and collaborations.",
      },
    },
  ],
};
