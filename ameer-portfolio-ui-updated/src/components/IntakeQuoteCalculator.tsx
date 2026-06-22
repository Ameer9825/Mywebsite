import React, { useState, useEffect } from "react";
import { 
  Calculator, Calendar, DollarSign, Smartphone, ShieldCheck, 
  BrainCircuit, MessageSquareCode, ArrowUpRight, CheckCircle2, ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function IntakeQuoteCalculator({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const [platform, setPlatform] = useState<"web" | "mobile" | "fullstack">("fullstack");
  const [viewsCount, setViewsCount] = useState(6);
  const [dbTier, setDbTier] = useState<"none" | "local" | "cloud" | "sql-snowflake">("cloud");
  const [includeMobileCompanion, setIncludeMobileCompanion] = useState(false);
  const [includeAuth, setIncludeAuth] = useState(true);
  const [includeAi, setIncludeAi] = useState(false);

  const [costs, setCosts] = useState({ min: 1200, max: 2400 });
  const [weeks, setWeeks] = useState(3);

  // Perform dynamic calculation on any parameter changes
  useEffect(() => {
    let baseMin = 500;
    let baseWeeks = 1;

    // Platform multiplication factors
    if (platform === "web") {
      baseMin = 600;
    } else if (platform === "mobile") {
      baseMin = 1000;
      baseWeeks = 3;
    } else if (platform === "fullstack") {
      baseMin = 1200;
      baseWeeks = 4;
    }

    // View calculations
    baseMin += viewsCount * 80;
    baseWeeks += Math.ceil(viewsCount / 3);

    // Database tier additions
    if (dbTier === "local") {
      baseMin += 200;
      baseWeeks += 1;
    } else if (dbTier === "cloud") {
      baseMin += 450;
      baseWeeks += 2;
    } else if (dbTier === "sql-snowflake") {
      baseMin += 800;
      baseWeeks += 3;
    }

    // Full-stack switches
    if (includeMobileCompanion) {
      baseMin += 900;
      baseWeeks += 3;
    }
    if (includeAuth) {
      baseMin += 250;
      baseWeeks += 1;
    }
    if (includeAi) {
      baseMin += 500;
      baseWeeks += 1.5;
    }

    const maxCost = Math.round(baseMin * 1.85);

    setCosts({
      min: baseMin,
      max: maxCost
    });
    setWeeks(Math.ceil(baseWeeks));
  }, [platform, viewsCount, dbTier, includeMobileCompanion, includeAuth, includeAi]);

  // Formulate client quote URL parameters
  const getWhatsAppLink = () => {
    const textMsg = `Hi Ameer! I used the Project Quote Calculator on your portfolio. Here are my project ideas:\n\n` +
      `- Platform: ${platform.toUpperCase()}\n` +
      `- View Count: ${viewsCount} screens\n` +
      `- Database: ${dbTier.toUpperCase()}\n` +
      `- Mobile App Companion: ${includeMobileCompanion ? "Yes" : "No"}\n` +
      `- Double Auth: ${includeAuth ? "Yes" : "No"}\n` +
      `- AI Integration: ${includeAi ? "Yes" : "No"}\n\n` +
      `- Estimated Range: $${costs.min} - $${costs.max}\n` +
      `- Estimated Duration: ~${weeks} weeks\n\n` +
      `Let's coordinate a consultation call to discuss!`;
    
    return `https://wa.me/8508207028?text=${encodeURIComponent(textMsg)}`;
  };

  const isDark = theme === "dark";

  return (
    <div className={`rounded-xl border p-6 lg:p-8 shadow-2xl relative overflow-hidden transition-all duration-300
      ${isDark 
        ? "bg-[#0c0d15] border-indigo-500/20 text-slate-100" 
        : "bg-white border-slate-200 text-slate-800"}`}
    >
      {/* Decorative neon edge blur */}
      <div className="absolute top-[-20%] left-[-25%] w-72 h-72 bg-indigo-500/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-25%] w-72 h-72 bg-cyan-400/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Quote specifications controls */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold mb-2 tracking-widest uppercase">
              <Calculator className="w-4 h-4 text-cyan-400 animate-pulse" /> Estimator Node
            </div>
            <h3 className={`font-display font-black text-xl tracking-tight transition-colors
              ${isDark ? "text-slate-100" : "text-slate-900"}`}
            >
              Interactive Freelance Project Estimator
            </h3>
            <p className={`text-xs mt-1 transition-colors ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Select your required deliverables. Let our dynamic pipeline compute the technical timeline and competitive cost.
            </p>
          </div>

          {/* 1. Core Platform */}
          <div>
            <label className={`text-[11px] font-mono uppercase tracking-wider block mb-2.5 transition-colors
              ${isDark ? "text-indigo-300" : "text-indigo-800 font-bold"}`}
            >
              1. Platform Architecture
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "web", title: "Web Client", desc: "React Single Page" },
                { id: "mobile", title: "Mobile Client", desc: "React Native App" },
                { id: "fullstack", title: "Full-Stack Ecosystem", desc: "API + Web + DB" }
              ].map((plat) => (
                <button
                  key={plat.id}
                  type="button"
                  onClick={() => setPlatform(plat.id as any)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-[85px]
                    ${platform === plat.id 
                      ? isDark
                        ? "bg-indigo-600/10 border-indigo-500 text-slate-100 shadow-md shadow-indigo-500/5 font-bold"
                        : "bg-indigo-50 border-indigo-500 text-indigo-950 font-bold shadow-md shadow-indigo-500/10"
                      : isDark
                        ? "bg-[#08090f] border-indigo-950/80 text-slate-400 hover:text-slate-200"
                        : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600"}`}
                >
                  <span className="text-xs font-display leading-none block">{plat.title}</span>
                  <span className="text-[9px] font-mono text-slate-500">{plat.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Page & View counts slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className={`text-[11px] font-mono uppercase tracking-wider block transition-colors
                ${isDark ? "text-indigo-300" : "text-indigo-800 font-bold"}`}
              >
                2. Screen Density (View Sheets)
              </label>
              <span className={`text-xs font-mono font-bold p-1 px-2.5 rounded-md border transition-all
                ${isDark 
                  ? "text-cyan-400 bg-cyan-950/40 border-cyan-500/15" 
                  : "text-cyan-700 bg-cyan-50 border-cyan-200"}`}
              >
                {viewsCount} Views
              </span>
            </div>
            <input 
              type="range" 
              min={2} 
              max={25} 
              value={viewsCount}
              onChange={(e) => setViewsCount(parseInt(e.target.value))}
              className={`w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none transition-colors
                ${isDark ? "bg-zinc-900 border border-zinc-950" : "bg-slate-200 border border-slate-300"}`}
            />
            <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-1 px-1">
              <span>Simple (2 screens)</span>
              <span>Enterprise (25 screens)</span>
            </div>
          </div>

          {/* 3. Databases / Storage scale */}
          <div>
            <label className={`text-[11px] font-mono uppercase tracking-wider block mb-2.5 transition-colors
              ${isDark ? "text-indigo-300" : "text-indigo-800 font-bold"}`}
            >
              3. Cloud Database &amp; Data Warehousing Tier
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: "none", title: "Local Cache", desc: "Offline Client-store" },
                { id: "local", title: "Relational", desc: "MySQL / PostgreSQL" },
                { id: "cloud", title: "Cloud Multi", desc: "NoSQL MongoDB Cluster" },
                { id: "sql-snowflake", title: "Analyt. Lake", desc: "Snowflake/CockroachDB" }
              ].map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setDbTier(tier.id as any)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-[80px]
                    ${dbTier === tier.id 
                      ? isDark
                        ? "bg-indigo-600/10 border-indigo-500 text-slate-100 font-bold" 
                        : "bg-indigo-50 border-indigo-500 text-indigo-950 font-bold"
                      : isDark
                        ? "bg-[#08090f] border-indigo-950/80 text-slate-400 hover:text-slate-200"
                        : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-650"}`}
                >
                  <span className="text-[10px] font-display leading-none block">{tier.title}</span>
                  <span className="text-[9px] font-mono text-slate-500 inline-block leading-tight mt-1">{tier.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Add-on checklists */}
          <div>
            <label className={`text-[11px] font-mono uppercase tracking-wider block mb-2.5 transition-colors
              ${isDark ? "text-indigo-300" : "text-indigo-800 font-bold"}`}
            >
              4. Full-Stack Modules Add-ons
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                {
                  id: "companion",
                  checked: includeMobileCompanion,
                  onChange: (v: boolean) => setIncludeMobileCompanion(v),
                  icon: <Smartphone className="w-3.5 h-3.5 shrink-0" />,
                  title: "iOS & Android",
                  desc: "React Native companion"
                },
                {
                  id: "auth",
                  checked: includeAuth,
                  onChange: (v: boolean) => setIncludeAuth(v),
                  icon: <ShieldCheck className="w-3.5 h-3.5 shrink-0" />,
                  title: "Double Auth",
                  desc: "Role-based validation rules"
                },
                {
                  id: "ai",
                  checked: includeAi,
                  onChange: (v: boolean) => setIncludeAi(v),
                  icon: <BrainCircuit className="w-3.5 h-3.5 shrink-0" />,
                  title: "AI Copilot",
                  desc: "Custom Gemini Twin Bot"
                }
              ].map((item) => (
                <label
                  key={item.id}
                  className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer select-none transition-all
                    ${item.checked 
                      ? isDark
                        ? "bg-indigo-600/10 border-indigo-500 text-slate-200 font-bold"
                        : "bg-indigo-50 border-indigo-500 text-indigo-900 font-bold" 
                      : isDark
                        ? "bg-[#08090f] border-indigo-950/80 text-slate-500 hover:text-slate-300"
                        : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600"}`}
                >
                  <input 
                    type="checkbox"
                    checked={item.checked}
                    onChange={(e) => item.onChange(e.target.checked)}
                    className="rounded text-indigo-500 bg-zinc-950 border-indigo-950 w-4 h-4 cursor-pointer"
                  />
                  <div className="text-left font-sans">
                    <span className="text-xs font-semibold block flex items-center gap-1">
                      {item.icon} {item.title}
                    </span>
                    <span className="text-[8px] font-mono block text-slate-500 mt-0.5">{item.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Real-time estimate outputs & WhatsApp Book cta */}
        <div className={`lg:col-span-5 h-full flex flex-col justify-between p-6 rounded-xl border transition-all
          ${isDark 
            ? "bg-zinc-950/40 border-indigo-950" 
            : "bg-slate-50 border-slate-250 shadow-md"}`}
        >
          
          <div className="space-y-6">
            <h4 className={`font-display font-bold text-sm tracking-wider uppercase transition-colors
              ${isDark ? "text-slate-300" : "text-slate-700"}`}
            >
              Project Estimates Receipt
            </h4>

            {/* Price Output */}
            <div className={`p-4.5 rounded-xl border flex items-center gap-4 transition-all
              ${isDark ? "bg-[#0b0c11] border-indigo-950/80" : "bg-white border-slate-200 shadow-sm"}`}
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 shadow-lg shadow-cyan-400/5">
                <DollarSign className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <span className="text-[10px] text-slate-500 font-mono block leading-none mb-1">COMPETITIVE FREELANCE COST</span>
                <div className="flex items-baseline gap-1">
                  <span className={`text-lg font-black font-display transition-colors ${isDark ? "text-slate-100" : "text-indigo-950"}`}>
                    ${costs.min.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">to</span>
                  <span className={`text-lg font-black font-display transition-colors ${isDark ? "text-slate-100" : "text-indigo-950"}`}>
                    ${costs.max.toLocaleString()}
                  </span>
                </div>
                {/* INR Conversion */}
                <span className="text-[10.5px] font-mono text-indigo-400 block mt-0.5">
                  ~ ₹{(costs.min * 83).toLocaleString([], {maximumFractionDigits: 0})} - ₹{(costs.max * 83).toLocaleString([], {maximumFractionDigits: 0})} INR
                </span>
              </div>
            </div>

            {/* Timeline Output */}
            <div className={`p-4.5 rounded-xl border flex items-center gap-4 transition-all
              ${isDark ? "bg-[#0b0c11] border-indigo-950/80" : "bg-white border-slate-200 shadow-sm"}`}
            >
              <div className="w-12 h-12 rounded-xl bg-purple-950/60 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 shadow-lg shadow-purple-400/5">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-mono block leading-none mb-1">DEVELOPMENT TIMELINE</span>
                <p className={`text-lg font-black font-display transition-colors ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                  ~ {weeks} Weeks
                </p>
                <span className="text-[10.5px] font-mono text-slate-500 block mt-0.5">
                  Includes incremental builds + API audits
                </span>
              </div>
            </div>

            {/* Built-in Guarantees checklists */}
            <div className="space-y-2 pt-2">
              {[
                "100% Data Integrity Guaranteed",
                "Pristine responsive UI & safe testing",
                "Direct continuous GitHub communication"
              ].map((guarantee, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{guarantee}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-indigo-950 mt-6 lg:mt-0">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 hover:scale-[1.01] active:scale-[0.99] transition-all py-3 px-4 rounded-xl text-xs font-black font-display tracking-widest text-center block shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2 cursor-pointer border border-emerald-400/20"
            >
              <span>LOCK QUOTE &amp; TALK ON WHATSAPP</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
            <p className="text-[10px] text-zinc-500 text-center font-mono mt-2 leading-relaxed">
              No deposit required to model initial wireframes. Ameer will reply within 3-4 hours!
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
