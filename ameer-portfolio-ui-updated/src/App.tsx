import React, { useState } from "react";
import { 
  Terminal, User, Mail, Globe, Sparkles, Code2, Database, Network, 
  Linkedin, Github, ArrowRight, BookOpen, Layers, PhoneCall, Check, Cpu,
  Award, MapPin, ChevronRight, Briefcase, Calendar, Star, HelpCircle,
  Sun, Moon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SKILLS, EXPERIENCE_HISTORY, EDUCATION } from "./data";
import AiTwin from "./components/AiTwin";
import FeeonGrowonSim from "./components/FeeonGrowonSim";
import IntakeQuoteCalculator from "./components/IntakeQuoteCalculator";
import AiPortfolioPromptGuide from "./components/AiPortfolioPromptGuide";
import JumpingName from "./components/JumpingName";
import ServicesSection from "./components/ServicesSection";
import MetricsSection from "./components/MetricsSection";
import ProjectShowcase from "./components/ProjectShowcase";
import Testimonials from "./components/Testimonials";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeTab, setActiveTab] = useState<"all" | "frontend" | "backend" | "database" | "cloud-devops" | "etl-data">("all");
  const [selectedExp, setSelectedExp] = useState<number | null>(0);

  // Mouse tilt tracking states for target cards
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setMousePos({ x, y });
  };

  // Global spotlight cursor interaction tracking
  const [heroMouse, setHeroMouse] = useState({ x: -500, y: -500 });
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHeroMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  // Screen scroll position state for deep creative background parallax elements
  const [scrollY, setScrollY] = useState(0);
  React.useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredSkills = activeTab === "all" 
    ? SKILLS 
    : SKILLS.filter(skill => skill.category === activeTab);

  // Smooth scroll helper
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isDark = theme === "dark";

  return (
    <div 
      onMouseMove={handleHeroMouseMove}
      onMouseEnter={() => setIsHeroHovered(true)}
      onMouseLeave={() => setIsHeroHovered(false)}
      className={`min-h-screen selection:bg-cyan-500/30 overflow-x-hidden font-sans relative transition-all duration-350
        ${isDark ? "bg-[#07080f] text-slate-200 dark-grid" : "bg-slate-50 text-slate-800 light-grid"}`}
    >
      
      {/* GLOBAL MOUSE FOLLOW SPOTLIGHT OR HOVER BACKGROUND */}
      <div 
        className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
        style={{
          background: isHeroHovered 
            ? isDark 
              ? `radial-gradient(circle 420px at ${heroMouse.x}px ${heroMouse.y}px, rgba(99, 102, 241, 0.065) 0%, rgba(0, 242, 254, 0.02) 50%, transparent 100%)`
              : `radial-gradient(circle 420px at ${heroMouse.x}px ${heroMouse.y}px, rgba(236, 72, 153, 0.07) 0%, rgba(99, 102, 241, 0.06) 50%, rgba(251, 191, 36, 0.015) 80%, transparent 100%)`
            : "none",
        }}
      />
      
      {/* BACKGROUND EFFECTS */}
      {isDark ? (
        <>
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
          <div className="absolute top-[1200px] right-1/4 w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute top-[2600px] left-1/3 w-[600px] h-[600px] bg-cyan-400/5 rounded-full blur-[160px] pointer-events-none animate-pulse-slow" />
          <div className="absolute bottom-40 right-10 w-[350px] h-[350px] bg-pink-500/5 rounded-full blur-[120px] pointer-events-none" />
        </>
      ) : (
        <>
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-100/40 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-[1250px] right-1/4 w-[450px] h-[450px] bg-purple-100/30 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-40 right-10 w-[350px] h-[350px] bg-cyan-100/30 rounded-full blur-[120px] pointer-events-none" />
        </>
      )}

      {/* CREATIVE SCROLL DRIVEN MOVING BACKGROUND OVERLAYS */}
      <div className="absolute inset-x-0 top-0 bottom-0 overflow-hidden pointer-events-none select-none z-10">
        <motion.div 
          className={`absolute top-[400px] left-[5%] w-28 h-28 rounded-full blur-[0.5px] font-mono text-[9px] px-3 py-4 flex flex-col items-center justify-center border font-bold pointer-events-auto cursor-pointer shadow-lg select-all transition-all duration-300
            ${isDark ? "bg-slate-900/50 border-cyan-500/30 text-cyan-400 shadow-cyan-950/20" : "bg-white/80 border-cyan-200 text-cyan-600 shadow-cyan-100/30"}`}
          style={{ y: scrollY * -0.15 }}
          animate={{ x: [0, 8, -8, 0] }}
          whileHover={{ scale: 1.25, rotate: 15, y: scrollY * -0.15 - 15 }}
          transition={{ 
            x: { repeat: Infinity, duration: 12, ease: "easeInOut" },
            scale: { type: "spring", stiffness: 300, damping: 10 }
          }}
        >
          <span className="text-[18px] mb-1 animate-bounce" style={{ animationDuration: '3s' }}>⚛️</span>
          <span>{"<React />"}</span>
        </motion.div>

        <motion.div 
          className={`absolute top-[800px] right-[5%] w-34 h-34 rounded-full blur-[0.5px] font-mono text-[9px] px-3 py-4 flex flex-col items-center justify-center border font-bold pointer-events-auto cursor-pointer shadow-lg select-all transition-all duration-300
            ${isDark ? "bg-slate-900/50 border-purple-500/30 text-purple-300 shadow-purple-950/20" : "bg-white/80 border-purple-200 text-purple-700 shadow-purple-100/30"}`}
          style={{ y: scrollY * -0.25 }}
          animate={{ x: [0, -12, 12, 0] }}
          whileHover={{ scale: 1.25, rotate: -15, y: scrollY * -0.25 - 15 }}
          transition={{ 
            x: { repeat: Infinity, duration: 16, ease: "easeInOut" },
            scale: { type: "spring", stiffness: 300, damping: 10 }
          }}
        >
          <span className="text-[18px] mb-1 animate-pulse">🍃</span>
          <span>{"{ MongoDB }"}</span>
        </motion.div>

        <motion.div 
          className={`absolute top-[1400px] left-[3%] w-32 h-32 rounded-3xl blur-[0.5px] font-mono text-[9px] px-3 py-4 flex flex-col items-center justify-center border font-bold pointer-events-auto cursor-pointer shadow-lg select-all transition-all duration-300
            ${isDark ? "bg-slate-900/50 border-emerald-500/30 text-emerald-300 shadow-emerald-900/20" : "bg-white/80 border-emerald-200 text-emerald-700 shadow-emerald-100/30"}`}
          style={{ y: scrollY * -0.1 }}
          animate={{ rotate: [0, 90, 180, 270, 360] }}
          whileHover={{ scale: 1.22, y: scrollY * -0.1 - 15 }}
          transition={{ 
            rotate: { repeat: Infinity, duration: 24, ease: "linear" },
            scale: { type: "spring", stiffness: 300, damping: 10 }
          }}
        >
          <span className="text-[18px] mb-1">🛡️</span>
          <span>{"105% Sync"}</span>
        </motion.div>

        <motion.div 
          className={`absolute top-[1950px] right-[4%] w-30 h-30 rounded-full blur-[0.5px] font-mono text-[9px] px-3 py-4 flex flex-col items-center justify-center border font-bold pointer-events-auto cursor-pointer shadow-lg select-all transition-all duration-300
            ${isDark ? "bg-slate-900/50 border-pink-500/30 text-pink-300 shadow-pink-900/20" : "bg-white/80 border-pink-200 text-pink-600 shadow-pink-100/30"}`}
          style={{ y: scrollY * -0.2 }}
          animate={{ scale: [0.93, 1.07, 0.93] }}
          whileHover={{ scale: 1.25, rotate: 10, y: scrollY * -0.2 - 15 }}
          transition={{ 
            scale: { repeat: Infinity, duration: 8, ease: "easeInOut" },
            scaleHover: { type: "spring", stiffness: 300, damping: 10 }
          }}
        >
          <span className="text-[18px] mb-1">📊</span>
          <span>{"ExcelJS Sync"}</span>
        </motion.div>
      </div>

      {/* FIXED HEADER */}
      <header className={`sticky top-0 z-50 backdrop-blur-md p-4 transition-all duration-300 border-b
        ${isDark 
          ? "bg-[#07080f]/85 border-indigo-950/50 text-slate-100" 
          : "bg-white/85 border-slate-200/80 text-slate-800 shadow-sm"}`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center gap-2.5 group cursor-pointer" onClick={() => scrollToId("hero")}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/15">
              <Code2 className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <span className={`font-display font-black text-sm tracking-widest block transition-colors ${isDark ? "text-slate-100" : "text-slate-900"}`}>AMEER.DEV</span>
              <span className="text-[9px] font-mono text-cyan-500 tracking-wider font-bold">FULL-STACK ARCHITECT</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs font-mono tracking-wider">
            <button onClick={() => scrollToId("summary")} className={`transition-colors cursor-pointer ${isDark ? "text-slate-400 hover:text-slate-100" : "text-slate-600 hover:text-slate-900 font-medium"}`}>Summary</button>
            <button onClick={() => scrollToId("simulations")} className={`transition-colors cursor-pointer ${isDark ? "text-slate-400 hover:text-slate-100" : "text-slate-600 hover:text-slate-900 font-medium"}`}>Case Studies</button>
            <button onClick={() => scrollToId("skills")} className={`transition-colors cursor-pointer ${isDark ? "text-slate-400 hover:text-slate-100" : "text-slate-600 hover:text-slate-900 font-medium"}`}>Tech Stack</button>
            <button onClick={() => scrollToId("estimates")} className={`transition-colors cursor-pointer ${isDark ? "text-slate-400 hover:text-slate-100" : "text-slate-600 hover:text-slate-900 font-medium"}`}>Intake Estimator</button>
            <button onClick={() => scrollToId("prompt-guide")} className={`transition-colors cursor-pointer ${isDark ? "text-[#a78bfa] hover:text-pink-400" : "text-indigo-600 hover:text-indigo-850 font-bold"} flex items-center gap-1`}>
              <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
              <span>Prompt Guide</span>
            </button>
            <button onClick={() => scrollToId("experience")} className={`transition-colors cursor-pointer ${isDark ? "text-slate-400 hover:text-slate-100" : "text-slate-600 hover:text-slate-900 font-medium"}`}>Timeline</button>
          </nav>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all cursor-pointer shadow-md
                ${isDark 
                  ? "bg-indigo-950/45 hover:bg-indigo-900/40 border-indigo-900/50 text-slate-350" 
                  : "bg-slate-100 hover:bg-slate-200 border-slate-250 text-slate-700"}`}
              title={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
              id="theme-toggler"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-700" />}
            </button>

            <button 
              onClick={() => scrollToId("chatbot")}
              className={`text-[11px] font-mono font-bold tracking-wider px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5
                ${isDark
                  ? "bg-indigo-950/45 hover:bg-indigo-900/30 text-indigo-300 hover:text-cyan-300 border border-indigo-900/50"
                  : "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200"}`}
            >
              <Terminal className="w-3.5 h-3.5 animate-pulse" />
              <span>AI Twin</span>
            </button>
            
            <a 
              href="https://wa.me/8508207028"
              target="_blank"
              referrerPolicy="no-referrer"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-[11px] font-mono tracking-wider px-3.5 py-1.5 rounded-xl transition-all hover:scale-[1.02] flex items-center gap-1 cursor-pointer shadow-md shadow-cyan-500/10"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Hire Me</span>
            </a>
          </div>

        </div>
      </header>

      {/* HERO SECTION / SUMMARY */}
      <section id="hero" className="max-w-7xl mx-auto px-4 py-8 lg:py-16 xl:py-20 space-y-12">
        
        {/* BIG CREATIVE ANIMATED MOVING NAME CARD (FULL WIDTH HERO BANNER) */}
        <div 
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            setIsHovered(false);
            setMousePos({ x: 0, y: 0 });
          }}
          onMouseEnter={() => setIsHovered(true)}
          className="relative p-6 sm:p-10 md:p-12 rounded-3xl overflow-hidden transition-all duration-300 border backdrop-blur-xl group cursor-default"
          style={{
            transform: `perspective(1000px) rotateY(${mousePos.x * 6}deg) rotateX(${-mousePos.y * 6}deg) scale(${isHovered ? 1.01 : 1})`,
            transition: isHovered ? "none" : "all 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
            borderColor: isDark ? "rgba(99, 102, 241, 0.3)" : "rgba(99, 102, 241, 0.18)",
            background: isDark 
              ? "linear-gradient(135deg, rgba(13, 14, 28, 0.75) 0%, rgba(5, 6, 12, 0.85) 100%)"
              : "linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(243, 245, 253, 0.85) 100%)",
            boxShadow: isDark 
              ? "0 30px 60px -15px rgba(0,0,0,0.6), inset 0 1px 0 0 rgba(255,255,255,0.06)"
              : "0 30px 60px -15px rgba(99, 102, 241, 0.08), inset 0 1px 0 0 rgba(255,255,255,0.7)",
          }}
        >
          {/* Glossy light pointer shine effect */}
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-100"
            style={{
              background: `radial-gradient(circle 320px at ${(mousePos.x + 0.5) * 100}% ${(mousePos.y + 0.5) * 100}%, ${isDark ? "rgba(0,242,254,0.18)" : "rgba(99,102,241,0.08)"} 0%, transparent 100%)`
            }}
          />
          
          {/* Interactive database grid matrix decoder decor */}
          <div className={`absolute top-4 right-6 opacity-[0.08] font-mono text-[9px] pointer-events-none select-none overflow-hidden h-[90%] leading-normal hidden md:block ${isDark ? "text-cyan-400" : "text-indigo-600"}`}>
            {"db.receipts.find({ deleted: false, summary: true })"}<br />
            {"aggregation: [ { $sort: { _id: -1 } } ]"}<br />
            {"security: double-verification applied"}<br />
            {"ExcelJS/SheetJS multicolumn preserved"}<br />
            {"MUI DataGrid selection listener: OK"}
          </div>

          <div className="relative z-10 flex flex-col justify-between h-full space-y-8">
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-mono tracking-widest font-extrabold flex items-center gap-1.5 px-3 py-1.5 rounded-full
                ${isDark ? "bg-[#0c1530] text-cyan-300 border border-cyan-500/10" : "bg-indigo-50 text-indigo-700 border border-indigo-150"}`}
              >
                <Cpu className="w-3.5 h-3.5 animate-spin text-pink-500" style={{ animationDuration: '4s' }} />
                <span>CREATIVE PORTFOLIO v3.0</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-500 font-bold tracking-widest uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>ACTIVE FULL-STACK DEVELOPER</span>
              </span>
            </div>

            <div>
              <h2 className={`text-xs md:text-sm font-mono ${isDark ? "text-indigo-405" : "text-indigo-600"} font-black uppercase tracking-[0.25em] mb-2`}>
                Freelance Web &amp; Mobile Architect
              </h2>
              <div className="overflow-visible select-none py-2">
                <JumpingName isDark={isDark} />
              </div>
              <p className={`text-xs sm:text-sm font-mono mt-3 ${isDark ? "text-slate-400" : "text-slate-600"} tracking-wide max-w-2xl leading-relaxed`}>
                 Bangalore, India · Rebuilding secure financial ecosystems, synchronizing class nodes, and coding high-fidelity interfaces.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-indigo-500/10 text-[9.5px] font-mono">
              <span className={`px-2.5 py-1 rounded-lg border ${isDark ? "bg-slate-900/60 border-cyan-500/20 text-cyan-300" : "bg-white border-slate-200 text-slate-700 font-bold"}`}>
                MongoDB Native driver
              </span>
              <span className={`px-2.5 py-1 rounded-lg border ${isDark ? "bg-slate-900/60 border-pink-500/20 text-pink-300" : "bg-white border-slate-200 text-slate-700 font-bold"}`}>
                React Native
              </span>
              <span className={`px-2.5 py-1 rounded-lg border ${isDark ? "bg-slate-900/60 border-purple-500/20 text-purple-300" : "bg-white border-slate-200 text-slate-700 font-bold"}`}>
                Express.js
              </span>
              <span className={`px-2.5 py-1 rounded-lg border ${isDark ? "bg-slate-900/60 border-emerald-500/20 text-emerald-300" : "bg-white border-slate-200 text-slate-700 font-bold"}`}>
                Kubernetes &amp; GKE
              </span>
            </div>
          </div>
        </div>

        {/* Dual columns content segment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left hero columns info */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className={`inline-flex items-center gap-2 border rounded-full px-3.5 py-1.5 text-xs font-mono transition-all
              ${isDark 
                ? "bg-indigo-950/30 border-indigo-500/20 text-indigo-300" 
                : "bg-indigo-50 border-indigo-150 text-indigo-700"}`}
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-500 animate-spin" />
              <span>Available for Remote Freelance Projects &amp; Contract Work</span>
            </div>
          
          <h1 className={`font-display font-black text-4xl sm:text-5xl xl:text-6xl tracking-tight leading-[1.05] transition-colors
            ${isDark ? "text-slate-100" : "text-slate-900"}`}
          >
            Supercharging Ecosystem integrity. <br />
            <span className="bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 text-transparent bg-clip-text">
              Zero-Loss Code Crafts.
            </span>
          </h1>

          {/* Core Professional Summary Paragraph Highlight */}
          <div id="summary" className={`p-5 rounded-2xl relative overflow-hidden group border transition-all duration-300
            ${isDark 
              ? "bg-indigo-950/15 border-indigo-900/40 text-slate-300" 
              : "bg-indigo-50/50 border-indigo-200/60 text-slate-705 shadow-sm"}`}
          >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-cyan-400 via-indigo-600 to-purple-600" />
            <span className="text-[10px] font-mono text-cyan-500 block mb-2 uppercase tracking-widest font-bold">CORE PROVEN CONTRIBUTIONS</span>
            <p className="text-sm leading-relaxed font-sans font-light">
              As a Full-Stack Developer for the <strong className={`${isDark ? "text-white" : "text-slate-900"} font-medium`}>Feeon and Growon School Management Ecosystem</strong>, I led the end-to-end development of a secure, role-based database backup and restore architecture, ensuring 100% data integrity through optimized native MongoDB queries and robust transaction fallbacks. I spearheaded a comprehensive UI/UX modernization across the platform, redesigning the Student Profile, Transportation, and core Financial modules (Income, Expense, Fee Collection) with responsive layouts, advanced data filtering, and optimized component structures. Furthermore, I resolved critical data synchronization anomalies via refined aggregation pipelines and overhauled the backend reporting engine to generate highly customized, multi-sheet financial Excel exports, significantly enhancing administrative efficiency and operational visibility for school management.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-1">
            <button
              onClick={() => scrollToId("simulations")}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs font-mono tracking-widest py-3 Lg:py-4 px-6 rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-600/10 flex items-center gap-2 hover:scale-[1.01]"
            >
              <span>EXPLORE INTERACTIVE CASE STUDIES</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToId("estimates")}
              className={`font-semibold text-xs font-mono tracking-widest py-3 px-6 rounded-xl border transition-all cursor-pointer flex items-center gap-2
                ${isDark 
                  ? "bg-[#0b0c11] hover:bg-indigo-950/25 text-slate-300 hover:text-white border-indigo-950 hover:border-indigo-500/30" 
                  : "bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-200"}`}
            >
              <span>INQUIRY PRICING</span>
              <Briefcase className="w-4 h-4" />
            </button>
          </div>

          {/* Social connections badge grids */}
          <div className={`pt-4 border-t flex flex-wrap gap-x-6 gap-y-3 transition-colors ${isDark ? "border-indigo-950/45" : "border-slate-200"}`}>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-cyan-500" />
              <span>Coimbatore · Bangalore · Chennai</span>
            </div>
            <a 
              href="mailto:ameersha2598@gmail.com" 
              className={`flex items-center gap-2 text-xs transition-colors ${isDark ? "text-indigo-450 hover:text-cyan-400" : "text-indigo-600 hover:text-indigo-805 font-medium"}`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>ameersha2598@gmail.com</span>
            </a>
            <a 
              href="tel:+918508207028" 
              className={`flex items-center gap-2 text-xs transition-colors ${isDark ? "text-indigo-450 hover:text-cyan-400" : "text-indigo-600 hover:text-indigo-805 font-medium"}`}
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>+91 8508207028</span>
            </a>
          </div>
        </div>

        {/* Right creative design profile card! */}
        <div className={`lg:col-span-5 relative w-full rounded-3xl border p-6 shadow-2xl transition-all duration-300 flex flex-col justify-between h-auto gap-5
          ${isDark 
            ? "bg-gradient-to-b from-[#0f1124] to-[#060710] border-indigo-950 text-slate-100" 
            : "bg-white border-slate-205/90 shadow-indigo-500/5 text-slate-850"}`}
        >
          {/* Cyber accents decorative decals */}
          <div className={`absolute top-0 right-0 w-20 h-20 rounded-bl-[80px] border-b border-l pointer-events-none transition-colors
            ${isDark ? "bg-cyan-400/5 border-cyan-400/10" : "bg-cyan-50/20 border-cyan-200/20"}`} />
          <div className={`absolute bottom-0 left-0 w-20 h-20 rounded-tr-[80px] border-t border-r pointer-events-none transition-colors
            ${isDark ? "bg-purple-500/5 border-purple-500/10" : "bg-purple-50/20 border-purple-200/20"}`} />
          
          <div className="space-y-4 relative">
            <div className="flex items-center justify-between">
              <span className={`text-[9px] font-mono uppercase tracking-widest font-bold flex items-center gap-1.5
                ${isDark ? "text-cyan-400" : "text-cyan-600"}`}
              >
                <Cpu className={`w-3.5 h-3.5 ${isDark ? "text-cyan-400" : "text-cyan-600"} animate-pulse`} /> Ameer's Live Hub
              </span>
              <div className="flex items-center gap-1.5 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-md shadow-emerald-500/30 animate-pulse" />
                <span className="text-[8px] font-mono text-emerald-600 uppercase font-bold">online</span>
              </div>
            </div>

            {/* Simulated Avatar Visual Core using vector SVG custom rendering */}
            <div className="py-2.5 flex justify-center">
              <div className="relative w-36 h-36 rounded-full p-[2.5px] bg-gradient-to-tr from-cyan-400 via-indigo-600 to-purple-600 shadow-xl shadow-indigo-500/10 hover:scale-105 active:scale-95 transition-transform duration-300">
                <div className={`w-full h-full rounded-full overflow-hidden flex items-center justify-center relative
                  ${isDark ? "bg-[#07080f]" : "bg-slate-100"}`}
                >
                  {/* Highly responsive beautiful profile SVG avatar */}
                  <svg viewBox="0 0 100 100" className="w-full h-full object-cover">
                    <defs>
                      <linearGradient id="hairPrf" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#08080f" />
                        <stop offset="100%" stopColor="#1b1525" />
                      </linearGradient>
                      <linearGradient id="skinPrf" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#e5aa81" />
                        <stop offset="100%" stopColor="#c28b61" />
                      </linearGradient>
                      <linearGradient id="suitPrf" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1a1e35" />
                        <stop offset="100%" stopColor="#0a0c18" />
                      </linearGradient>
                      <linearGradient id="shirtPrf" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#6366f1" />
                      </linearGradient>
                      <linearGradient id="glowPrf" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#4facfe" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>
                    
                    {/* Ring aura backdrop */}
                    <circle cx="50" cy="50" r="47" fill="none" stroke="url(#glowPrf)" strokeWidth="3" />
                    
                    {/* Upper back jacket collar */}
                    <path d="M 33 80 L 67 80 L 59 73 L 41 73 Z" fill="url(#suitPrf)" />
                    
                    {/* Body shoulders */}
                    <path d="M 18 100 C 18 78, 28 70, 50 70 C 72 70, 82 78, 82 100 Z" fill="url(#suitPrf)" />
                    
                    {/* Teal shirt inner */}
                    <path d="M 38 70 L 62 70 L 50 85 Z" fill="url(#shirtPrf)" />
                    
                    {/* Neck */}
                    <path d="M 42 58 L 58 58 L 55 72 L 45 72 Z" fill="url(#skinPrf)" />
                    
                    {/* Head shape */}
                    <path d="M 31 38 C 31 23, 69 23, 69 38 C 69 55, 31 55, 31 38" fill="url(#skinPrf)" />
                    <path d="M 31 42 C 31 56, 69 56, 69 42 C 69 52, 31 52, 31 42" fill="url(#skinPrf)" />

                    {/* Styled thick Indian black hair bangs */}
                    <path d="M 29 38 C 27 30, 33 14, 50 12 C 67 14, 73 30, 71 38 C 68 26, 61 20, 50 20 C 39 20, 32 26, 29 38 Z" fill="url(#hairPrf)" />
                    <path d="M 33 30 Q 39 16 45 20 Q 41 26 37 30 Z" fill="url(#hairPrf)" />
                    <path d="M 44 20 Q 51 12 57 18 Q 51 24 47 22 Z" fill="url(#hairPrf)" />
                    <path d="M 53 16 Q 62 16 63 26 Q 57 24 55 20 Z" fill="url(#hairPrf)" />

                    {/* Well groomed designer stubble */}
                    <path d="M 31 42 C 31 56, 69 56, 69 42 C 65 60, 35 60, 31 42 Z" fill="url(#hairPrf)" opacity="0.8" />

                    {/* Ears */}
                    <circle cx="30" cy="43" r="3" fill="url(#skinPrf)" />
                    <circle cx="70" cy="43" r="3" fill="url(#skinPrf)" />

                    {/* Deep warm eyes */}
                    <ellipse cx="42" cy="41" rx="2.5" ry="1.5" fill="#0f111a" />
                    <ellipse cx="58" cy="41" rx="2.5" ry="1.5" fill="#0f111a" />
                    <circle cx="42.5" cy="40.5" r="0.6" fill="#ffffff" />
                    <circle cx="58.5" cy="40.5" r="0.6" fill="#ffffff" />
                    
                    {/* Distinctly trim black eyebrows */}
                    <path d="M 38 37 Q 42 35 46 38" stroke="url(#hairPrf)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    <path d="M 62 37 Q 58 35 54 38" stroke="url(#hairPrf)" strokeWidth="1.5" fill="none" strokeLinecap="round" />

                    {/* Cyber Rim glasses */}
                    <rect x="36" y="37" width="12" height="9" rx="2" fill="none" stroke="#22d3ee" strokeWidth="1.2" opacity="0.9" />
                    <rect x="52" y="37" width="12" height="9" rx="2" fill="none" stroke="#22d3ee" strokeWidth="1.2" opacity="0.9" />
                    <line x1="48" y1="41" x2="52" y2="41" stroke="#22d3ee" strokeWidth="1.2" opacity="0.9" />
                    <path d="M 38 39 L 42 43" stroke="#ffffff" strokeWidth="0.8" opacity="0.6" strokeLinecap="round" />
                    <path d="M 54 39 L 58 43" stroke="#ffffff" strokeWidth="0.8" opacity="0.6" strokeLinecap="round" />

                    {/* Friendly warm smile */}
                    <path d="M 44 50 Q 50 54 56 50" stroke="#481210" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="text-center space-y-1.5">
              <h2 className={`font-display font-black text-2xl tracking-wide transition-colors
                ${isDark ? "text-slate-100" : "text-slate-900"}`}
              >
                Ameer Shathali
              </h2>
              <p className={`text-xs font-mono uppercase tracking-wider font-bold transition-colors
                ${isDark ? "text-indigo-400" : "text-indigo-600"}`}
              >
                Full-Stack Freelance Developer
              </p>
              <p className={`text-[11px] leading-relaxed max-w-[280px] mx-auto transition-colors
                ${isDark ? "text-slate-400" : "text-slate-600"}`}
              >
                Computer Science Graduate from Coimbatore Institute of Technology (CIT) · 4+ Years Enterprise Scaling
              </p>
            </div>
          </div>

          {/* CREATIVE THEME SWITCHER WIDGET BUTTON GROUP */}
          <div className={`p-3 rounded-2xl border transition-colors
            ${isDark ? "bg-zinc-950/60 border-indigo-950/50" : "bg-slate-100/60 border-slate-200"}`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-mono uppercase tracking-wider font-bold
                ${isDark ? "text-indigo-300" : "text-slate-700"}`}
              >
                🎨 Card Theme Switcher
              </span>
              <div className={`flex p-1 rounded-xl gap-1 border
                ${isDark ? "bg-[#0b0c13] border-indigo-950/40" : "bg-white border-slate-250"}`}
              >
                <button 
                  onClick={() => setTheme("light")}
                  className={`px-3 py-1 text-[10px] font-mono rounded-lg flex items-center gap-1.5 cursor-pointer transition-all
                    ${!isDark 
                      ? "bg-cyan-500 text-slate-950 font-black shadow-sm" 
                      : "text-slate-400 hover:text-slate-200"}`}
                >
                  <Sun className="w-3 h-3" /> Light
                </button>
                <button 
                  onClick={() => setTheme("dark")}
                  className={`px-3 py-1 text-[10px] font-mono rounded-lg flex items-center gap-1.5 cursor-pointer transition-all
                    ${isDark 
                      ? "bg-indigo-600 text-white font-black shadow-sm shadow-indigo-500/25" 
                      : "text-slate-500 hover:text-slate-800"}`}
                >
                  <Moon className="w-3 h-3" /> Dark
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className={`grid grid-cols-3 gap-3 pt-4 border-t text-center p-3 rounded-2xl transition-all duration-300
            ${isDark 
              ? "border-indigo-950/60 bg-zinc-950/30" 
              : "border-slate-200 bg-slate-50 shadow-sm"}`}
          >
            <div>
              <span className={`block text-base font-black font-display tracking-tight transition-colors ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>100%</span>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Data Integrity</span>
            </div>
            <div>
              <span className={`block text-base font-black font-display tracking-tight transition-colors ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>83+</span>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Aggregations</span>
            </div>
            <div>
              <span className={`block text-base font-black font-display tracking-tight transition-colors ${isDark ? "text-pink-400" : "text-pink-600"}`}>4+ Yrs</span>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Experience</span>
            </div>
          </div>
        </div>
        </div>

      </section>

      <MetricsSection />
<ServicesSection theme={theme} />
<ProjectShowcase />
{/* CORE CASE STUDY SIMULATOR WORK */}
      <section id="simulations" className={`border-t py-16 lg:py-24 transition-colors duration-300
        ${isDark ? "bg-[#0a0b12]/50 border-indigo-950" : "bg-slate-100/50 border-slate-200"}`}
      >
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className={`text-[10px] font-mono tracking-widest uppercase p-1.5 px-3 rounded-lg border
              ${isDark 
                ? "text-indigo-400 bg-indigo-950/40 border-indigo-500/10" 
                : "text-indigo-700 bg-indigo-50 border-indigo-200"}`}
            >
              Interactive Architectural Simulations
            </span>
            <h2 className={`font-display font-black text-3xl tracking-tight transition-colors
              ${isDark ? "text-slate-100" : "text-slate-900"}`}
            >
              Test-Run Ameer's Custom Work Deliverables
            </h2>
            <p className={`text-xs sm:text-sm transition-colors ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Click toggles and run functions inside the school platform simulations to prove integrity, custom exports mapping, and seat capacity structures.
            </p>
          </div>

          <FeeonGrowonSim theme={theme} />

        </div>
      </section>

      {/* DETAILED TECH STACK SECTION */}
      <section id="skills" className={`border-t py-16 lg:py-24 transition-colors duration-300 ${isDark ? "border-indigo-950" : "border-slate-200"}`}>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left info */}
          <div className="lg:col-span-4 space-y-5">
            <span className={`text-xs font-mono uppercase tracking-widest font-bold ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>
              Tech Stack Matrix
            </span>
            <h2 className={`font-display font-black text-3xl tracking-tight transition-colors ${isDark ? "text-slate-100" : "text-slate-900"}`}>
              A Robust Arsenal Multi-Tier Solutions
            </h2>
            <p className={`text-sm leading-relaxed transition-col ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Ameer scales databases, models aggregation loops, declutters UI tables, maps third-party microservices, and schedules ETL workers seamlessly.
            </p>

            {/* Category tabs filters */}
            <div className="flex flex-col gap-2.5 pt-4">
              {[
                { id: "all", label: "All Technologies" },
                { id: "frontend", label: "Frontend & Hybrid UI" },
                { id: "backend", label: "Backend Orchestration" },
                { id: "database", label: "Data Modeling & SQL" },
                { id: "cloud-devops", label: "Cloud Platforms & GKE" },
                { id: "etl-data", label: "ETL, Pipelines & Automations" },
              ].map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id as any)}
                  className={`px-3.5 py-2.5 rounded-xl font-mono text-left text-xs transition-all cursor-pointer flex justify-between items-center border
                    ${activeTab === category.id 
                      ? isDark 
                        ? "bg-indigo-600/15 border-indigo-500 text-slate-100 font-bold" 
                        : "bg-indigo-50 border-indigo-200 text-indigo-900 font-bold shadow-sm"
                      : isDark
                        ? "bg-[#08090f]/80 border-indigo-950 text-slate-500 hover:text-slate-300"
                        : "bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300"}`}
                >
                  <span>{category.label}</span>
                  {activeTab === category.id ? <ChevronRight className="w-4 h-4 text-cyan-500" /> : null}
                </button>
              ))}
            </div>
          </div>

          {/* Right Skills Grid cards */}
          <div className={`lg:col-span-8 p-6 lg:p-8 rounded-2xl border transition-all duration-300
            ${isDark 
              ? "bg-zinc-950/20 border-indigo-950" 
              : "bg-white border-slate-200 shadow-md"}`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.02 }}
                    className={`border p-4 rounded-xl transition-all duration-300 flex flex-col justify-between hover:scale-[1.01] hover:shadow-sm
                      ${isDark 
                        ? "bg-[#0b0c12] border-indigo-950/80 hover:border-indigo-500/30" 
                        : "bg-slate-50/70 border-slate-205 hover:border-indigo-350"}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className={`font-display font-bold text-sm ${isDark ? "text-slate-200" : "text-slate-800"}`}>{skill.name}</h3>
                        <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border font-bold
                          ${isDark 
                            ? "text-slate-400 bg-zinc-950 border-indigo-950/50" 
                            : "text-slate-600 bg-slate-100 border-slate-200"}`}
                        >
                          {skill.category}
                        </span>
                      </div>
                      <p className={`text-xs leading-relaxed font-light mb-4 ${isDark ? "text-slate-400" : "text-slate-610"}`}>{skill.description}</p>
                    </div>

                    {/* Skill standard level indicator dots */}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <span 
                          key={dot} 
                          className={`w-3 h-1.5 rounded-full transition-all duration-400
                            ${dot <= skill.level 
                              ? skill.category === "frontend" ? "bg-cyan-500 shadow-sm" 
                                : skill.category === "backend" ? "bg-indigo-500"
                                : skill.category === "database" ? "bg-purple-500"
                                : "bg-pink-500"
                              : isDark ? "bg-zinc-900" : "bg-slate-200"}`} 
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      {/* INTAKE ESTIMATOR CALCULATOR */}
      <section id="estimates" className={`border-t py-16 lg:py-24 transition-colors duration-300
        ${isDark ? "bg-[#0a0b12]/50 border-indigo-950" : "bg-slate-100/40 border-slate-200"}`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <IntakeQuoteCalculator theme={theme} />
        </div>
      </section>

      {/* COMPANION PROMPT GUIDE SECTION */}
      <section id="prompt-guide" className={`border-t py-16 lg:py-24 transition-colors duration-300
        ${isDark ? "bg-black/20 border-indigo-950" : "bg-[#f8fafc]/60 border-slate-200"}`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <AiPortfolioPromptGuide theme={theme} />
        </div>
      </section>

      {/* AI TWIN WIDGET CHATBOT */}
      <section id="chatbot" className={`border-t py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 max-w-7xl mx-auto px-4 gap-12 items-center transition-colors duration-300
        ${isDark ? "border-indigo-950" : "border-slate-200"}`}
      >
        
        {/* Chatbot details left desc */}
        <div className="lg:col-span-4 space-y-5">
          <span className={`text-xs font-mono uppercase tracking-widest font-bold ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
            Always Available Chatbot
          </span>
          <h2 className={`font-display font-black text-3xl tracking-tight leading-none transition-colors ${isDark ? "text-slate-100" : "text-slate-900"}`}>
            Query My AI Twin Recruiter Assistant
          </h2>
          <p className={`text-sm leading-relaxed transition-colors ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            Need details on rates, database designs or schedule limits instantly? Ameer's custom-engineered AI Twin runs server-side via Gemini API, answering queries with custom context guidelines.
          </p>

          <div className="space-y-4 pt-2">
            {[
              "Powered by server-safe proxy middleware",
              "100% Secure & Zero API keys in frontend logs",
              "Answers contextually mapped to the FeeON/GrowON stacks"
            ].map((bullet, idx) => (
              <div key={idx} className={`flex items-center gap-2.5 text-xs transition-colors ${isDark ? "text-slate-400" : "text-slate-655 font-medium"}`}>
                <Check className={`w-4 h-4 shrink-0 ${isDark ? "text-cyan-400" : "text-cyan-600"}`} />
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic widget right content */}
        <div className="lg:col-span-8">
          <AiTwin theme={theme} />
        </div>

      </section>

      {/* TIMELINE EXPERIENCE HISTORY SECTION */}
      <section id="experience" className={`border-t py-16 lg:py-24 transition-colors duration-300
        ${isDark ? "bg-[#0a0b12]/50 border-indigo-950" : "bg-slate-100/50 border-slate-205"}`}
      >
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-4 space-y-4">
            <span className={`text-xs font-mono uppercase tracking-widest font-bold ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>
              Career History Timeline
            </span>
            <h2 className={`font-display font-black text-3xl tracking-tight transition-colors ${isDark ? "text-slate-100" : "text-slate-900"}`}>
              An Architectural Timeline of Impact
            </h2>
            <p className={`text-sm leading-relaxed transition-colors ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Explore Ameer Shathali's past landmarks in software engineering, distributed migrations, and automated pipelines. Click any experience block to reveal key achievements.
            </p>

            <div className={`p-5 rounded-2xl border mt-6 transition-colors duration-300
              ${isDark ? "bg-zinc-950/40 border-indigo-950/80" : "bg-white border-slate-200 shadow-sm"}`}
            >
              <span className={`flex items-center gap-1.5 text-xs font-mono font-bold mb-2 ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
                <BookOpen className={`w-4 h-4 ${isDark ? "text-indigo-400" : "text-indigo-600"}`} /> ACADEMIC BASE
              </span>
              <h4 className={`font-display font-bold text-sm ${isDark ? "text-slate-200" : "text-slate-800"}`}>{EDUCATION.degree}</h4>
              <p className={`text-xs font-mono mt-1 ${isDark ? "text-slate-500" : "text-slate-600"}`}>{EDUCATION.institution} · {EDUCATION.university}</p>
              <span className={`inline-block text-[10px] font-mono px-2.5 py-0.5 rounded mt-2 border
                ${isDark 
                  ? "bg-purple-950/40 text-purple-400 border-purple-500/10" 
                  : "bg-purple-50 text-purple-700 border-purple-200"}`}
              >
                {EDUCATION.duration}
              </span>
              <ul className="mt-3.5 space-y-1.5Box">
                {EDUCATION.achievements.map((ach, idx) => (
                  <li key={idx} className={`text-xs leading-relaxed font-light flex items-start gap-1.5 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    <span className="text-purple-500 mt-1 shrink-0">•</span> {ach}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {EXPERIENCE_HISTORY.map((exp, index) => {
              const active = selectedExp === index;
              return (
                <div
                  key={index}
                  onClick={() => setSelectedExp(active ? null : index)}
                  className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer text-left relative overflow-hidden group
                    ${active 
                      ? isDark
                        ? "bg-indigo-950/15 border-indigo-500/80 shadow-lg shadow-indigo-500/5" 
                        : "bg-indigo-50/50 border-indigo-400 shadow-md"
                      : isDark
                        ? "bg-[#0b0c12]/80 border-indigo-950 hover:border-indigo-900/50" 
                        : "bg-white border-slate-200 hover:border-slate-350 hover:shadow-md"}`}
                >
                  <div className="absolute top-0 right-0 h-full w-[4px] bg-gradient-to-b from-cyan-400 to-indigo-600 transition-transform origin-top scale-y-0 group-hover:scale-y-100" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                      <span className={`text-[10px] font-mono uppercase tracking-wide block mb-1 ${isDark ? "text-cyan-400" : "text-cyan-600 font-bold"}`}>{exp.duration}</span>
                      <h3 className={`font-display font-black text-lg leading-tight flex items-center gap-2 transition-colors
                        ${isDark ? "text-slate-100" : "text-slate-900"}`}
                      >
                        {exp.company}
                        <span className="text-xs font-mono font-normal text-slate-500">({exp.location})</span>
                      </h3>
                      <p className={`text-xs font-mono font-medium mt-1 uppercase tracking-wider
                        ${isDark ? "text-indigo-300" : "text-indigo-600"}`}
                      >
                        {exp.role}
                      </p>
                    </div>
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-lg border
                      ${isDark 
                        ? "text-slate-400 bg-zinc-950/85 border-indigo-950" 
                        : "text-slate-600 bg-slate-50 border-slate-200 shadow-sm"}`}
                    >
                      {active ? "Hide Achievements [-]" : "Reveal bullet logs [+]"}
                    </span>
                  </div>

                  <p className={`text-xs mt-4 leading-relaxed max-w-2xl font-light transition-colors ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    {exp.description}
                  </p>

                  {/* Bullet achievements collapsible */}
                  <AnimatePresence>
                    {active && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className={`pt-5 mt-5 border-t space-y-3 ${isDark ? "border-indigo-950/60" : "border-slate-200"}`}>
                          <label className={`text-[10px] font-mono block uppercase tracking-widest font-bold ${isDark ? "text-indigo-400" : "text-indigo-650"}`}>
                            LANDMARKS ACCOMPLISHED
                          </label>
                          <ul className="space-y-2.5">
                            {exp.bullets.map((bullet, idx) => (
                              <li key={idx} className={`text-xs leading-relaxed font-light flex items-start gap-2.5 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                                <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${isDark ? "bg-cyan-400" : "bg-cyan-550"}`} />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FINAL SLA RECRUITER OUTLET FOOTER */}
      <footer className={`border-t py-12 transition-colors duration-300
        ${isDark ? "bg-zinc-950/80 border-indigo-950" : "bg-slate-100 border-slate-205"}`}
      >
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs">
          
          <div className="text-center md:text-left">
            <span className={`font-display font-black uppercase tracking-widest text-sm block mb-1 ${isDark ? "text-slate-200" : "text-slate-900"}`}>AMEER SHATHALI</span>
            <p className="text-[10.5px] text-slate-500 leading-relaxed font-light">
              Crafted offline-first. Safe validation models. Copyright © 2026. All rights preserved.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 items-center justify-center">
            <a 
              href="mailto:ameersha2598@gmail.com"
              className="text-slate-500 hover:text-cyan-500 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
            <a 
              href="https://github.com/ameershathali" 
              target="_blank"
              referrerPolicy="no-referrer"
              className="text-slate-500 hover:text-cyan-500 transition-colors flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a 
              href="https://www.linkedin.com/in/ameer-shathali-aa89aa158" 
              target="_blank"
              referrerPolicy="no-referrer"
              className="text-slate-500 hover:text-cyan-500 transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a 
              href="https://wa.me/918508207028"
              target="_blank"
              referrerPolicy="no-referrer"
              className="text-slate-500 hover:text-emerald-500 transition-colors flex items-center gap-1.5 font-bold"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>

        </div>
      </footer>

    </div>
  );
}
