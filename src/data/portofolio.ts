export const profile = {
  name: "Akbar Afandi",
  title: "Software Engineer | HomeLab Enthusiast | Photographer | Bilingual",
  domain: "akbarafandi.my.id",
  email: "hello@akbarafandi.my.id",
  github: "https://github.com/akbardafandi",
  linkedin: "https://www.linkedin.com/in/akbar-afandi/",
  location: "Lumajang, Indonesia",
  image: "/profile-pic.webp",
  bio: [
    "I am a software engineer with a foundation in PHP and Laravel backend development, currently expanding into the JavaScript ecosystem with Astro (the framework powering this site). I prioritize building pragmatic applications that resolve concrete problems and streamline user workflows.",
    "Currently transitioning into university studies, I am developing a modern Bell Management web application designed to resolve existing accessibility constraints.",
    "Previously, during my vocational education, I interned at MASCITRA.COM in Jember, where I maintained legacy code for an enterprise retail application and contributed to a government management system. Additionally, I co-developed a digital yearbook platform for my institution to eliminate paper usage and reduce costs, a system I continue to maintain and scale today.",
    "Off-hours are allocated to reading, sleeping, and doomscrolling.",
  ],
  skills: ["PHP", "Laravel", "MySQL", "Git", "Docker", "Linux", "React.js"],
};

export const education = [
  {
    institution: "SMK Negeri 1 Lumajang",
    degree: "Software Engineering",
    years: "2023 - 2026",
    highlights: [
      "Completed vocational software engineering coursework.",
      "Former Chairman of the Theater Club, 2024-2025.",
    ],
  },
];

export const experience = [
  {
    role: "Backend Intern",
    company: "PT. Mascitra Teknologi Informasi (MASCITRA.COM)",
    period: "July 2025 - December 2025",
    highlights: [
      "Contributed to backend development for government and retail clients using PHP, Laravel, and CodeIgniter. Built a legislative tracking system from scratch, refactored POS workflow logic for a retail chain, and patched critical bugs in a village administration portal. Also served as an internal speaker on photography.",
    ],
  },
];

export const projects = [
  {
    name: "BellSync (WIP)",
    description: "A simple web application to manage and monitor school bells.",
    image: "/BellSync.webp",
    tags: ["Laravel", "PHP", "JS"],
    github: null,
    demo: "https://bellsync.rexcloud.my.id/",
    learned: "Solo-built a real-time school bell system - admins schedule classes on the web app, and a connected device plays jingles through the physical announcement system on cue. Powered by Laravel, WebSockets, and Laravel Echo.",
  },
  {
    name: "E-Yearbook",
    description: "A digital yearbook archiving platform designed to reduce school printing costs and preserve student records.",
    image: "/Yearbook.webp",
    tags: ["Laravel", "MySQL", "Tailwind", "PHP"],
    github: "https://github.com/E-Yearbook/bts-smkn1lmj",
    demo: "https://https://yearbook-smkn1lmj.com/",
    learned: "Contributed over two years in growing roles - Backend Supervisor in year one, overseeing backend development and code quality, then moved into a DevOps role in year two handling server setup, deployment pipeline, and CI/CD configuration.",
  },
  {
    name: "LibTrack",
    description: "A digital library tracking system for managing book collections and borrowing records.",
    image: "/LibTrack.webp",
    tags: ["Laravel", "MySQL", "PHP"],
    github: "https://github.com/AkbarDAfandi/libtrackphp",
    demo: "https://libtrack.rexcloud.my.id",
    learned: "Built a library management system with real-time stock tracking - books with no available copies are automatically marked unavailable, and high-demand titles surface on the front page as trending. Built with PHP native and MySQL.",
  },
];
