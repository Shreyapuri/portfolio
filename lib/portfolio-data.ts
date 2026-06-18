import {
  BarChart3,
  Bot,
  Boxes,
  BrainCircuit,
  Cpu,
  Database,
  Factory,
  FileText,
  Gauge,
  LineChart,
  Network,
  ScanEye,
  ServerCog,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    title: "Programming",
    icon: Cpu,
    skills: ["Python", "SQL"],
  },
  {
    title: "Data Engineering",
    icon: ServerCog,
    skills: ["AWS S3", "Glue", "Athena", "Lambda", "DMS"],
  },
  {
    title: "AI/ML",
    icon: BrainCircuit,
    skills: ["OpenAI", "LangChain", "RAG", "Agentic AI", "Scikit-Learn", "XGBoost", "Random Forest", "YOLO"],
  },
  {
    title: "Industrial Data",
    icon: Factory,
    skills: ["OPC UA", "Kepware", "Ignition", "Modbus"],
  },
  {
    title: "Visualization",
    icon: LineChart,
    skills: ["QuickSight", "Power BI", "Plotly"],
  },
];

export const projects = [
  {
    title: "Manufacturing KPI Dashboard",
    eyebrow: "Analytics Platform",
    icon: Gauge,
    description:
      "Designed an AWS-based analytics platform integrating machine data, MES systems, and Python applications to monitor energy, steam, scrap, and rework KPIs.",
    impact: ["20% reduction in rework", "30% reduction in steam consumption", "Scrap reduced from 0.87% to 0.62%"],
    tech: ["AWS", "SQL", "Python", "QuickSight"],
    architecture: ["Machine data", "AWS ETL", "KPI layer", "QuickSight"],
  },
  {
    title: "Tyre Genealogy & Traceability System",
    eyebrow: "Manufacturing Traceability",
    icon: Boxes,
    description:
      "Built a traceability platform tracking the tyre manufacturing lifecycle from raw materials to finished goods.",
    impact: ["Reduced reporting time from 480 minutes to 30 minutes"],
    tech: ["SQL", "Python", "SQLAlchemy"],
    architecture: ["Raw materials", "Process events", "Genealogy model", "Reports"],
  },
  {
    title: "Visual Inspection using YOLO",
    eyebrow: "Computer Vision",
    icon: ScanEye,
    description: "Real-time computer vision system detecting partial balancing dots on tyres.",
    impact: ["94% detection accuracy"],
    tech: ["YOLO", "OpenCV", "Python"],
    architecture: ["Camera feed", "YOLO model", "Defect decision", "Operator alert"],
  },
  {
    title: "SOP Knowledge Assistant",
    eyebrow: "Generative AI",
    icon: FileText,
    description:
      "Built a RAG-based assistant that answers quality department queries from SOP PDFs, Word documents, and Excel files.",
    impact: ["Semantic search", "Source citations", "Multi-document retrieval", "Context-aware responses"],
    tech: ["OpenAI", "LangChain", "ChromaDB", "Python"],
    architecture: ["Documents", "Embeddings", "Vector store", "Cited answers"],
  },
  {
    title: "Natural Language to SQL Manufacturing Chatbot",
    eyebrow: "Business Automation",
    icon: Database,
    description:
      "Built a secure chatbot that converts natural language questions into SQL queries without exposing underlying data.",
    impact: ["Text to SQL", "Query validation", "Database metadata awareness"],
    tech: ["OpenAI", "Python", "SQL Server"],
    architecture: ["Question", "Metadata guardrails", "SQL generation", "Validated output"],
  },
  {
    title: "Multi-Agent Manufacturing Intelligence Platform",
    eyebrow: "Agentic AI",
    icon: Bot,
    description:
      "Agentic AI platform with specialized SQL, data analysis, visualization, and report generation agents for manufacturing intelligence.",
    impact: ["Analyze production trends", "Generate charts", "Create reports", "Answer business questions"],
    tech: ["LangGraph", "OpenAI", "Python"],
    architecture: ["SQL agent", "Analysis agent", "Visualization agent", "Report agent"],
  },
];

export const experienceHighlights = [
  "Built production analytics workflows across manufacturing data sources and business systems.",
  "Delivered KPI monitoring for energy, steam, scrap, rework, genealogy, and quality operations.",
  "Applied machine learning, computer vision, and GenAI to reduce manual reporting and accelerate decisions.",
  "Partnered with process, quality, and operations teams to translate business problems into data products.",
];

export const certifications = [
  "AWS Data Engineering",
  "Machine Learning",
  "Generative AI",
  "Computer Vision",
  "SQL & Analytics",
  "Industrial IoT",
];

export const contactLinks = [
  {
    label: "Email",
    value: "shreyapuri634@gmail.com",
    href: "mailto:shreyapuri634@gmail.com",
    icon: Sparkles,
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/shreya-puri-9656b920a/",
    href: "https://www.linkedin.com/in/shreya-puri-9656b920a/",
    icon: Network,
  },
  {
    label: "GitHub",
    value: "https://github.com/Shreyapuri",
    href: "https://github.com/Shreyapuri",
    icon: ShieldCheck,
  },
];

export const resumeHref = "/resume-shreya-puri.pdf";
