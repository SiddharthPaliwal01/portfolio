// All portfolio content lives here, so updating the site means editing this file only.
// Source: Siddharth_Paliwal_Resume.pdf (Nov 2026).

export const profile = {
  firstName: "Siddharth",
  lastName: "Paliwal",
  role: "Software Developer",
  org: "Inka Insurance",
  focus: "GenAI · Voice AI · Full-Stack",
  base: "India · Remote",
  email: "paliwalsiddharth4@gmail.com",
  resume: "/Siddharth-Paliwal-Resume.pdf",
  summary:
    "I build GenAI applications and full-stack products. At Inka Insurance I joined as a Technology Intern and moved up to Software Developer, working on Vaani, the company's production voice AI agent, plus its admin tools and customer dashboard. Before that I trained GANs for synthetic face generation at DRDO.",
  taglines: [
    "building voice AI agents that ship",
    "wiring RAG pipelines on Neo4j + Qdrant",
    "shipping full-stack products, React to FastAPI",
    "training models that see",
  ],
  links: {
    github: "https://github.com/SiddharthPaliwal01",
    linkedin: "https://linkedin.com/in/siddharthpaliwal01",
    leetcode: "https://leetcode.com/u/SiddharthPaliwal",
  },
  stats: [
    { value: "100+", label: "Vaani conversations / month" },
    { value: "100+", label: "customers on the dashboard I redesigned" },
    { value: "25k+", label: "face images in my GAN pipelines" },
    { value: "40%", label: "faster GAN training with FP16" },
  ],
};

export type Role = {
  title: string;
  period: string;
  short: string; // compact form used by the shell
  badge?: string;
  bullets: string[];
};

export type Job = {
  org: string;
  location: string;
  roles: Role[];
  tags: string[];
};

