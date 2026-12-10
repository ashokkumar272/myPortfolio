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
    resume: "assets/Resume.pdf",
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
      "Computer Science undergraduate focused on backend engineering, system design, and AI. I build scalable systems, design efficient APIs, and enjoy solving performance-critical problems through clean, well-structured code.",
    ],
  },

  skills: [
    { group: "Languages", icon: "fa-solid fa-code", items: ["Java", "JavaScript", "C++", "Python", "HTML/CSS"] },
    { group: "Frameworks", icon: "fa-solid fa-layer-group", items: ["React.js", "Node.js", "Express.js", "Flask", "Tailwind CSS"] },
    {
      group: "Developer tools",
      icon: "fa-solid fa-screwdriver-wrench",
      items: ["Linux", "Docker", "Git", "Postman", "Socket.IO", "RESTful APIs", "VS Code", "Copilot", "Azure"],
    },
    { group: "Libraries", icon: "fa-solid fa-book", items: ["Pandas", "NumPy", "Matplotlib", "Scikit-Learn"] },
    { group: "Databases", icon: "fa-solid fa-database", items: ["MongoDB", "MySQL"] },
  ],

  experience: [
    {
      role: "Software engineering intern",
      org: "Edubot Technologies",
      period: "May 2025–July 2025",
      description:
        "Built and deployed full-stack features using React, Flask, and REST APIs. Worked on backend logic, database design, and API integration. Collaborated with cross-functional teams to deliver production-ready features.",
    },
    {
      role: "Member",
      org: "NextTech Lab",
      period: "September 2023–Present",
      current: true,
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
        "Pursuing a strong foundation in core computer science, including data structures and algorithms, object-oriented programming, database management systems, operating systems, and cloud fundamentals. Applied these concepts through hands-on projects in full-stack development, backend engineering, and AI-driven applications.",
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
        "High-performance Java-based chat server supporting concurrent clients using multithreading and socket programming. Designed for scalability, low latency, and efficient message handling.",
      tags: ["Java", "Socket programming", "Multithreading", "TCP/IP"],
      demo: null,
      source: "https://github.com/ashokkumar272/Multithreaded-Chat-Server",
    },
    {
      title: "Calmify – Mental health support platform",
      image: "assets/calmify.png",
      category: ["AI", "Full stack"],
      description:
        "AI-powered mental health platform with real-time communication and crisis detection. Integrated Azure OpenAI for intelligent responses and real-time Socket.IO communication.",
      tags: ["React", "Node.js", "MongoDB", "Azure OpenAI", "Socket.IO", "Tailwind CSS", "JWT"],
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
      description: "AI-powered task manager with natural language input, scheduling automation, and calendar integration.",
      tags: ["Flask", "Google APIs", "NLP", "Python"],
      demo: "https://rundown-sx8n.onrender.com/",
      source: "https://github.com/ashokkumar272/RunDown.git",
    },
    {
      title: "FinLogix – Personal finance manager",
      image: "assets/finlogix.png",
      category: ["Full stack"],
      description: "A full-stack financial tracking application with expense analysis and budgeting features.",
      tags: ["React", "Flask", "MongoDB"],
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
