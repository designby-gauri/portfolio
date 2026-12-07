/**
 * Portfolio Content Data
 * ----------------------
 * Edit or append items in the arrays below to add new UI/UX projects
 * or Graphic Design posters anytime.
 */

export const PROFILE = {
  name: "Gauri Shinde",
  role: "AI-Powered UI/UX Designer",
  tagline: "GAURI SHINDE · AI-POWERED UI/UX DESIGNER",
  headlinePrefix: "UI/UX",
  headlineAccent: "Designer",
  bio: "AI-Powered UI/UX Designer with hands-on internship experience at VELOOP Rewards and Abhyaz. Currently pursuing a Diploma in AI & ML at Zeal Polytechnic, Pune—combining human-centered design, Figma, Canva, Framer, and AI tools to craft intuitive digital experiences.",
  experience: "UI/UX Intern @ VELOOP Rewards & Abhyaz",
  location: "Pune, Maharashtra, India",
  phone: "+91 7507116746",
  email: "gourishinde1489@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/gauri-shinde-a4165b3bb/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BePbmWckITOWXslKoIMGHaQ%3D%3D",
  github: "https://github.com/designby-gauri",
  resumeUrl:
    "https://drive.google.com/file/d/124_RMElo3my8cFF7Wj8VxMdUA8z9D7Od/view?usp=drive_link",
  snapshot: {
    summary:
      "A curated look at my interface design, website redesigns, case-study thinking, graphic campaigns, and visual direction.",
    metrics: [
      { value: 2, pad: 2, label: "End-to-end UI/UX projects" },
      { value: 1, pad: 2, label: "Website redesign study" },
      { value: 1, pad: 2, label: "UX process case study" },
      { value: 5, pad: 2, label: "Campaign poster systems" },
    ],
  },
};

export const MARQUEE_ITEMS = [
  "UI/UX DESIGN",
  "USER RESEARCH",
  "WIREFRAMING",
  "INTERACTIVE PROTOTYPING",
  "WEBSITE REDESIGN",
  "GRAPHIC DESIGN",
  "VISUAL DIRECTION",
  "DESIGN SYSTEMS",
];

export const UIUX_PROJECTS = [
  {
    id: "laundry-app",
    badge: "FEATURED UI/UX WORK",
    theme: "surface-light",
    title: "End-to-end UI/UX design project",
    description:
      "A focused mobile product project showing how I move from problem understanding and user flows to interface design, visual polish, and final interactive presentation.",
    tags: ["Research", "User Flows", "Wireframes", "Figma Prototype"],
    links: [
      {
        label: "Laundry App Prototype",
        url: "https://www.figma.com/proto/bSkIhXgAmhuanFp8rPF5P3/projects?node-id=1-188&p=f&t=Gl5a6j9L6QfCGVci-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A188",
        variant: "primary",
      },
    ],
  },
  {
    id: "mtab-redesign",
    badge: "WEBSITE REDESIGN",
    theme: "surface-slate",
    title: "Before—after website redesign study",
    description:
      "Restructuring an existing industrial website to elevate clarity, modern visual hierarchy, and effortless navigation.",
    highlights: [
      "01 · Visual hierarchy and layout refinement",
      "02 · Navigation clarity and modern styling",
    ],
    links: [
      {
        label: "Before: MTAB Website",
        url: "https://www.mtabusa.com/",
        variant: "outline",
      },
      {
        label: "After: My Redesign",
        url: "https://www.figma.com/proto/bSkIhXgAmhuanFp8rPF5P3/projects?node-id=443-204&p=f&t=QnMIDnvwR1yUkCWF-1&scaling=scale-down-width&content-scaling=fixed&page-id=12%3A713&starting-point-node-id=443%3A204",
        variant: "primary-light",
      },
    ],
  },
  {
    id: "mobile-case-study",
    badge: "CASE STUDY",
    theme: "surface-white",
    title: "Process-led UX case study",
    description:
      "A deeper look into my design thinking: user research, problem framing, user needs, key design decisions, iterations, and final outcomes.",
    tags: ["UX Research", "Problem Framing", "Iteration"],
    links: [
      {
        label: "Read Mobile App Case Study",
        url: "https://drive.google.com/file/d/12nsk6CbKb0iHGpYTFHNrp6pTqJEFbEp8/view?usp=sharing",
        variant: "dark",
      },
    ],
  },
  {
    id: "skillswap-website",
    badge: "LIVE WEB PROJECT · BUILT WITH AI",
    theme: "surface-slate",
    title: "SkillSwap — Peer-to-Peer Skill Exchange Website",
    description:
      "A full web experience designed and built with AI for discovering, matching, and exchanging skills between learners and mentors with clear onboarding and structured flows.",
    tags: ["Built with AI", "Web UI/UX", "Information Architecture", "Interactive Site"],
    links: [
      {
        label: "Visit SkillSwap Website",
        url: "https://skillswapwebsitebygauri.vercel.app",
        variant: "primary-light",
      },
    ],
  },
];

export const DESIGN_METHOD_STEPS = [
  {
    step: "01",
    title: "Problem",
    summary: "Understand user pain points, business goals, and core friction before opening a canvas.",
  },
  {
    step: "02",
    title: "Flow",
    summary: "Map clear information architecture, task flows, and low-fidelity wireframes.",
  },
  {
    step: "03",
    title: "Interface",
    summary: "Craft accessible, high-contrast UI systems with intentional typography and spacing.",
  },
  {
    step: "04",
    title: "Reflection",
    summary: "Validate decisions through prototyping, critique, and iterative refinement.",
  },
];