export const experience: Job[] = [
  {
    org: "Inka Insurance",
    location: "Remote",
    roles: [
      {
        title: "Software Developer",
        period: "Aug 2026 — Present",
        short: "2026.08 → now ",
        badge: "promoted",
        bullets: [
          "Maintain and improve Vaani in production, mainly its conversation flows and backend services.",
          "Build customer-facing features for the insurance dashboard, including advisor consultation booking and rescheduling.",
          "Develop Next.js marketing and campaign landing pages, with ad creatives served from AWS S3 and attribution tracking.",
        ],
      },
      {
        title: "Technology Intern",
        period: "Oct 2025 — Aug 2026",
        short: "2025.10 → 2026.08",
        bullets: [
          "Built backend services for Vaani, a voice AI agent on Pipecat and Gemini Live, and integrated its Hybrid RAG pipeline on the Neo4j graph database and the Qdrant vector database.",
          "Launched Vaani on the company website, where it handles 100+ conversations a month; designed its LLM tool calls for lead capture, callback booking and link sharing, and evaluated it with a regression test set and transcript reviews.",
          "Delivered internal admin panel modules for policy servicing, commissions and leads, from React UI to FastAPI APIs.",
          "Redesigned the React dashboard used by 100+ customers and wrote its insurance premium calculation logic.",
        ],
      },
    ],
    tags: ["Pipecat", "Gemini Live", "Neo4j", "Qdrant", "FastAPI", "React", "Next.js", "AWS S3"],
  },
  {
    org: "Defence Research and Development Organisation (DRDO)",
    location: "DLJ, Jodhpur",
    roles: [
      {
        title: "Artificial Intelligence Intern",
        period: "Oct 2024 — Dec 2024",
        short: "2024.10 → 2024.12",
        bullets: [
          "Trained GANs to generate synthetic Indian face datasets, reaching 88% realism in a human evaluation study.",
          "Wrote OpenCV and PyTorch pipelines to align and augment 25,000+ face images, balancing the data across demographics.",
          "Cut GAN training time by 40% by switching to mixed-precision (FP16) training.",
          "Evaluated generated faces against real ones using Fréchet Inception Distance (FID) and Inception Score (IS).",
        ],
      },
    ],
    tags: ["GANs", "PyTorch", "OpenCV", "FID / IS"],
  },
  {
    org: "Humans of Chhattisgarh (For One Media)",
    location: "Remote",
    roles: [
      {
        title: "Web Developer Intern",
        period: "Jan 2023 — Mar 2023",
        short: "2023.01 → 2023.03",
        bullets: [
          "Developed a mobile-friendly storytelling website for 5,000+ monthly readers and cut page load times by 35%.",
        ],
      },
    ],
    tags: ["Web", "Performance"],
  },
];

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  date: string;
  kind: string;
  bullets: string[];
  tech: string[];
  // Add a repo or demo URL here and the card shows a link. Left empty, no button is rendered.
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "vaani",
    name: "Vaani",
    subtitle: "Production voice AI agent",
    date: "2025 — now",
    kind: "production · inka",
    bullets: [
      "Voice agent on Pipecat + Gemini Live, live on the company website.",
      "Hybrid RAG over a Neo4j knowledge graph and Qdrant vectors.",
      "LLM tool calls for lead capture, callback booking and link sharing.",
      "Guarded by a regression test set and transcript reviews.",
    ],
    tech: ["Pipecat", "Gemini Live", "Neo4j", "Qdrant", "FastAPI"],
  },
  {
    slug: "sama",
    name: "Sama",
    subtitle: "AI voice therapy companion",
    date: "Aug 2025",
    kind: "personal",
    bullets: [
      "Wellness companion on the Gemini API with conversation memory via embeddings and semantic search.",
      "Streams ElevenLabs text-to-speech over WebSockets for spoken replies.",
      "Async FastAPI services, with each user's session state kept in Redis.",
    ],
    tech: ["Gemini API", "ChromaDB", "ElevenLabs", "FastAPI", "WebSockets", "Redis"],
  },
  {
    slug: "visioncross",
    name: "VisionCross",
    subtitle: "Safe crossing alert system",
    date: "May 2024",
    kind: "computer vision",
    bullets: [
      "YOLOv8 + SAHI (Slicing Aided Hyper Inference) to catch small road hazards and unsafe crossings.",
      "Alerting pipeline on live video warns users and authorities within 2 seconds.",
    ],
    tech: ["PyTorch", "YOLOv8", "SAHI", "OpenCV", "FFmpeg"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "genai",
    items: ["RAG", "Embeddings", "Semantic Search", "LLM Tool Calling", "LangChain", "Pipecat", "Gemini API", "Prompt Engineering"],
  },
  {
    group: "machine_learning",
    items: ["PyTorch", "TensorFlow", "Scikit-Learn", "GANs", "YOLOv8", "SAHI", "OpenCV"],
  },
  {
    group: "full_stack",
    items: ["FastAPI", "REST APIs", "WebSockets", "React", "Next.js", "Tailwind CSS", "Jinja2"],
  },
  {
    group: "data_and_cloud",
    items: ["Qdrant", "ChromaDB", "Neo4j", "PostgreSQL", "Redis", "AWS S3", "AWS EC2", "Docker", "Jenkins", "Git"],
  },
  {
    group: "languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "SQL"],
  },
];

export const education = {
  school: "Vellore Institute of Technology",
  place: "Bhopal, MP",
  degree: "Integrated M.Tech in Artificial Intelligence",
  cgpa: "8.1 / 10",
  period: "Sep 2021 — Oct 2026",
  coursework: ["Deep Learning", "NLP", "Computer Vision", "Data Structures & Algorithms", "DBMS", "Software Engineering"],
};

export const certifications = [
  { name: "Generative AI with LLMs", by: "Coursera" },
  { name: "Applied Machine Learning in Python", by: "University of Michigan" },
  { name: "Docker Foundations Professional Certificate", by: "Docker" },
  { name: "Public Speaking", by: "Toastmasters" },
];
