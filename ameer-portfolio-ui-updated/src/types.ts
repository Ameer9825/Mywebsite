export interface Skill {
  name: string;
  category: "frontend" | "backend" | "database" | "cloud-devops" | "etl-data";
  level: number; // 1 to 5
  description: string;
}

export interface ProjectContribution {
  id: string;
  title: string;
  role: string;
  platform: string;
  tags: string[];
  summary: string;
  achievements: string[];
  metrics: { label: string; value: string }[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface ProjectQuote {
  serviceType: "web" | "mobile" | "fullstack" | "custom";
  pages: number;
  hasAuth: boolean;
  hasDatabase: boolean;
  timelineWeeks: number;
  estimatedCostMin: number;
  estimatedCostMax: number;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  bullets: string[];
}