export const GRAPHIC_PROJECTS = [
  {
    id: "poster-zoho-books",
    category: "Social Media",
    title: "Social media marketing poster",
    subtitle: "3 Signs Your Accounting Needs Zoho Books Automation",
    description:
      "High-contrast typographic hierarchy designed to stop the scroll and communicate B2B automation value at a glance.",
    accent: "#3c6e71",
    url: "https://drive.google.com/file/d/1IVavo-ZEsFcpbMf7rrF30Gh6Pds0WNxm/view?usp=drive_link",
  },
  {
    id: "poster-abhyaz-invoices",
    category: "Campaign",
    title: "Campaign poster concept",
    subtitle: "Still creating Invoices manually after closing a deal? — Abhyaz",
    description:
      "Problem-led campaign visual pairing bold question framing with clean brand structure.",
    accent: "#284b63",
    url: "https://drive.google.com/file/d/1-noqFZv-XpVzVxHFjjFqlmJQGx_T9-dN/view?usp=sharing",
  },
  {
    id: "poster-zoho-one",
    category: "Brand",
    title: "Brand-led poster design",
    subtitle: "Customer Journey Powered by Zoho One",
    description:
      "Structured visual storytelling mapping a multi-stage customer journey into a cohesive single-frame layout.",
    accent: "#457b9d",
    url: "https://drive.google.com/file/d/1eWaMMfePn1xppbvP1j3RPsMmQVMEguqu/view?usp=drive_link",
  },
  {
    id: "poster-crm-90days",
    category: "Editorial",
    title: "Marketing layout exploration",
    subtitle: "Why Do So Many CRM Projects Fail Within the First 90 Days?",
    description:
      "Editorial layout exploration balancing dense insight copy with rhythmic spacing and focal callouts.",
    accent: "#3c6e71",
    url: "https://drive.google.com/file/d/15q7m2_1nLzZfLWyFcYvvNR8SmhsbWiAn/view?usp=drive_link",
  },
  {
    id: "poster-right4paws",
    category: "Social Media",
    title: "Social post visual system",
    subtitle: "Right4Paws × Abhyaz — Zoho CRM Partnership",
    description:
      "Co-branded social visual system uniting partner identity, clarity, and approachable composition.",
    accent: "#284b63",
    url: "https://drive.google.com/file/d/1l6Ayp59sPS-3VoZUM2v4LnUM2dtQMeJf/view?usp=drive_link",
  },
];

export const CAPABILITIES = [
  {
    index: "01 — STRATEGY",
    title: "Design thinking",
    theme: "dark",
    description:
      "Clarity under complexity—connecting the brief, the audience, and the final expression.",
    skills: [
      "Problem Solving",
      "User-Centered Design",
      "AI Prompt Engineering",
      "AI-Powered Design",
      "Creative Thinking",
      "Communication",
    ],
  },
  {
    index: "02 — EXPERIENCE",
    title: "Product & experience",
    theme: "light",
    description:
      "From early flows to responsive, interaction-ready systems that feel clear and considered.",
    skills: [
      "UI Design",
      "UX Design",
      "Wireframing",
      "Prototyping",
      "Responsive Design",
      "Design Systems",
      "Interaction Design",
    ],
  },
  {
    index: "03 — VISUALS",
    title: "Visual direction",
    theme: "slate",
    description:
      "A graphic sensibility that makes brand-led work feel intentional, expressive, and consistent.",
    skills: [
      "Branding",
      "Typography",
      "Color Theory",
      "Illustration",
      "Apparel Design",
      "Social Media Design",
    ],
  },
];

export const STRENGTHS = [
  "Interface design and user flows",
  "Website redesign and visual hierarchy",
  "Case study storytelling and presentation",
  "Poster design and social media graphics",
];

export const TOOLS = [
  { name: "Figma", role: "UI/UX & Prototyping" },
  { name: "Canva", role: "Campaign & Social Graphics" },
  { name: "Framer", role: "Interactive Web & Motion" },
  { name: "AI Tools", role: "Rapid Ideation & Web Building" },
];

export const EXPERIENCE = [
  {
    role: "UI/UX Design Intern",
    company: "VELOOP Rewards",
    period: "Oct – Nov 2026",
    points: [
      "Designed responsive app interfaces, gamified badges, and premium reward experiences.",
      "Developed interactive Figma prototypes with animations and user-focused design elements.",
    ],
  },
  {
    role: "UI/UX & Graphic Design Intern",
    company: "Abhyaz",
    period: "5 May – 23 July 2026",
    points: [
      "Designed UI layouts, graphic assets, and engaging digital content.",
      "Redesigned website interfaces, enhancing visual consistency and user experience.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Diploma in Artificial Intelligence & Machine Learning (AI & ML)",
    school: "Zeal Polytechnic, Pune",
    period: "Currently Pursuing (2026 – Present)",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Completed",
    period: "2026",
  },
];

export const CERTIFICATIONS = [
  "VELOOP Rewards – Internship Certificate | 2026",
  "VELOOP Rewards – Letter of Recommendation (LOR) | 2026",
  "TCS iON – AI Foundation",
  "TD – UI/UX Design",
];
