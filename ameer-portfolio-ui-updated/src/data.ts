import { Skill, ProjectContribution, Experience } from "./types";

export const SKILLS: Skill[] = [
  // Frontend
  { name: "React Native", category: "frontend", level: 5, description: "Hybrid cross-platform app delivery for iOS & Android" },
  { name: "React / Vite", category: "frontend", level: 5, description: "Advanced state managers, single-page apps & dashboards" },
  { name: "TypeScript", category: "frontend", level: 5, description: "Static analysis, type-safe API templates and structures" },
  { name: "Tailwind CSS", category: "frontend", level: 5, description: "Modern utilities, fluid layouts, custom presets & micro-motions" },
  { name: "Material UI (MUI)", category: "frontend", level: 4, description: "Enterprise forms, optimized DataGrid tables, complex modals" },
  { name: "Framer Motion", category: "frontend", level: 4, description: "Fluid stage animations, physical gestures and spring kinetics" },
  
  // Backend
  { name: "Node.js / Express", category: "backend", level: 5, description: "Scalable REST APIs, proxy streams, router setups and middle-tier utilities" },
  { name: "REST APIs / HTTP", category: "backend", level: 5, description: "Payload parsing, status routing, validation layers & rate-limiting" },
  { name: "Mongoose ORM", category: "backend", level: 5, description: "Dynamic modeling, hooks, custom methods & soft-delete configurations" },
  { name: "Python", category: "backend", level: 4, description: "Scripting, mathematical utilities, transform jobs & batch routines" },
  
  // Databases
  { name: "MongoDB", category: "database", level: 5, description: "Index optimization, cluster scaling, bulk driver queries" },
  { name: "Aggregation Pipelines", category: "database", level: 5, description: "Complex sub-document merging, mathematical sums, multidimensional sorts" },
  { name: "MySQL / Postgres", category: "database", level: 4, description: "Schema normalization, constraint controls & foreign keys" },
  { name: "CockroachDB", category: "database", level: 4, description: "Relational cloud SQL, robust distributed replication & migrations" },
  { name: "Snowflake", category: "database", level: 4, description: "Cloud data-housing, materializations & analytical query design" },
  
  // Cloud & DevOps
  { name: "GCP / GKE", category: "cloud-devops", level: 4, description: "Google Kubernetes Engine, node scaling, service bindings & network tracing" },
  { name: "AWS & S3", category: "cloud-devops", level: 4, description: "Simple Storage Service buckets, CORS setups, policy constraints & IAM rules" },
  { name: "Docker", category: "cloud-devops", level: 4, description: "Multi-stage builds, runtime microservices & dependency containerization" },
  { name: "Azure DevOps", category: "cloud-devops", level: 4, description: "Git branch merging, repo triggers and deployment configurations" },
  { name: "CI/CD & Jenkins", category: "cloud-devops", level: 4, description: "Pipeline definitions, automatic build scripts, Git workflow integration" },
  
  // ETL & Data Quality
  { name: "Azure Data Factory", category: "etl-data", level: 5, description: "Data copy pipelines, flow transformations, scheduling & alert setups" },
  { name: "Informatica Power Center", category: "etl-data", level: 5, description: "Designer mappings, workflow managers, server scheduling & mapping rules" },
  { name: "Microsoft SSIS", category: "etl-data", level: 4, description: "Integration packages, flat file extraction & loading loops" },
  { name: "Airbyte & Airflow", category: "etl-data", level: 4, description: "Automated ingestion connectors, DAG configurations & task scheduling" },
];

export const EXPERIENCE_HISTORY: Experience[] = [
  {
    company: "Feeon & GrowON Portal Ecosystem",
    role: "Full Stack Developer (Freelance)",
    duration: "2024 — Present",
    location: "Freelance / Bangalore, India",
    description: "End-to-end development of a school fee management and school management ecosystem. Built secure backup architecture, redesigned core modules, engineered financial reporting pipelines, and resolved data sync issues across two live portals.",
    bullets: [
      "Fixed a silent Mongoose soft-delete bug where cancelled receipts were skipped during backups — patched with findWithDeleted() to guarantee 100% backup recovery.",
      "Eliminated fatal E11000 duplicate-key restore crashes by bypassing Mongoose schema layers and writing via MongoDB's native driver.",
      "Redesigned Student Profile Dashboard: uniform card heights, reordered tabs, persistent sidebar highlights in mini/collapsed mode.",
      "Fixed MUI DataGrid header checkbox by removing conflicting column-filter subcomponents so 'Select All' is fully clickable.",
      "Built multi-sheet Excel exports for Income and Expense modules using ExcelJS/SheetJS while preserving precise column adjacency."
    ]
  },
  {
    company: "Licent Technologies Private Ltd",
    role: "Data Engineer",
    duration: "Apr 2024 — Present",
    location: "Bangalore, India",
    description: "Worked on the Qualiz data quality product — built ETL workflows, Airbyte connections from MySQL to PostgreSQL, and managed Airflow-based orchestration. Handled version control and code releases on Azure DevOps.",
    bullets: [
      "Configured robust Airbyte connectors syncing SQL collections to PostgreSQL localhosts, mapped by DAG automation rules in Airflow.",
      "Developed high-integrity automated migration streams with comprehensive audit schemas.",
      "Maintained regular repository pull, commit, and release schedules through Azure DevOps networks."
    ]
  },
  {
    company: "Tata Consultancy Services (TCS)",
    role: "System Engineer",
    duration: "Dec 2021 — Mar 2024",
    location: "Chennai, India",
    description: "Cloud migration lead for Home Depot Client — PCF to GKE migration, Kubernetes cluster management, Spinnaker pipeline setup, and CI/CD troubleshooting on Azure Repo. Collaborated with analytics team to reduce unplanned downtime via GCP log analysis.",
    bullets: [
      "Orchestrated cloud migration from PCF (Pivotal Cloud Foundry) to GKE (Google Kubernetes Engine) clusters with declarative YAML manifests and Helm charts.",
      "Supervised database porting scripts scaling enterprise IBM DB2 queries into CockroachDB tables.",
      "Analyzed cloud logs on GCP Stackdriver to resolve deployment hurdles, driving down downtime."
    ]
  }
];

export const EDUCATION = {
  degree: "Bachelor of Engineering in Computer Science",
  institution: "Coimbatore Institute of Technology (CIT), Coimbatore",
  university: "Anna University, India",
  duration: "2016 - 2020",
  achievements: [
    "Acquired deep foundations in Algorithms, Systems Architecture, and Database Design.",
    "Graduated with practical projects focusing on Web App interfaces, Python automation, and distributed networks."
  ]
};

export const CHAT_PRESETS = [
  { label: "Tell me about FeeON deliverables 📝", prompt: "What exact deliverables and fixes did you ship for the Feeon School project?" },
  { label: "Explain your MongoDB duplicate fix 🔐", prompt: "Explain how you solved the E11000 duplicate key restore crash during MongoDB backups." },
  { label: "What are your freelance pricing rates? 💼", prompt: "What services do you offer for clients and how do we calculate rates?" },
  { label: "Do you have mobile app experience? 📱", prompt: "Tell me about your mobile app and React Native background." }
];
