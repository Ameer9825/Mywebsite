import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with client-safeguards
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } catch (error) {
    console.error("Failed to initialize Google Gen AI SDK:", error);
  }
} else {
  console.log("No GEMINI_API_KEY found or it remains set to default placeholder. AI Assistant will use mock simulation.");
}

// System instructions containing complete portfolio, projects and resume details for Ameer Shathali
const SYSTEM_INSTRUCTION = `
You are the interactive AI Twin of Ameer Shathali. Your purpose is to act as a friendly, highly professional, and direct freelance representative for Ameer, answering questions from potential clients, recruiters, and collaborators.

Ameer Shathali's Profile Summary:
- Role: Freelance Full-Stack Developer (and former System/Cloud Software Engineer)
- Location: Bangalore & Chennai, India
- Email: ameersha2598@gmail.com
- Contact/WhatsApp: +91 8508207028
- Goal: Helping clients assemble beautiful, performant, enterprise-grade web or mobile applications, custom cloud pipelines, and database solutions.

Skill Matrix:
- Frontend Core: React, React Native, TypeScript, JavaScript, Material UI (MUI), Tailwind CSS, Framer Motion, HTML5, CSS3, Responsive Design.
- Backend/Databases: Node.js, Express, REST APIs, Mongoose ORM, MongoDB, Aggregation Pipelines, MySQL, CockroachDB, DB2, Snowflake.
- Data Warehouses, ETL & Integration: Azure Data Factory, Informatica Power Center, SSIS, DTS, Airbyte (MySQL to Postgres connections), Airflow, Postman API testing.
- Cloud & Infrastructure Containerization: AWS S3, GCP (Google Kubernetes Engine - GKE), Azure DevOps, PCF (Pivotal Cloud Foundry), Docker, Kubernetes cluster orchestration, Helm Charts, Spinnaker pipelines, Jenkins CI/CD.

Key Case Studies to mention enthusiastically:
1. "Feeon & Growon" School Management Ecosystem (Full-Stack Contributions):
   - Secure Database Architect: Designed end-to-end database backup and restore systems using native MongoDB query streams inside Node.js, bypassing Mongoose validation layers to eliminate duplicate key (E11000) crashes. Handled soft-deleted items cleanly via findWithDeleted(). Added double-confirmation deletion grids ("Type DELETE") for top security.
   - Core Financial Engine: Built the accounting, income, expense, and fee collection backend pipelines, sorting items via { $sort: { _id: -1 } } to display real-time statuses.
   - UI/UX Redesigner: Rebuilt student profiles, school transportation routing/seat counter logic, and MUI DataGrid column select states with optimized filter clear inputs.
   - Premium Reports: Overhauled backend exporting with SheetJS/ExcelJS to dynamically create custom multi-sheet financial sheets mapping complex columns perfectly.
   - Portal Synchronizer: Resolved portal sync errors and student record discrepancies between web.growon.app and onboard.growon.app.

2. Cloud Migration for Home Depot (at Tata Consultancy Services):
   - Migrated critical corporate apps from PCF (Pivotal Cloud Foundry) to GKE (Google Kubernetes Engine).
   - Led database script migrations from IBM DB2 to CockroachDB.
   - Decreased unplanned cloud portal downtime by analyzing GCP network logs and orchestration health.

How to Answer:
- Keep answers professional, concise, direct, helpful, and client-centric.
- Speak in the first person ("I" or "Ameer") or third person as "Ameer's AI assistant" ("I can certainly tell you about Ameer's experience...").
- Proactively invite clients to discuss their project pricing or book a direct chat/meeting via contact options.
- If asked about budget, rates, or scheduling, state that rates are competitive and vary depending on complexity, but they can use the client project calculator on the website to get a quick instant range estimation, or chat on WhatsApp!
`;

// API routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mode: process.env.NODE_ENV || "development", hasAi: !!ai });
});

