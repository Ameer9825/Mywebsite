import React, { useState } from "react";
import { 
  Sparkles, Copy, Check, Terminal, FileCode, Play, Award, 
  HelpCircle, ChevronRight, RefreshCw, Layers, Layout, Users, 
  AlertTriangle, Eye, ArrowRight, Download, BookOpen, Flame
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AiPortfolioPromptGuideProps {
  theme?: "dark" | "light";
}

export default function AiPortfolioPromptGuide({ theme = "dark" }: AiPortfolioPromptGuideProps) {
  const isDark = theme === "dark";
  const [activeTab, setActiveTab] = useState<"book" | "scaffold" | "avatar" | "iterations" | "data" | "failures">("book");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Real-time custom Master Prompt state
  const [custName, setCustName] = useState("Ameer Shathali");
  const [custRole, setCustRole] = useState("Senior Full-Stack Architect");
  const [custSpecial, setCustSpecial] = useState("Database Optimization & Advanced Aggregations");
  const [custLocation, setCustLocation] = useState("Coimbatore, India");
  const [custEmail, setCustEmail] = useState("ameersha2598@gmail.com");

  // Real-time Avatar Prompt state
  const [avatarPronoun, setAvatarPronoun] = useState("He");
  const [avatarSkin, setAvatarSkin] = useState("smooth matte skin");
  const [avatarEyes, setAvatarEyes] = useState("large, expressive dark brown eyes");
  const [avatarHairstyle, setAvatarHairstyle] = useState("dark black, styled in a swept-up quiff");
  const [avatarFacialHair, setAvatarFacialHair] = useState("a well-groomed dark beard and mustache, with thick arched eyebrows");
  const [avatarAccessories, setAvatarAccessories] = useState("small transparent cyber rim glasses and silver micro ear stud");
  const [avatarBg, setAvatarBg] = useState("solid, deep black, ensuring the character pops");

  const showToast = (key: string) => {
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey(null);
    }, 2000);
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    showToast(key);
  };

  const resetMasterPromptState = () => {
    setCustName("Ameer Shathali");
    setCustRole("Senior Full-Stack Architect");
    setCustSpecial("Database Optimization & Advanced Aggregations");
    setCustLocation("Coimbatore, India");
    setCustEmail("ameersha2598@gmail.com");
  };

  const resetAvatarState = () => {
    setAvatarPronoun("He");
    setAvatarSkin("smooth matte skin");
    setAvatarEyes("large, expressive dark brown eyes");
    setAvatarHairstyle("dark black, styled in a swept-up quiff");
    setAvatarFacialHair("a well-groomed dark beard and mustache, with thick arched eyebrows");
    setAvatarAccessories("small transparent cyber rim glasses and silver micro ear stud");
    setAvatarBg("solid, deep black, ensuring the character pops");
  };

  // Compile real-time prompts based on state
  const compiledMasterPrompt = `Build a modern personal portfolio website for a senior software engineer.
Tech stack: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, lucide-react.

Design style:
- Dark background: #0C0C0C
- Large chrome/silver gradient display headlines
- Purple-magenta-orange gradient accent buttons
- Dark-on-dark cards with subtle gray borders
- Smooth animations, sticky project cards, horizontal marquee sections
- Kanit font family
- First screen is the actual portfolio hero – no landing-page fluff

Core requirements:
1. Vite + React + TypeScript app
2. Tailwind CSS configured
3. All content in src/data/portfolio.json
4. Typed usePortfolio() hook
5. No hardcoded profile/experience/project/testimonial content in components

Data structure (src/data/portfolio.json):
- profile: name ("${custName}"), shortName ("Ameer"), tagline ("Zero-Loss Code Crafts"), role ("${custRole}"), specialization ("${custSpecial}"), location ("${custLocation}"), yearsOfExperience ("4+ Years"), bio ("As a Full-Stack Developer for the School Management Ecosystem, I led database migrations and role-based backups with extreme data integrity rules."), avatarSvg: "/src/assets/avatar.svg", social{github: "https://github.com/ameershathali", linkedin: "https://linkedin.com/in/ameershathali", email: "${custEmail}", phone: "+91 8508207028", website: "https://ameer.dev"}
- skills.categories[]: name, items[]
- experience[]: company, role, period, location, summary, highlights[]
- projects[]: id, title, subtitle, description, stack[], role, year, link, image, highlight
- education[]
- testimonials[]: id, quote, name, role, avatarColor`;

  const compiledAvatarPrompt = `A high-quality, professional 3D animated head-and-shoulders portrait, rendered in a polished, Pixar-style aesthetic. The character has ${avatarSkin}, and very ${avatarEyes}. ${avatarPronoun} has a warm, happy smile showing neat white teeth. ${avatarPronoun === "He" ? "His" : avatarPronoun === "She" ? "Her" : "Their"} hair is highly detailed, sculpted, voluminous, and ${avatarHairstyle}. ${avatarPronoun} has ${avatarFacialHair}. ${avatarPronoun} is wearing ${avatarAccessories}. The lighting is dramatic, high-contrast studio lighting, casting soft shadows. The background is a ${avatarBg}.`;

  const dataLayerJsonStructure = `{
  "profile": {
    "name": "${custName}",
    "shortName": "Ameer",
    "tagline": "Supercharging Ecosystem Integrity. Zero-Loss Code Crafts.",
    "role": "${custRole}",
    "specialization": "${custSpecial}",
    "location": "${custLocation}",
    "yearsOfExperience": "4+",
    "bio": "Led end-to-end development of secure role-based database backups. Redesigned financial modules and streamlined Excel aggregations with pristine execution maps.",
    "avatarSvg": "/src/assets/avatar.svg",
    "social": {
      "github": "https://github.com/ameershathali",
      "linkedin": "https://linkedin.com/in/ameershathali",
      "instagram": "",
      "email": "${custEmail}",
      "phone": "+918508207028",
      "website": "https://ameershathali.dev"
    }
  },
  "skills": {
    "categories": [
      {
        "name": "Backend & Cloud Architect",
        "items": ["Node.js", "Express", "MongoDB Aggregations", "REST API Tuning", "GCP", "Docker", "Database Backups"]
      },
      {
        "name": "Frontend Engineering",
        "items": ["React 18+", "TypeScript", "Vite Engine", "Tailwind CSS", "Framer Motion", "Responsive Canvas", "Redux"]
      }
    ]
  },
  "experience": [
    {
      "company": "Feeon & Growon School Platform",
      "role": "${custRole}",
      "period": "2023 — Present",
      "location": "${custLocation}",
      "summary": "Full-stack module engineering scaling student databases and secure visual reports.",
      "highlights": [
        "Architected role-based native MongoDB backup restores saving duplicate key crash risks.",
        "Renovated primary transportation and school fee calculation panels avoiding calculation drifts.",
        "Engineered multi-sheet analytical exports outputting dynamic multi-year student rosters."
      ]
    }
  ]
}`;

  return (
    <div id="prompt-guide-section" className={`w-full rounded-3xl border overflow-hidden transition-all duration-300 shadow-2xl relative font-sans
      ${isDark 
        ? "bg-[#090a12] border-indigo-950/70 text-slate-100" 
        : "bg-white border-slate-200/90 text-slate-800"}`}
    >
      {/* Top ambient color-rail glow */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500" />

      {/* Decorative Title Badge banner */}
      <div className={`p-6 lg:p-8 border-b flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden
        ${isDark ? "border-indigo-950/60 bg-zinc-950/20" : "border-slate-150 bg-slate-50/50"}`}
      >
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 p-1 px-3.5 rounded-full text-[10.5px] font-mono font-bold tracking-widest uppercase bg-purple-500/10 text-purple-400 border border-purple-500/15">
            <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-spin" /> Interactive companion
          </div>
          <h2 className="font-kanit font-black text-2xl lg:text-3.5xl tracking-tight leading-none">
            Building a Portfolio <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 text-transparent bg-clip-text">with AI</span>
          </h2>
          <p className={`text-xs max-w-2xl font-light ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            A premium interactive adaptation of Arvind's master prompt playbook. Reusable, forkable templates with real-time prompt generation engines.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 items-center shrink-0">
          <div className="text-right hidden xl:block">
            <span className={`block text-[10px] font-mono uppercase ${isDark ? "text-slate-500" : "text-slate-400"}`}>Original Author</span>
            <span className={`text-sm font-kanit font-bold ${isDark ? "text-slate-200" : "text-slate-900"}`}>Arvind Singh</span>
          </div>
          <div className={`w-[1px] h-9 hidden xl:block ${isDark ? "bg-indigo-950" : "bg-slate-250"}`} />
          <div className="flex items-center gap-1.5 p-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[11px] font-mono rounded-xl font-bold uppercase tracking-wider shadow-md cursor-default">
            <span>React • TS • Tailwind</span>
          </div>
        </div>
      </div>

      {/* INTERACTIVE WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
        
        {/* Left Column Tab selector (3/12 cols) */}
        <div className={`lg:col-span-3 p-4 flex flex-col gap-1.5 border-r
          ${isDark ? "border-indigo-950/50 bg-[#080910]" : "border-slate-200/80 bg-slate-50/30"}`}
        >
          <span className={`px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wider block mb-2
            ${isDark ? "text-slate-500" : "text-slate-400"}`}
          >
            Guide Nav Map
          </span>

          {[
            { id: "book", label: "01. What You'll Build", desc: "Scope & Core Rules", icon: BookOpen },
            { id: "scaffold", label: "02. Build scaffold", desc: "Tailored Master Prompt", icon: Terminal },
            { id: "avatar", label: "03. 3D Avatar Prompt", desc: "Pixar Aesthetic Studio", icon: Layout },
            { id: "iterations", label: "04. Iteration Prompts", desc: "CSS Grid & Wire Hooks", icon: Layers },
            { id: "data", label: "05. The Data Layer", desc: "Decoupled portfolio.json", icon: FileCode },
            { id: "failures", label: "06. What Didn't Work", desc: "Self-Correction Logs", icon: AlertTriangle }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-4 rounded-2xl flex items-center gap-3.5 transition-all text-left group cursor-pointer border
                  ${active 
                    ? "bg-gradient-to-tr from-purple-600/10 to-pink-600/5 border-pink-500/30 text-pink-500 font-bold" 
                    : isDark
                      ? "bg-transparent border-transparent text-slate-400 hover:bg-indigo-950/20 hover:text-slate-200"
                      : "bg-transparent border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}
              >
                <div className={`p-1.5 rounded-xl transition-all
                  ${active 
                    ? "bg-pink-500/10 text-pink-400" 
                    : isDark ? "bg-[#0b0c16]/80 text-indigo-400 group-hover:text-cyan-400" : "bg-white text-indigo-600 shadow-sm"}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs font-kanit font-bold tracking-wide">{tab.label}</span>
                  <span className="block text-[9px] font-mono text-slate-500 group-hover:text-slate-400">{tab.desc}</span>
                </div>
              </button>
            );
          })}

          <div className="mt-auto pt-6 border-t border-indigo-950/20 text-center">
            <span className={`text-[9px] font-mono block ${isDark ? "text-slate-600" : "text-slate-400"}`}>COMPRESSED SELECTION</span>
            <span className={`text-[10px] font-kanit block mt-0.5 ${isDark ? "text-slate-350" : "text-slate-600"}`}>Interactive v1.1.2 · 2026</span>
          </div>
        </div>

        {/* Right Column Content Viewer Workspace (9/12 cols) */}
        <div className="lg:col-span-9 p-6 relative overflow-hidden flex flex-col justify-between">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 flex-1 h-full flex flex-col justify-between"
            >
              
              {/* PAGE 1: WHAT YOU'LL BUILD */}
              {activeTab === "book" && (
                <div className="space-y-6">
                  {/* Headline */}
                  <div>
                    <h3 className={`font-kanit font-black text-xl lg:text-2xl tracking-normal flex items-center gap-2
                      ${isDark ? "text-slate-100" : "text-slate-900"}`}
                    >
                      <span>01 — Scope &amp; Lessons on AI Portfolio Scaffolding</span>
                    </h3>
                    <p className={`text-xs mt-1.5 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Building iteratively using structured context boundaries is the golden rule. Here are the 8 key decoupled sections:
                    </p>
                  </div>

                  {/* 8 Sections Matrix */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                    {[
                      { key: "H", num: "01", name: "Hero", desc: "Giant chrome name, 3D custom avatar, aligned social pills." },
                      { key: "A", num: "02", name: "About", desc: "Paragraph from JSON. Fully clean non-breakable word lines." },
                      { key: "E", num: "03", name: "Experience", numL: "01/02/03", desc: "Timeline blocks with metrics-centered quantified outcomes." },
                      { key: "S", num: "04", name: "Services", desc: "Numbered cards describing Backend, AI/LLM, Frontend, Cloud." },
                      { key: "P", num: "05", name: "Projects", desc: "Sticky dark cards, highlight pinned, automated link checks." },
                      { key: "T", num: "06", name: "Testimonials", desc: "Horizontal marquee infinite runner, pauses gracefully on hover." },
                      { key: "C", num: "07", name: "Custom Tool", desc: "Interactive module like a dynamic fee emulator or estimator." },
                      { key: "F", num: "08", name: "Footer", desc: "3-column grid structure: brand, direct nav anchor map, copy email." }
                    ].map((sec) => (
                      <div 
                        key={sec.num}
                        className={`p-4 rounded-2xl border transition-all hover:scale-[1.01] hover:shadow-md group relative
                          ${isDark 
                            ? "bg-[#0b0d16] border-indigo-950/80 hover:border-indigo-500/20" 
                            : "bg-slate-50 border-slate-200"}`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-mono text-pink-500 font-bold">{sec.num}</span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded
                            ${isDark ? "bg-[#07080f] text-slate-500" : "bg-white text-slate-400"}`}
                          >
                            Section Code
                          </span>
                        </div>
                        <h4 className={`font-kanit font-black text-sm ${isDark ? "text-slate-205" : "text-slate-800"}`}>{sec.name}</h4>
                        <p className={`text-[11px] mt-1.5 leading-normal ${isDark ? "text-slate-400" : "text-slate-600"}`}>{sec.desc}</p>
                      </div>
                    ))}
                  </div>

                  {/* Hard Learned Lessons Banner */}
                  <div className={`p-5 rounded-2xl border transition-all relative overflow-hidden
                    ${isDark 
                      ? "bg-zinc-950/40 border-pink-500/10 text-slate-300" 
                      : "bg-pink-50/40 border-pink-200 text-slate-850"}`}
                  >
                    <div className="absolute top-0 right-0 p-3 text-pink-500 animate-pulse">
                      <Flame className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-[10px] font-mono text-pink-500 font-bold tracking-widest block uppercase mb-2">5 Wisdoms Gained the Hard Way</span>
                    <ul className="space-y-2.5 text-[11.5px] leading-relaxed">
                      <li>
                        <strong className="text-pink-500 font-medium">1. Don't trace realistic photos:</strong> SVG tracing generates 4,000+ unmanageable paths. Prefer cleanly stylized flat avatars.
                      </li>
                      <li>
                        <strong className="text-pink-500 font-medium">2. Proper Parallax Easing:</strong> Pupils fast, eyes medium, head slow makes the cursor tracking breathe. Static movement ruins the flow.
                      </li>
                      <li>
                        <strong className="text-pink-500 font-medium">3. Decouple early:</strong> Putting text content directly in elements causes pain when designs change. Always bind coordinates to JSON.
                      </li>
                      <li>
                        <strong className="text-pink-500 font-medium">4. Build in stages:</strong> Force your coding models to deliver structural items first before giant dumps. Catch errors on page layout instantly.
                      </li>
                      <li>
                        <strong className="text-pink-500 font-medium">5. No mid-word wrap:</strong> Prevent unexpected hyphen cuts on cards. Always add <code className="p-0.5 font-mono text-[10px] bg-indigo-950/30">word-break: normal</code> explicitly.
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {/* PAGE 2: THE SCAFFOLD MASTER PROMPT */}
              {activeTab === "scaffold" && (
                <div className="space-y-5">
                  <div>
                    <h3 className={`font-kanit font-black text-xl lg:text-2xl tracking-normal flex items-center justify-between
                      ${isDark ? "text-slate-100" : "text-slate-900"}`}
                    >
                      <span>02 — Custom Tailor the Master Build Scaffold Prompt</span>
                      <button 
                        onClick={resetMasterPromptState}
                        className={`text-[9px] font-mono flex items-center gap-1.5 p-1 px-2.5 rounded-lg border transition-all cursor-pointer
                          ${isDark ? "bg-zinc-900/60 border-indigo-950 hover:bg-zinc-800" : "bg-slate-100 hover:bg-slate-200"}`}
                        title="Reset customized fields to default Ameer Shathali state"
                      >
                        <RefreshCw className="w-3 h-3" /> Reset default
                      </button>
                    </h3>
                    <p className={`text-xs mt-1.5 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Modify the fields below in real-time. The scaffold prompt instantly compiles custom configurations, maintaining the absolute structure from page 3 and 4!
                    </p>
                  </div>

                  {/* Real-time Customize Panel Box */}
                  <div className={`p-4 rounded-2xl border grid grid-cols-1 md:grid-cols-3 gap-3.5
                    ${isDark ? "bg-[#0b0c15]/65 border-indigo-950" : "bg-slate-50 border-slate-200"}`}
                  >
                    <div>
                      <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Developer Name</label>
                      <input 
                        type="text" 
                        value={custName} 
                        onChange={(e) => setCustName(e.target.value)}
                        className={`w-full p-2 text-xs rounded-xl font-mono border transition-all
                          ${isDark ? "bg-zinc-950/80 border-indigo-900/50 text-slate-100 focus:border-pink-500/50" : "bg-white border-slate-250 text-slate-800"}`}
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Primary Role Title</label>
                      <input 
                        type="text" 
                        value={custRole} 
                        onChange={(e) => setCustRole(e.target.value)}
                        className={`w-full p-2 text-xs rounded-xl font-mono border transition-all
                          ${isDark ? "bg-zinc-950/80 border-indigo-900/50 text-slate-100 focus:border-pink-500/50" : "bg-white border-slate-250 text-slate-800"}`}
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Core Specialization</label>
                      <input 
                        type="text" 
                        value={custSpecial} 
                        onChange={(e) => setCustSpecial(e.target.value)}
                        className={`w-full p-2 text-xs rounded-xl font-mono border transition-all
                          ${isDark ? "bg-zinc-950/80 border-indigo-900/50 text-slate-100 focus:border-pink-500/50" : "bg-white border-slate-250 text-slate-800"}`}
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Location Map</label>
                      <input 
                        type="text" 
                        value={custLocation} 
                        onChange={(e) => setCustLocation(e.target.value)}
                        className={`w-full p-2 text-xs rounded-xl font-mono border transition-all
                          ${isDark ? "bg-zinc-950/80 border-indigo-900/50 text-slate-100 focus:border-pink-500/50" : "bg-white border-slate-250 text-slate-800"}`}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Contact Email Address</label>
                      <input 
                        type="text" 
                        value={custEmail} 
                        onChange={(e) => setCustEmail(e.target.value)}
                        className={`w-full p-2 text-xs rounded-xl font-mono border transition-all
                          ${isDark ? "bg-zinc-950/80 border-indigo-900/50 text-slate-100 focus:border-pink-500/50" : "bg-white border-slate-250 text-slate-800"}`}
                      />
                    </div>
                  </div>

                  {/* Code editor visualization */}
                  <div className="flex-1 flex flex-col min-h-[220px] rounded-2xl overflow-hidden border border-indigo-505/20 group relative font-mono text-[11px] leading-relaxed select-text">
                    {/* Copy panel overlay */}
                    <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5">
                      <span className="text-[9px] font-mono text-emerald-400 bg-zinc-950/80 p-1 px-2.5 rounded-lg border border-emerald-500/10 animate-fade">Built-in generator active</span>
                      <button 
                        onClick={() => copyToClipboard(compiledMasterPrompt, "scaffoldCode")}
                        className="p-1.5 px-3 rounded-lg text-[10.5px] bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white font-mono font-bold tracking-wider hover:scale-102 flex items-center gap-1 cursor-pointer transition-all active:scale-95 shadow-md"
                      >
                        {copiedKey === "scaffoldCode" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === "scaffoldCode" ? "Copied!" : "Copy prompt template"}</span>
                      </button>
                    </div>

                    <div className="bg-[#0b0c10] text-slate-400 p-2.5 px-4 flex items-center justify-between border-b border-indigo-950">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-pink-500 animate-pulse" /> scaffold-prompt.txt
                      </span>
                    </div>

                    {/* Styled Prompt Display Box */}
                    <textarea
                      readOnly
                      value={compiledMasterPrompt}
                      className="w-full flex-1 p-4 bg-zinc-950 font-mono text-[11px] text-[#38bdf8] focus:outline-none resize-none overflow-y-auto leading-normal min-h-[220px]"
                    />
                  </div>
                </div>
              )}

              {/* PAGE 3: AVATAR PROMPT STUDIO */}
              {activeTab === "avatar" && (
                <div className="space-y-5">
                  <div>
                    <h3 className={`font-kanit font-black text-xl lg:text-2xl tracking-normal flex items-center justify-between
                      ${isDark ? "text-slate-100" : "text-slate-900"}`}
                    >
                      <span>03 — AI Pixar-Style 3D Avatar Prompt Studio</span>
                      <button 
                        onClick={resetAvatarState}
                        className={`text-[9px] font-mono flex items-center gap-1.5 p-1 px-2.5 rounded-lg border transition-all cursor-pointer
                          ${isDark ? "bg-zinc-900/60 border-indigo-950 hover:bg-zinc-800" : "bg-slate-100 hover:bg-slate-200"}`}
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Restore avatar defaults
                      </button>
                    </h3>
                    <p className={`text-xs mt-1.5 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Select character parameters from the drops. This prompts Pixar style aesthetics to avoid photoreal SVG tracing errors, forcing clean rendering layouts!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {/* Controls (7 cols) */}
                    <div className="lg:col-span-7 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Pronouns</label>
                          <select 
                            value={avatarPronoun} 
                            onChange={(e) => setAvatarPronoun(e.target.value)}
                            className={`w-full p-2 text-xs rounded-xl border font-mono tracking-wide
                              ${isDark ? "bg-zinc-950 border-indigo-900/50 text-slate-100 focus:border-orange-500/50" : "bg-slate-50 border-slate-250 text-slate-800"}`}
                          >
                            <option value="He">He / His (Male avatar)</option>
                            <option value="She">She / Her (Female avatar)</option>
                            <option value="They">They / Their (Gender-neutral)</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Skin Tone &amp; Marks</label>
                          <select 
                            value={avatarSkin} 
                            onChange={(e) => setAvatarSkin(e.target.value)}
                            className={`w-full p-2 text-xs rounded-xl border font-mono tracking-wide
                              ${isDark ? "bg-zinc-950 border-indigo-900/50 text-slate-100 focus:border-orange-500/50" : "bg-slate-50 border-slate-250 text-slate-800"}`}
                          >
                            <option value="smooth matte skin">Smooth matte skin</option>
                            <option value="warm olive matte skin with faint freckles across cheeks">Warm olive with faint freckles</option>
                            <option value="refined smooth brown skin with beautiful golden highlights">Smooth brown skin</option>
                            <option value="flawless ivory complexion with clean soft contours">Ivory complexion</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Expressive Eyes</label>
                          <select 
                            value={avatarEyes} 
                            onChange={(e) => setAvatarEyes(e.target.value)}
                            className={`w-full p-2 text-xs rounded-xl border font-mono tracking-wide
                              ${isDark ? "bg-zinc-950 border-indigo-900/50 text-slate-100 focus:border-orange-500/50" : "bg-slate-50 border-slate-250 text-slate-800"}`}
                          >
                            <option value="large, expressive dark brown eyes">Large expressive dark brown eyes</option>
                            <option value="intense, bright sapphire blue eyes with smart depth">Expressive blue eyes</option>
                            <option value="glowing, deep emerald green eyes showing high interest">Emerald green eyes</option>
                            <option value="sparkling hazel eyes reflecting studio lights">Sparkling hazel eyes</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Hairstyle</label>
                          <select 
                            value={avatarHairstyle} 
                            onChange={(e) => setAvatarHairstyle(e.target.value)}
                            className={`w-full p-2 text-xs rounded-xl border font-mono tracking-wide
                              ${isDark ? "bg-zinc-950 border-indigo-900/50 text-slate-100 focus:border-orange-500/50" : "bg-slate-50 border-slate-250 text-slate-800"}`}
                          >
                            <option value="dark black, styled in a swept-up quiff">Dark black, swept-up quiff</option>
                            <option value="voluminous curly textured locks with neat fades">Curly textured locks</option>
                            <option value="clean dark black buzz cut, styled sharp">Clean sharp buzz-cut</option>
                            <option value="neatly parted formal side sweep with detailed volume">Formal side sweep hair</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Facial Hair &amp; Eyebrows</label>
                          <select 
                            value={avatarFacialHair} 
                            onChange={(e) => setAvatarFacialHair(e.target.value)}
                            className={`w-full p-2 text-xs rounded-xl border font-mono tracking-wide
                              ${isDark ? "bg-zinc-950 border-indigo-900/50 text-slate-100 focus:border-orange-500/50" : "bg-slate-50 border-slate-250 text-slate-800"}`}
                          >
                            <option value="a well-groomed dark beard and mustache, with thick arched eyebrows">Groomed dark beard &amp; thick eyebrows</option>
                            <option value="perfect cleanly-shaved jaw with subtle light dark stubbles and neat brows">Light stubbles &amp; neat brows</option>
                            <option value="no facial hair, exhibiting a highly sculpted, clean jaw and neat classic brows">Clean shaved (No beard/mustache)</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="text-[9px] font-mono uppercase text-slate-500 block mb-1">Accessories</label>
                          <select 
                            value={avatarAccessories} 
                            onChange={(e) => setAvatarAccessories(e.target.value)}
                            className={`w-full p-2 text-xs rounded-xl border font-mono tracking-wide
                              ${isDark ? "bg-zinc-950 border-indigo-900/50 text-slate-100 focus:border-orange-500/50" : "bg-slate-50 border-slate-250 text-slate-800"}`}
                          >
                            <option value="small transparent cyber rim glasses and silver micro ear stud">Cyber rim glasses &amp; silver stud</option>
                            <option value="thick black custom developer spectacles">Classic dark developer spectacles</option>
                            <option value="no eyewear, allowing full clarity of features">None (No accessories)</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Preview / Code Copy Box (5 cols) */}
                    <div className="lg:col-span-5 h-full flex flex-col justify-between space-y-4">
                      
                      {/* Avatar preview card mock */}
                      <div className={`p-4 rounded-2xl border text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[145px]
                        ${isDark ? "bg-zinc-950/80 border-indigo-950" : "bg-slate-50 border-slate-200"}`}
                      >
                        {/* Dynamic animated ring glow */}
                        <div className="absolute inset-0 bg-radial-gradient from-purple-500/5 to-transparent pointer-events-none" />

                        {/* Interactive illustrative SVG */}
                        <div className="w-18 h-18 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-500 p-[1.5px] shadow-lg mb-2 relative group-hover:scale-105 transition-transform duration-300">
                          <div className={`w-full h-full rounded-full flex items-center justify-center font-mono font-black text-xs
                            ${isDark ? "bg-[#07080f] text-pink-400" : "bg-white text-pink-600"}`}
                          >
                            Pixar 3D
                          </div>
                        </div>

                        <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">Live prompt compiler active</span>
                        <p className={`text-[11px] mt-1 italic ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          "Pixar-style aesthetic" anchors the model safely.
                        </p>
                      </div>

                      <div className="flex-1 flex flex-col justify-between font-mono text-[10px] leading-relaxed">
                        <div className="bg-zinc-950 p-3 rounded-2xl border border-indigo-950/60 relative">
                          <button 
                            onClick={() => copyToClipboard(compiledAvatarPrompt, "avatarPrompt")}
                            className="absolute top-2.5 right-2.5 p-1 px-2 text-[8.5px] rounded bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold flex items-center gap-1 cursor-pointer transition-transform duration-200 active:scale-95"
                          >
                            {copiedKey === "avatarPrompt" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedKey === "avatarPrompt" ? "Copied" : "Copy Prompt"}</span>
                          </button>
                          
                          <label className="text-[8.5px] text-pink-500 block uppercase font-bold mb-1.5 font-mono">Compiled Avatar Prompt</label>
                          <div className="text-slate-350 pr-8 overflow-y-auto max-h-[140px] select-text font-sans text-xs font-light leading-relaxed">
                            {compiledAvatarPrompt}
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {/* PAGE 4: ITERATION PROMPTS */}
              {activeTab === "iterations" && (
                <div className="space-y-6">
                  <div>
                    <h3 className={`font-kanit font-black text-xl lg:text-2xl tracking-normal flex items-center gap-1.5
                      ${isDark ? "text-slate-100" : "text-slate-900"}`}
                    >
                      <span>04 — Master Iteration Prompt Playbook</span>
                    </h3>
                    <p className={`text-xs mt-1.5 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Arvind's page 6 details three targeted iteration prompts to fix common layout problems (hero text clipping, absolute centering issues &amp; hardcoded components) perfectly:
                    </p>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        num: "01",
                        title: "Fix Hero Headline Clipping",
                        desc: "Use clamp utility ranges and normal wrapping on fonts so headers resize elegantly on narrow mobile viewport breakpoints.",
                        promptText: "Fix the hero headline so it never clips. Set font-size: clamp(3rem, 13vw, 14rem) on the main typography, white-space: nowrap, and overflow: hidden on the parent hero container as an absolute safety net. Double check viewports 375px, 768px, 1280px, and 1920px.",
                        trickCode: "font-size: clamp(3rem, 13vw, 14rem);\nword-break: normal;\noverflow-wrap: normal;"
                      },
                      {
                        num: "02",
                        title: "Replace Absolute Coordinates with CSS Grid",
                        desc: "Absolute centering on avatars causes misaligned overlaps. Placing the content inside a standard CSS Grid solves breakpoints cleanly.",
                        promptText: "Replace the absolute-positioned avatar with clean CSS Grid lines. The hero becomes a structured grid with dedicated rows for navigation, silver display headline, centered avatar, and tagline block. Make sure the avatar spans grid rows 2 and 3 with z-index above the display header to build a clean popping layered effect.",
                        trickCode: "display: grid;\ngrid-row: 2 / span 2;\nz-index: 20;\nmargin-top: -80px;"
                      },
                      {
                        num: "03",
                        title: "Wire Content via usePortfolio() hook",
                        desc: "Hardcoding content prevents simple pivots. Reading data exclusively relative to a unified client JSON store keeps presentation code untouchable.",
                        promptText: "Aesthetic requirement: wire all section data streams directly to portfolio.json via a typed usePortfolio() hook. All copy, role taglines, social pill links, and milestones must reside in the JSON file. Presentation components must stay purely structured and untouched when data updates.",
                        trickCode: "export function usePortfolio() {\n  return portfolioData;\n}"
                      }
                    ].map((iter) => (
                      <div 
                        key={iter.num}
                        className={`p-5 rounded-2xl border relative flex flex-col lg:flex-row gap-5 justify-between transition-colors
                          ${isDark ? "bg-[#0b0c16] border-indigo-950/80" : "bg-slate-50 border-slate-205"}`}
                      >
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-pink-500 font-bold bg-pink-500/5 p-1 px-2.5 rounded border border-pink-500/10">Prompt {iter.num}</span>
                            <h4 className={`font-kanit font-black text-sm lg:text-base ${isDark ? "text-slate-200" : "text-slate-800"}`}>{iter.title}</h4>
                          </div>
                          <p className={`text-[11.5px] leading-relaxed font-light ${isDark ? "text-slate-400" : "text-slate-610"}`}>{iter.desc}</p>
                          
                          <div className="pt-2">
                            <label className="text-[8.5px] font-mono text-slate-500 uppercase block mb-1">Copyable Iteration Prompt</label>
                            <div className="relative font-mono text-[10.5px] leading-relaxed bg-zinc-950 text-slate-300 p-3 rounded-xl border border-indigo-950/70 select-text pr-10">
                              {iter.promptText}
                              <button 
                                onClick={() => copyToClipboard(iter.promptText, `iterPrompt-${iter.num}`)}
                                className="absolute top-2.5 right-2.5 p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-slate-400 hover:text-white transition-all cursor-pointer"
                                title="Copy prompt text"
                              >
                                {copiedKey === `iterPrompt-${iter.num}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className={`p-4 rounded-xl border flex flex-col justify-between font-mono text-[10.5px] lg:w-[220px] shrink-0
                          ${isDark ? "bg-zinc-950/60 border-indigo-950" : "bg-slate-100 border-slate-200"}`}
                        >
                          <div>
                            <span className="text-[8.5px] text-pink-500 block uppercase font-bold mb-1.5 font-mono">Precision trick</span>
                            <pre className="text-slate-400 font-mono text-[9px] leading-normal">{iter.trickCode}</pre>
                          </div>
                          <div className={`text-[8.5px] mt-2 pt-2 border-t text-slate-500 uppercase flex items-center justify-between
                            ${isDark ? "border-indigo-950/40" : "border-slate-250"}`}
                          >
                            <span>Status: clean map</span>
                            <span>v1.2</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PAGE 5: THE DATA SCHEMA */}
              {activeTab === "data" && (
                <div className="space-y-4">
                  <div>
                    <h3 className={`font-kanit font-black text-xl lg:text-2xl tracking-normal flex items-center justify-between
                      ${isDark ? "text-slate-100" : "text-slate-900"}`}
                    >
                      <span>05 — The Data Layer (portfolio.json Schema)</span>
                      <button 
                        onClick={() => copyToClipboard(dataLayerJsonStructure, "dataSchemaJson")}
                        className="p-1 px-3.5 rounded-lg text-xs bg-gradient-to-r from-purple-600 to-pink-500 text-white font-mono font-bold tracking-wider hover:scale-[1.01] flex items-center gap-1 cursor-pointer transition-transform duration-205 active:scale-95 shadow"
                      >
                        {copiedKey === "dataSchemaJson" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === "dataSchemaJson" ? "Copied json!" : "Copy complete JSON"}</span>
                      </button>
                    </h3>
                    <p className={`text-xs mt-1.5 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Adhering to Page 8 of the prompt guide, storing your entire content schema in <code className="p-0.5 bg-indigo-950/40 rounded font-mono text-[10px]">portfolio.json</code> keeps components untouched when updating careers or adding highlights.
                    </p>
                  </div>

                  {/* Interactive Schema Block */}
                  <div className="flex-1 flex flex-col justify-between font-mono text-[11px] leading-relaxed select-text bg-[#07080f] border border-indigo-950/70 rounded-2xl overflow-hidden min-h-[300px]">
                    <div className="bg-[#0b0c10] p-2.5 px-4 flex items-center justify-between border-b border-indigo-950">
                      <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-pink-500" /> src / data / portfolio.json
                      </span>
                      <div className="flex items-center gap-1 bg-indigo-950/40 p-1 px-2.5 rounded border border-indigo-500/10 text-[9px] text-[#38bdf8]">
                        <span>Format: strict JSON compliant</span>
                      </div>
                    </div>

                    <pre className="p-4 overflow-y-auto max-h-[340px] text-emerald-400 text-[10.5px] leading-normal font-mono bg-zinc-950 focus:outline-none">
                      {dataLayerJsonStructure}
                    </pre>

                    <div className="bg-zinc-950 p-3 px-4 border-t border-indigo-950/50 flex justify-between items-center text-[9px] text-slate-500 uppercase">
                      <span>Decoupled architecture: 100% compliant</span>
                      <span>UTF-8 coding map</span>
                    </div>
                  </div>
                </div>
              )}

              {/* PAGE 6: WHAT DIDN'T WORK */}
              {activeTab === "failures" && (
                <div className="space-y-6">
                  <div>
                    <h3 className={`font-kanit font-black text-xl lg:text-2xl tracking-normal flex items-center gap-1.5
                      ${isDark ? "text-slate-100" : "text-slate-900"}`}
                    >
                      <span>06 — What Didn't Work Playbook (Avoid these 3 Pitfalls)</span>
                    </h3>
                    <p className={`text-xs mt-1.5 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Arvind's honesty logs warn you against hours of wasted code-loop efforts. Expand each category below to save critical dev-time:
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {[
                      {
                        num: "01",
                        title: "Warning: Attempting to Vectorize a photorealistic 3D Portrait directly into SVG lines",
                        effect: "The auto-tracer compiles 4,244+ individual paths. Every minor skin shadow, chin gradient, and highlight compiles to its own path coordinate block.",
                        reason: "Because paths are dense and fragmented, LLM model agents cannot restructure, center, or group them cleanly into independent assets (e.g. they can't tell which paths are right-eye Pupils vs. neck-throat collar shadows).",
                        fix: "Skip auto-tracing realistic avatars. Use a stylized, layered, flat vector illustration map, OR host a cleanly masked transparent PNG and use standard CSS filters/parallax maps for cursor rotations."
                      },
                      {
                        num: "02",
                        title: "Warning: Requesting models to 'Redesign' a generic 3D designer template directly",
                        effect: "The output code keeps lingering 3D references, mismatched variables, and irrelevant assets smuggled deep inside the components. It slows production by hours.",
                        reason: "Negotiating with misaligned initial foundations causes models to patch instead of craft. It's too complex to purge references cleanly while maintaining logic structures.",
                        fix: "Discard the template entirely. Always trigger a clean, fresh bootstrap command with a structured, strict instructions file first (JSON schema first). Writing a clean scaffold is infinitely faster."
                      },
                      {
                        num: "03",
                        title: "Warning: Skipping staged-delivery guidelines and letting the AI dump 800+ lines in one request",
                        effect: "You catch layout bugs, mismatched import routes, and incorrect state definitions too late. You waste hours debugging nested scope errors.",
                        reason: "Long prompt loops overload context, letting models make hidden assumptions. They skip modular code splits, causing cuts and file timeouts.",
                        fix: "At the end of every comprehensive directive, enforce staged validation: 'Generate the primary JSON files and components hooks first. Confirm validation runs green with me before compiling the outer UI rows.'"
                      }
                    ].map((fail) => (
                      <div 
                        key={fail.num}
                        className={`p-5 rounded-2xl border transition-all hover:scale-[1.005]
                          ${isDark ? "bg-[#0b0c16]/90 border-red-500/10 hover:border-red-500/20" : "bg-red-50/15 border-red-200"}`}
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-2 rounded-xl bg-red-500/10 text-red-500 shrink-0 text-xs font-mono font-black">
                            {fail.num}
                          </div>
                          <div className="space-y-3 flex-1">
                            <h4 className={`font-kanit font-black text-sm lg:text-base text-red-500 leading-tight`}>{fail.title}</h4>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className={`p-3.5 rounded-xl border text-[11px] leading-relaxed
                                ${isDark ? "bg-red-950/10 border-red-950/40 text-red-300" : "bg-red-50 border-red-150 text-red-800"}`}
                              >
                                <span className="text-[9px] font-mono uppercase text-red-550 block font-bold mb-1">Impact &amp; Mismatch reasons</span>
                                <p className="font-light mb-1.5">{fail.effect}</p>
                                <p className="font-mono text-[10px] leading-normal text-slate-500">{fail.reason}</p>
                              </div>
                              <div className={`p-3.5 rounded-xl border text-[11px] leading-relaxed
                                ${isDark ? "bg-emerald-950/10 border-emerald-950/40 text-emerald-305" : "bg-emerald-50 border-emerald-150 text-emerald-800"}`}
                              >
                                <span className="text-[9px] font-mono uppercase text-emerald-555 block font-bold mb-1">Correct Elegant Workaround</span>
                                <p className="font-sans font-light">{fail.fix}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>

          {/* Prompt guide bottom citation block */}
          <div className={`pt-4 mt-6 border-t flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono leading-relaxed gap-4
            ${isDark ? "border-indigo-950/40" : "border-slate-150"}`}
          >
            <div className="flex items-center gap-1.5 text-slate-500">
              <span className={`w-2 h-2 rounded-full ${isDark ? "bg-pink-500" : "bg-pink-600 animate-pulse"}`} />
              <span>Prompt guide templates fully mapped</span>
            </div>
            <div className={`font-light ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Adopted by <span className="font-bold underline text-indigo-500">Ameer's Portfolio Studio</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
