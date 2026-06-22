import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Terminal, User, Cpu, Trash2, ArrowRight } from "lucide-react";
import { ChatMessage } from "../types";
import { CHAT_PRESETS } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function AiTwin({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "ai",
      text: "Hello! I'm Ameer's AI Twin. Ask me anything about his full-stack freelance expertise, cloud skills (GCP, AWS), or how he salvaged the duplicate key crashes on the Feeon platform database!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((msg) => ({
            sender: msg.sender,
            text: msg.text
          })),
          prompt: textToSend
        })
      });

      if (!response.ok) {
        throw new Error("Failed to contact the backend agent API.");
      }

      const data = await response.json();
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.text || "I processed your request but had a parsing issue.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      // Let's provide a friendly client-centric fallback
      const fallbackMsg: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: "ai",
        text: `I apologize, but I'm encountering a connection issue right now. Ameer is ready to talk directly though! You can email him at ameersha2598@gmail.com, WhatsApp him at +91 8508207028, or we can try again in a second!`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "init",
        sender: "ai",
        text: "My terminal memory is cleared. Ask me anything about Ameer's work history or how he can build your next custom full-stack or mobile app!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const isDark = theme === "dark";

  return (
    <div className={`w-full backdrop-blur-md rounded-2xl border overflow-hidden shadow-2xl flex flex-col h-[550px] transition-all relative
      ${isDark 
        ? "bg-[#0d0e16]/80 border-indigo-500/30" 
        : "bg-white border-slate-200"}`}
    >
      {/* Glossy top neon rail */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-600 to-pink-500" />
      
      {/* Bot Header */}
      <div className={`p-4 border-b flex items-center justify-between transition-colors
        ${isDark ? "bg-indigo-950/40 border-indigo-950" : "bg-slate-50 border-slate-200"}`}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Cpu className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className={`font-display font-bold text-sm tracking-wide transition-colors
                ${isDark ? "text-slate-100" : "text-slate-800"}`}
              >
                AMEER'S CO-PILOT
              </h3>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            </div>
            <p className={`text-[11px] font-mono transition-colors ${isDark ? "text-indigo-300" : "text-indigo-600"}`}>Status: Active & Live</p>
          </div>
        </div>
        
        <button 
          onClick={clearChat}
          className={`p-1 px-2 rounded-lg transition-colors font-mono text-[10px] flex items-center gap-1 border
            ${isDark 
              ? "hover:bg-red-500/10 text-slate-400 hover:text-red-400 border-transparent hover:border-red-500/20" 
              : "hover:bg-red-50 text-slate-500 hover:text-red-600 border-slate-200 hover:border-red-200"}`}
          title="Clear Chat Logs"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Logs</span>
        </button>
      </div>

      {/* Messages area */}
      <div className={`flex-1 p-4 overflow-y-auto space-y-4 font-sans text-sm selection:bg-indigo-500/40 transition-colors
        ${isDark ? "bg-zinc-950/20" : "bg-slate-50/50"}`}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-3 max-w-[85%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              {/* Avatar circle */}
              <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center border text-xs font-mono font-bold transition-all
                ${msg.sender === "user" 
                  ? "bg-indigo-600/20 border-indigo-500/40 text-indigo-300"
                  : isDark 
                    ? "bg-cyan-950/40 border-cyan-500/40 text-cyan-300"
                    : "bg-cyan-50 border-cyan-200 text-cyan-600"}`}
              >
                {msg.sender === "user" ? <User className="w-4 h-4" /> : <Terminal className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div className="space-y-1">
                <div className={`p-3.5 rounded-xl leading-relaxed whitespace-pre-wrap shadow-md transition-all
                  ${msg.sender === "user"
                    ? "bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-tr-none border border-indigo-400/20 text-white"
                    : isDark
                      ? "bg-[#141624] rounded-tl-none border border-indigo-950 text-slate-200"
                      : "bg-white rounded-tl-none border border-slate-200 text-slate-800 shadow-sm"}`}
                >
                  {msg.text}
                </div>
                <div className="text-[10px] font-mono text-slate-500">
                  {msg.timestamp}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex gap-3 max-w-[85%] mr-auto">
            <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center border transition-all
              ${isDark ? "bg-cyan-950/40 border-cyan-500/40 text-cyan-300" : "bg-cyan-50 border-cyan-200 text-cyan-600"}`}
            >
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div className={`p-3.5 rounded-xl rounded-tl-none border shadow-md transition-colors
              ${isDark ? "bg-[#141624] border-indigo-950" : "bg-white border-slate-200"}`}
            >
              <div className="flex gap-1.5 items-center justify-center py-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" />
              </div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Suggested prompts list */}
      <div className={`p-3 border-t transition-colors
        ${isDark ? "bg-zinc-950/40 border-indigo-950/60" : "bg-slate-50 border-slate-200/60"}`}
      >
        <label className={`text-[10px] font-mono block mb-2 uppercase tracking-widest flex items-center gap-1 transition-colors
          ${isDark ? "text-slate-500" : "text-slate-600"}`}
        >
          <Sparkles className="w-3 h-3 text-indigo-400" /> Quick Inquiries
        </label>
        <div className="flex flex-wrap gap-2">
          {CHAT_PRESETS.map((preset, index) => (
            <button
              key={index}
              onClick={() => handleSend(preset.prompt)}
              disabled={loading}
              className={`text-xs border rounded-lg px-2.5 py-1.5 text-left transition-all duration-300 shrink-0 cursor-pointer disabled:opacity-50 disabled:pointer-events-none hover:-translate-y-0.5 shadow-sm
                ${isDark 
                  ? "bg-[#10121d]/90 hover:bg-indigo-600/10 text-indigo-300 hover:text-cyan-300 border-indigo-950/80 hover:border-indigo-500/40" 
                  : "bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 border-slate-200 hover:border-indigo-300"}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input container */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className={`p-3 border-t flex gap-2 items-center transition-colors
          ${isDark ? "bg-[#0d0e16] border-indigo-950/65" : "bg-white border-slate-200"}`}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI Twin about backup recovery, pricing, React Native..."
          disabled={loading}
          className={`flex-1 border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all placeholder:text-slate-600 font-sans
            ${isDark 
              ? "bg-zinc-950 text-slate-200 border-indigo-950/80 focus:border-cyan-400/60" 
              : "bg-slate-50 text-slate-800 border-slate-250 focus:border-indigo-500 focus:bg-white"}`}
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white p-3 rounded-xl disabled:bg-indigo-950 disabled:text-indigo-800 disabled:scale-100 transition-all cursor-pointer flex items-center justify-center shrink-0 shadow-lg shadow-indigo-600/10 hover:shadow-cyan-500/15"
          aria-label="Send Message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