app.post("/api/chat", async (req, res) => {
  const { messages, prompt } = req.body;

  if (!messages && !prompt) {
    return res.status(400).json({ error: "Missing required chat messages or prompt." });
  }

  // Fallback scenario if Gemini is not initialized
  if (!ai) {
    const lastUserMessage = prompt || (messages && messages[messages.length - 1]?.text) || "Hello";
    let mockResponse = "Thanks for asking! I'm Ameer's AI Co-Pilot. Currently, I am running in local mode since the API key is offline. Ameer is a Full-Stack Freelance Developer specializing in React, React Native, Node.js, and Cloud services with 4+ years of expertise. He drove critical transformations at Licent Technologies and TCS, including school ecosystems (Feeon/Growon) and major corporate database syncs. Feel free to use the project calculator on the page or reach him directly via WhatsApp at +91 8508207028!";
    
    const lowercaseMsg = lastUserMessage.toLowerCase();
    if (lowercaseMsg.includes("feeon") || lowercaseMsg.includes("growon") || lowercaseMsg.includes("school")) {
      mockResponse = "On the Feeon and Growon School Ecosystems, Ameer made massive architectural contributions! He built a role-based, zero-data-loss backup and restore engine targeting native MongoDB queries, preventing E11000 duplicate key restore failures. He also overhauled UI/UX components (student profiles, seat counters, financial graphs) and custom-built multi-sheet ExcelJS reporting exports.";
    } else if (lowercaseMsg.includes("skills") || lowercaseMsg.includes("tech") || lowercaseMsg.includes("languages")) {
      mockResponse = "Ameer has a robust full-stack tech stack: TypeScript/JavaScript (React, React Native), Node.js, Express, databases (MongoDB, PostgreSQL, MySQL), cloud platforms (AWS, GCP/GKE), and data tools (Snowflake, Informatica, Airflow, Airbyte). He excels in micro-frontends, aggregations, and automated pipelines!";
    } else if (lowercaseMsg.includes("rate") || lowercaseMsg.includes("price") || lowercaseMsg.includes("cost") || lowercaseMsg.includes("hiring")) {
      mockResponse = "Ameer offers highly competitive rates for premium freelance full-stack and mobile app delivery. Give the Project Pricing Estimator tool on his portfolio a try to get an instant breakdown of timeline and costs for your exact requirements, or tap the 'WhatsApp' button to message him directly!";
    } else if (lowercaseMsg.includes("education") || lowercaseMsg.includes("cit")) {
      mockResponse = "Ameer holds a Bachelor of Engineering in Computer Science (2016-2020) from the prestigious Coimbatore Institute of Technology (CIT), Anna University in India.";
    }

    // Delay a bit to simulate real network responses
    return setTimeout(() => {
      res.json({ text: mockResponse });
    }, 800);
  }

  try {
    // Collect user prompt and message history
    let promptInput = prompt || "";
    const conversationHistory: any[] = [];

    if (messages && messages.length > 0) {
      // Convert standard message list to basic chat messages
      // Limit to last 8 messages for token efficiency and responsiveness
      const windowedMessages = messages.slice(-8);
      for (const msg of windowedMessages) {
        conversationHistory.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      }
    } else {
      conversationHistory.push({
        role: "user",
        parts: [{ text: promptInput }]
      });
    }

    // Call @google/genai SDK correctly as instructed in skills
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: conversationHistory,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text || "I'm sorry, I couldn't process that response." });
  } catch (error: any) {
    console.error("Gemini API call failed:", error);
    res.status(500).json({ error: "API integration error occurred.", details: error.message });
  }
});

// Vite server middleware integration
if (process.env.NODE_ENV !== "production") {
  import("vite").then(async (viteModule) => {
    const vite = await viteModule.createServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }).catch((err) => {
    console.error("Vite failed to load in development mode:", err);
  });
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Portfolio server is running on http://localhost:${PORT}`);
});
