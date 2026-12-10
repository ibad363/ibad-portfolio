import { BsLinkedin, BsGithub, BsTwitterX, BsWhatsapp } from "react-icons/bs";
import {
    FaReact,
    FaNodeJs,
    FaBookReader,
    FaBrain,
    FaRobot,
    FaProjectDiagram,
} from "react-icons/fa";
import {
    SiNextdotjs,
    SiTailwindcss,
    SiTypescript,
    SiMongodb,
    SiExpress,
    SiPostman,
    SiVercel,
    SiSanity,
    SiOpenai,
    SiFastapi,
    SiPostgresql,
    SiPython,
    SiApachekafka,
} from "react-icons/si";
import { TbBrandGithub, TbTopologyStar3 } from "react-icons/tb";
import { RiLightbulbFlashLine } from "react-icons/ri";
import { BiMessageDetail } from "react-icons/bi";

export interface ProjectItem {
    title: string;
    category: string;
    problem: string;
    built: string;
    techStack: readonly string[];
    liveUrl?: string;
    githubUrl?: string;
    /** Plug your 45s Loom or walkthrough video URL here when ready */
    demoVideoUrl?: string;
}

export const RESUME_DATA = {
    name: "Ibad Ur Rehman",
    role: "AI & Full-Stack Engineer",
    heroHeadline: "I build AI Agents, Business Automations & Production Next.js Apps.",
    heroSubline:
        "Helping business owners automate operations safely and founders take AI prototypes and vibe-coded apps from demo to production.",
    heroAvailability:
        "Available for remote engineering roles & select freelance builds.",
    location: "Karachi, Pakistan",
    locationLink: "https://www.google.com/maps/place/Karachi",
    phone: "0315-8925202",
    whatsappUrl: "https://wa.me/923158925202",
    portfolioUrl: "https://www.itsibad.tech",
    resumeUrl: "https://drive.google.com/file/d/1AJSq9SdfkgdcT2lVPHLKRu5Ljfm6FApg/view?usp=sharing",
    resumePath: "https://drive.google.com/file/d/1AJSq9SdfkgdcT2lVPHLKRu5Ljfm6FApg/view?usp=sharing",
    profilePicPath: "/assets/ibad.png",
    summary:
        "Full-Stack and AI Engineer building production Next.js applications, FastAPI backends, and practical business workflow automations.",
    about: [
        "Practical Engineering: I build software that solves day-to-day business problems—whether that means shipping a custom Next.js web app, automating repetitive support and operations workflows, or maintaining reliable backend APIs.",
        "From Prototype to Production: Many founders move fast with Cursor, Lovable, Bolt, or v0 to validate an idea, then hit walls with authentication, database design, security, or deployment. I help turn early prototypes into structured, production-ready applications.",
        "Operations Experience: Alongside client and self-directed software engineering since Feb 2024, my work in business operations at SW Solutions taught me how real teams handle spreadsheets, customer support, and data verification—so the tools I build fit how people actually work.",
        "Education & Growth: Currently pursuing a BSCS at Virtual University of Pakistan while advancing through the Applied Agentic AI engineering track at GIAIC."
    ],
    services: [
        {
            id: "ai-automation",
            title: "AI Agents & Workflow Automation",
            description:
                "Connecting email, WhatsApp, CRMs, and internal docs using OpenAI Agents SDK, FastAPI, n8n, and RAG so teams handle customer inquiries and repetitive data work safely without manual copy-pasting.",
            deliverables: [
                "Multi-channel support & routing agents (Gmail, WhatsApp, Web Forms)",
                "Document-grounded RAG pipelines with PostgreSQL & pgvector",
                "Workflow integrations via FastAPI, REST APIs, and n8n",
            ],
            tags: ["OpenAI Agents SDK", "FastAPI", "n8n", "RAG", "pgvector", "Kafka"],
        },
        {
            id: "vibe-to-prod",
            title: "Vibe-Code to Production & Next.js SaaS",
            description:
                "Taking Cursor, Lovable, Bolt, or v0 prototypes and fixing authentication, security, database architecture, and scaling for real users—or building clean Next.js SaaS apps from scratch.",
            deliverables: [
                "Clean up AI-generated codebases into maintainable TypeScript & Next.js",
                "Proper database schemas, role-based access, and auth hardening",
                "Production APIs, admin dashboards, and reliable Vercel/cloud deployment",
            ],
            tags: ["Next.js", "TypeScript", "PostgreSQL", "MongoDB", "Auth & Security", "Sanity CMS"],
        },
    ],
    contact: {
        email: "hafizibadurrehman363@gmail.com",
        phone: "0315-8925202",
        whatsapp: "https://wa.me/923158925202",
        social: [
            {
                name: "LinkedIn",
                url: "https://www.linkedin.com/in/ibad363",
                icon: BsLinkedin,
            },
            {
                name: "GitHub",
                url: "https://github.com/ibad363",
                icon: BsGithub,
            },
            {
                name: "WhatsApp",
                url: "https://wa.me/923158925202",
                icon: BsWhatsapp,
            },
            {
                name: "X",
                url: "https://x.com/ibad363",
                icon: BsTwitterX,
            },
        ],
    },
    experience: [
        {
            company: "Self-Directed & Client Projects",
            role: "Full-Stack Developer",
            start: "Feb 2024",
            end: "Present",
            description: [
                "Built and deployed production web and desktop applications for clients, including e-commerce storefronts, solar load calculators, and POS/inventory systems.",
                "Implemented RAG search and multi-channel AI agent workflows using OpenAI Agents SDK, FastAPI, PostgreSQL/pgvector, and Kafka.",
                "Designed backend APIs, MongoDB/PostgreSQL schemas, and admin dashboards with TypeScript, Next.js, and Node.js."
            ]
        },
        {
            company: "SW Solutions",
            role: "Management & Operations Associate",
            start: "July 2025",
            end: "Nov 2026",
            description: [
                "Automated repetitive spreadsheet-checking tasks to reduce manual errors during daily data verification.",
                "Managed business data entry, operational records, and cross-team administrative workflows.",
                "Supported customer support operations and assisted with recruitment coordination and interview scheduling."
            ]
        }
    ],
    education: [
        {
            school: "GIAIC — Governor Sindh IT Initiative",
            degree: "Certified Cloud Native Applied Agentic AI Engineer",
            start: "2024",
            end: "Ongoing",
        },
        {
            school: "Virtual University of Pakistan",
            degree: "BSCS (Bachelor in Computer Science)",
            start: "2025",
            end: "Ongoing",
        },
    ],
    skills: [
        // AI & Agentic Systems
        { name: "OpenAI Agents SDK", category: "AI & Agents", icon: <SiOpenai className="text-white text-3xl" /> },
        { name: "AI Agents", category: "AI & Agents", icon: <FaRobot className="text-zinc-200 text-3xl" /> },
        { name: "n8n Automation", category: "AI & Agents", icon: <FaProjectDiagram className="text-orange-400 text-3xl" /> },
        { name: "RAG & pgvector", category: "AI & Agents", icon: <FaBrain className="text-purple-400 text-3xl" /> },
        { name: "Context Grounding", category: "AI & Agents", icon: <TbTopologyStar3 className="text-emerald-400 text-3xl" /> },

        // Backend & APIs
        { name: "Python", category: "Backend & APIs", icon: <SiPython className="text-yellow-400 text-3xl" /> },
        { name: "FastAPI", category: "Backend & APIs", icon: <SiFastapi className="text-teal-400 text-3xl" /> },
        { name: "Node.js", category: "Backend & APIs", icon: <FaNodeJs className="text-green-500 text-3xl" /> },
        { name: "Express.js", category: "Backend & APIs", icon: <SiExpress className="text-gray-300 text-3xl" /> },
        { name: "Kafka", category: "Backend & APIs", icon: <SiApachekafka className="text-red-400 text-3xl" /> },

        // Databases
        { name: "PostgreSQL", category: "Databases", icon: <SiPostgresql className="text-blue-400 text-3xl" /> },
        { name: "MongoDB", category: "Databases", icon: <SiMongodb className="text-green-500 text-3xl" /> },

        // Frontend
        { name: "Next.js", category: "Frontend", icon: <SiNextdotjs className="text-white text-3xl" /> },
        { name: "React.js", category: "Frontend", icon: <FaReact className="text-cyan-400 text-3xl" /> },
        { name: "TypeScript", category: "Frontend", icon: <SiTypescript className="text-blue-500 text-3xl" /> },
        { name: "Tailwind CSS", category: "Frontend", icon: <SiTailwindcss className="text-teal-300 text-3xl" /> },

        // Delivery & Tools
        { name: "Git & GitHub", category: "Delivery", icon: <TbBrandGithub className="text-white text-3xl" /> },
        { name: "Sanity CMS", category: "Delivery", icon: <SiSanity className="text-red-500 text-3xl" /> },
        { name: "Postman", category: "Delivery", icon: <SiPostman className="text-orange-500 text-3xl" /> },
        { name: "Vercel", category: "Delivery", icon: <SiVercel className="text-white text-3xl" /> },

        // Soft Skills
        { name: "Problem Solving", category: "Working Style", icon: <RiLightbulbFlashLine className="text-yellow-300 text-3xl" /> },
        { name: "Communication", category: "Working Style", icon: <BiMessageDetail className="text-indigo-400 text-3xl" /> },
        { name: "Self Learning", category: "Working Style", icon: <FaBookReader className="text-sky-300 text-3xl" /> },
    ],
    projects: [
        {
            title: "TaskVault CRM (Digital FTE Factory)",
            category: "Multi-Channel AI System",
            problem:
                "Support teams lose time manually triaging and answering repetitive SaaS inquiries across separate email, WhatsApp, and web channels.",
            built:
                "Built a multi-channel AI support agent handling Gmail, WhatsApp, and web forms with semantic doc retrieval in PostgreSQL + pgvector and Kafka event routing.",
            techStack: [
                "OpenAI Agents SDK",
                "FastAPI",
                "PostgreSQL / pgvector",
                "Kafka",
                "Python",
            ],
            githubUrl: "https://github.com/ibad363/TaskVault-CRM-Multi-Channel-AI-Customer-Support-Agent",
            liveUrl: "",
            demoVideoUrl: "", // Plug in 45s Loom video URL here
        },
        {
            title: "Solar Load Calculator & Recommendation System",
            category: "Live Client Web App",
            problem:
                "Customers and sales staff needed an accurate way to calculate household appliance loads and match them to available solar stock.",
            built:
                "Built a live client platform that calculates total power load from appliance inputs, recommends compatible in-stock systems, and includes an Admin Panel for inventory.",
            techStack: [
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
                "Node.js",
                "Admin Panel",
            ],
            liveUrl: "https://zeeshanandbrothers.vercel.app/",
            githubUrl: "",
            demoVideoUrl: "", // Plug in 45s Loom video URL here
        },
        {
            title: "Aura One",
            category: "Live Client E-Commerce",
            problem:
                "A consumer electronics brand needed a fast storefront where team members could manage products and content without touching code.",
            built:
                "Built and shipped a live Next.js e-commerce platform paired with Sanity CMS for product catalog updates and responsive shopping flows.",
            techStack: [
                "Next.js",
                "Tailwind CSS",
                "Sanity CMS",
                "TypeScript",
            ],
            liveUrl: "https://auraone.pk/",
            githubUrl: "",
            demoVideoUrl: "", // Plug in 45s Loom video URL here
        },
        {
            title: "Zeeshan & Brothers BMS",
            category: "Client Desktop System",
            problem:
                "A retail business needed fast POS billing, inventory tracking, and sales reporting that remained reliable even with unstable internet.",
            built:
                "Built a custom desktop Business Management System supporting POS checkout, inventory tracking, sales analytics, and optional cloud synchronization.",
            techStack: [
                "Desktop App",
                "POS",
                "Inventory Tracking",
                "Sales Analytics",
                "Cloud Sync",
            ],
            githubUrl: "https://github.com/muhammadarsalan0211/zeeshan-bms-releases/releases/tag/v1.0.13",
            liveUrl: "",
            demoVideoUrl: "", // Plug in 45s Loom video URL here
        },
        {
            title: "Aura Task",
            category: "AI Full-Stack App",
            problem:
                "Standard todo tools require manual forms for every create, edit, and filter action during fast-paced daily planning.",
            built:
                "Built a full-stack task app supporting natural language CRUD operations through OpenAI Agents SDK and MCP Tools backed by MongoDB.",
            techStack: [
                "Next.js",
                "MongoDB",
                "OpenAI Agents SDK",
                "MCP Tools",
            ],
            liveUrl: "https://aurataskbyibad.vercel.app/",
            githubUrl: "",
            demoVideoUrl: "", // Plug in 45s Loom video URL here
        },
        {
            title: "Physical AI & Humanoid Robotics (AI Book)",
            category: "RAG & Docs Platform",
            problem:
                "Learners reading long-form robotics documentation struggle to quickly locate answers across multi-chapter technical material.",
            built:
                "Built an interactive Docusaurus educational book enhanced with a RAG-powered Q&A chatbot using the OpenAI Agents SDK.",
            techStack: [
                "Docusaurus",
                "OpenAI Agents SDK",
                "RAG",
                "TypeScript",
            ],
            liveUrl: "https://ibad363.github.io/ai-book-new/",
            githubUrl: "",
            demoVideoUrl: "", // Plug in 45s Loom video URL here
        },
    ] satisfies readonly ProjectItem[],
};
