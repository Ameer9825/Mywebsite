import React, { useState } from "react";
import { 
  Database, RefreshCw, ShieldAlert, FileSpreadsheet, CheckCircle, 
  Layers, Bus, HelpCircle, ArrowRight, Check, Trash2, Cpu, Grid3X3
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FeeonGrowonSim({ theme = "dark" }: { theme?: "dark" | "light" }) {
  // 1. BACKUP & RESTORE STATES
  const [useFixWithDeleted, setUseFixWithDeleted] = useState(true);
  const [useNativeDriver, setUseNativeDriver] = useState(true);
  const [deleteInput, setDeleteInput] = useState("");
  const [isBackupRunning, setIsBackupRunning] = useState(false);
  const [backupLogs, setBackupLogs] = useState<string[]>([]);
  const [showBackupSuccess, setShowBackupSuccess] = useState(false);

  // 2. EXCEL EXPORT STATES
  const [selectedColumns, setSelectedColumns] = useState<string[]>([
    "Student UID", "Student Name", "Fee Category", "Amount Paid", "Payment Mode"
  ]);
  const [isExporting, setIsExporting] = useState(false);
  const [isExportDone, setIsExportDone] = useState(false);

  // 3. PORTAL SYNC STATUS
  const [syncStatus, setSyncStatus] = useState<"mismatch" | "syncing" | "resolved">("mismatch");
  const [busSeats, setBusSeats] = useState(38);
  const maxBusCapacity = 40;

  const possibleColumns = [
    "Student UID", "Student Name", "Fee Category", "Amount Paid", "Concessions Given", "Payment Mode", "Audit Trail User", "Cancelled Receipt Flag"
  ];

  // Run the premium MongoDB Backup simulation
  const runBackupSimulation = () => {
    setIsBackupRunning(true);
    setShowBackupSuccess(false);
    setBackupLogs(["Connecting to MongoDB replica-set cluster...", "Checking system authorization credentials... [MANAGEMENT_ROLE: VERIFIED]"]);
    
    setTimeout(() => {
      setBackupLogs(prev => [...prev, "Spawning native aggregation stream cursor..."]);
    }, 500);

    setTimeout(() => {
      if (useFixWithDeleted) {
        setBackupLogs(prev => [
          ...prev, 
          "Applying findWithDeleted() hook overrides successfully.",
          "Including 57 cancelled Miscellaneous receipts & soft-deleted audit records."
        ]);
      } else {
        setBackupLogs(prev => [
          ...prev, 
          "⚠️ WARNING: standard query limit. Skipping soft-deleted collections.",
          "❌ LOST INTEGRITY: 57 transaction records & cancelled fee logs bypassed from backup file (Data gap risk!)"
        ]);
      }
    }, 1100);

    setTimeout(() => {
      if (useNativeDriver) {
        setBackupLogs(prev => [
          ...prev, 
          "Bypassing standard Mongoose schema layers.",
          "Successfully routed raw binary insert orders to native MongoDB collections driver.",
          "✅ Safe write command returned: E11000 duplicate key check bypassed."
        ]);
      } else {
        setBackupLogs(prev => [
          ...prev, 
          "Attempting write commands via traditional Mongoose model instances...",
          "🔴 ERROR [CRITICAL EXCEPTION]: MongoServerError: E11000 duplicate key error collection. GrowON.Fees index: receipt_1 dup key."
        ]);
      }
    }, 2000);

    setTimeout(() => {
      setIsBackupRunning(false);
      setShowBackupSuccess(true);
      setBackupLogs(prev => [...prev, "Stream closed. Process finalized."]);
      setDeleteInput("");
    }, 2800);
  };

  const handleToggleColumn = (col: string) => {
    if (selectedColumns.includes(col)) {
      setSelectedColumns(selectedColumns.filter(c => c !== col));
    } else {
      setSelectedColumns([...selectedColumns, col]);
    }
  };

  const runExcelExportSimulation = () => {
    setIsExporting(true);
    setIsExportDone(false);
    setTimeout(() => {
      setIsExporting(false);
      setIsExportDone(true);
    }, 1200);
  };

  const triggerPortalSync = () => {
    setSyncStatus("syncing");
    setTimeout(() => {
      setSyncStatus("resolved");
    }, 2000);
  };

  const isDark = theme === "dark";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
      
      {/* CARD 1: BACKUP ENGINE SIMULATION */}
      <div className={`rounded-xl border p-6 shadow-xl relative overflow-hidden flex flex-col justify-between transition-all duration-300
        ${isDark 
          ? "bg-[#0f111a]/95 border-indigo-950/80 text-slate-100" 
          : "bg-white border-slate-200 text-slate-800"}`}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold tracking-wider bg-cyan-950/40 p-1.5 px-3 rounded-lg border border-cyan-500/20">
              <Database className="w-3.5 h-3.5 animate-pulse" /> FEEON DATA STACK
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Bypass Driver Engine</span>
          </div>

          <h3 className={`font-display font-bold text-lg mb-2 transition-colors ${isDark ? "text-slate-100" : "text-slate-900"}`}>
            Secure DB Backup &amp; Restore Sandbox
          </h3>
          <p className={`text-sm mb-6 leading-relaxed transition-colors ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            Test the native architecture Ameer built to prevent <code className="text-pink-400 bg-pink-950/20 px-1 py-0.5 rounded text-xs font-mono">E11000 Duplicate Key</code> crashes and prevent empty transaction slots.
          </p>

          {/* Controls */}
          <div className={`space-y-4 mb-6 p-4 rounded-xl border transition-all
            ${isDark ? "bg-zinc-950/50 border-indigo-950" : "bg-slate-50 border-slate-200"}`}
          >
            <div className="flex items-center justify-between">
              <label className={`text-xs font-mono flex items-center gap-2 cursor-pointer select-none transition-colors
                ${isDark ? "text-slate-300" : "text-slate-700"}`}
              >
                <input 
                  type="checkbox" 
                  checked={useFixWithDeleted} 
                  onChange={(e) => setUseFixWithDeleted(e.target.checked)}
                  className="rounded text-indigo-500 focus:ring-indigo-500/20 bg-zinc-900 border-indigo-950 w-4 h-4 cursor-pointer"
                />
                Use Mongoose <span className="text-cyan-450 font-bold">findWithDeleted()</span>
              </label>
              <span className="text-[10px] text-slate-550 max-w-[150px] text-right">Includes deleted fee histories</span>
            </div>

            <div className="flex items-center justify-between">
              <label className={`text-xs font-mono flex items-center gap-2 cursor-pointer select-none transition-colors
                ${isDark ? "text-slate-300" : "text-slate-700"}`}
              >
                <input 
                  type="checkbox" 
                  checked={useNativeDriver} 
                  onChange={(e) => setUseNativeDriver(e.target.checked)}
                  className="rounded text-indigo-500 focus:ring-indigo-500/20 bg-zinc-900 border-indigo-950 w-4 h-4 cursor-pointer"
                />
                Write via raw MongoDB Native Driver
              </label>
              <span className="text-[10px] text-slate-555 max-w-[150px] text-right">Ignores strict hook duplicate triggers</span>
            </div>

            {/* Input Guard */}
            <div className="pt-2 border-t border-indigo-950/20">
              <label className="text-[10px] font-mono text-slate-550 block mb-1.5 uppercase">
                Destructive Operation Double-Verification Input
              </label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Type 'DELETE' to unlock backup" 
                  value={deleteInput}
                  onChange={(e) => setDeleteInput(e.target.value)}
                  disabled={isBackupRunning}
                  className={`border text-xs px-3 py-2 rounded-lg flex-1 font-mono focus:outline-none focus:border-cyan-405/60 transition-all
                    ${isDark 
                      ? "bg-zinc-950 text-slate-200 border-indigo-955" 
                      : "bg-white text-slate-800 border-slate-300 focus:border-indigo-500 text-xs"}`}
                />
              </div>
            </div>
          </div>

          {/* Trigger Button */}
          <button
            onClick={runBackupSimulation}
            disabled={deleteInput !== "DELETE" || isBackupRunning}
            className={`w-full py-2.5 rounded-xl text-button font-display text-xs font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer
              ${deleteInput === "DELETE" && !isBackupRunning
                ? "bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 shadow-md"
                : isDark
                  ? "bg-indigo-950/30 text-indigo-700/80 border border-indigo-950/50 cursor-not-allowed"
                  : "bg-slate-100 text-slate-400 border border-slate-250 cursor-not-allowed"}`}
          >
            {isBackupRunning ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Streaming Aggregations...</span>
              </>
            ) : (
              <>
                <Database className="w-3.5 h-3.5" />
                <span>Run Backup Schema Stream</span>
              </>
            )}
          </button>
        </div>

        {/* Live log screens */}
        {(backupLogs.length > 0 || isBackupRunning) && (
          <div className="mt-4 bg-[#05060b] border border-indigo-950 rounded-xl p-3.5 font-mono text-[10.5px] leading-relaxed text-indigo-300">
            <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-indigo-950/50">
              <span className="text-slate-500 text-[10px]">REPLICA SET PORTAL (stdout)</span>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            </div>
            <div className="space-y-1 max-h-[140px] overflow-y-auto">
              {backupLogs.map((log, idx) => (
                <div key={idx} className={log.includes("LOST") || log.includes("ERROR") ? "text-rose-400" : log.includes("✅") ? "text-emerald-400" : "text-indigo-300"}>
                  &gt; {log}
                </div>
              ))}
            </div>
            {showBackupSuccess && (
              <div className="mt-3 p-2 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 rounded-lg flex items-center gap-2 text-[10.5px]">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>
                  {useFixWithDeleted && useNativeDriver 
                    ? "Simulation Success! 100% data integrity archived with natively skipped index collisions."
                    : "Backup done with partial failures. Inspect red logs above."}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* CARD 2: INTERACTIVE CUSTOM EXCEL DESIGNER */}
      <div className={`rounded-xl border p-6 shadow-xl relative overflow-hidden flex flex-col justify-between transition-all duration-300
        ${isDark 
          ? "bg-[#0f111a]/95 border-indigo-950/80 text-slate-100" 
          : "bg-white border-slate-200 text-slate-800"}`}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="flex items-center gap-2 text-pink-400 font-mono text-xs font-semibold tracking-wider bg-pink-950/40 p-1.5 px-3 rounded-lg border border-pink-500/20">
              <FileSpreadsheet className="w-3.5 h-3.5" /> EXCELJS REPORT RUNNER
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Structured Layouts</span>
          </div>

          <h3 className={`font-display font-bold text-lg mb-2 transition-colors ${isDark ? "text-slate-100" : "text-slate-900"}`}>
            Multi-Sheet Excel Report Generator
          </h3>
          <p className={`text-sm mb-4 leading-relaxed transition-colors ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            School administrators requested column grids for Income categorization. Customize column fields to render a preview.
          </p>

          {/* Column tags selection list */}
          <div className="mb-4">
            <label className="text-[10px] font-mono text-slate-500 block mb-2 uppercase">
              Configure Grid Column Mappings
            </label>
            <div className="flex flex-wrap gap-2">
              {possibleColumns.map((col, idx) => {
                const active = selectedColumns.includes(col);
                return (
                  <button
                    key={idx}
                    onClick={() => handleToggleColumn(col)}
                    className={`text-[11px] px-2.5 py-1 rounded-lg font-mono transition-all cursor-pointer border flex items-center gap-1
                      ${active 
                        ? "bg-pink-500/15 text-pink-500 border-pink-500/40 font-semibold" 
                        : isDark
                          ? "bg-[#0b0c10] text-slate-500 border-indigo-950/60 hover:text-slate-350"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-800"}`}
                  >
                    {active ? <Check className="w-3 h-3 text-pink-500" /> : null}
                    {col}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={runExcelExportSimulation}
            disabled={selectedColumns.length === 0 || isExporting}
            className={`w-full border py-2 rounded-xl text-xs font-semibold font-display tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed
              ${isDark 
                ? "bg-[#141624] hover:bg-indigo-600/10 text-indigo-300 hover:text-pink-300 border-indigo-950 hover:border-pink-500/40" 
                : "bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 text-indigo-600 border-slate-250 hover:border-indigo-400"}`}
          >
            {isExporting ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Assembling Sheets with SheetJS...</span>
              </>
            ) : (
              <>
                <Grid3X3 className="w-3.5 h-3.5" />
                <span>Compile Column Grid Preview</span>
              </>
            )}
          </button>
        </div>

        {/* Generated spreadsheet preview */}
        {(isExportDone || isExporting) && (
          <div className={`mt-4 border rounded-xl overflow-hidden shadow-inner shrink-0 transition-colors
            ${isDark ? "bg-[#0a0b12] border-indigo-950/80" : "bg-white border-slate-200"}`}
          >
            <div className="p-2.5 bg-zinc-950 text-slate-400 text-[10px] font-mono flex items-center gap-2 justify-between">
              <span className="flex items-center gap-1.5"><FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> income_receipt_master.xlsx</span>
              <span className="bg-emerald-900/30 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded font-bold border border-emerald-500/25">Grid Ready</span>
            </div>
            
            {isExporting ? (
              <div className="p-8 flex flex-col items-center justify-center text-slate-500 gap-2">
                <RefreshCw className="w-6 h-6 animate-spin text-pink-400" />
                <p className="text-xs font-mono">Running columns mapping...</p>
              </div>
            ) : (
              <div className="overflow-x-auto p-2">
                <table className="w-full text-left font-mono text-[10px] text-slate-300">
                  <thead>
                    <tr className={`border-b transition-colors
                      ${isDark ? "bg-indigo-950/20 text-slate-405 border-indigo-950/60" : "bg-slate-50 text-slate-600 border-slate-200"}`}
                    >
                      {selectedColumns.map((col, idx) => (
                        <th key={idx} className="p-2 text-nowrap">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={`border-b transition-colors ${isDark ? "border-indigo-950/30 text-slate-300" : "border-slate-150 text-slate-700"}`}>
                      {selectedColumns.map((col, idx) => (
                        <td key={idx} className="p-2 text-nowrap">
                          {col === "Student UID" ? "STU-9902" :
                           col === "Student Name" ? "Aman Singh" :
                           col === "Fee Category" ? "Term-1 Tuition" : 
                           col === "Amount Paid" ? "₹14,500" :
                           col === "Concessions Given" ? "₹500" :
                           col === "Payment Mode" ? "UPI Gateway" :
                           col === "Audit Trail User" ? "Admin_Anil" : "None"}
                        </td>
                      ))}
                    </tr>
                    <tr className={`border-b transition-colors ${isDark ? "border-indigo-950/30 text-slate-300" : "border-slate-150 text-slate-700"}`}>
                      {selectedColumns.map((col, idx) => (
                        <td key={idx} className="p-2 text-nowrap">
                          {col === "Student UID" ? "STU-9914" :
                           col === "Student Name" ? "Rhea Mathews" :
                           col === "Fee Category" ? "Transport Term-1" : 
                           col === "Amount Paid" ? "₹6,200" :
                           col === "Concessions Given" ? "₹0" :
                           col === "Payment Mode" ? "NetBanking" :
                           col === "Audit Trail User" ? "Automated_Schedules" : "None"}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* FOOTER ROW: PORTAL CLASS SYNCHRONIZER & TRANSPORT ROW DYNAMICS */}
      <div className={`rounded-xl border p-6 shadow-xl relative overflow-hidden lg:col-span-2 transition-all duration-300
        ${isDark 
          ? "bg-[#0f111a]/95 border-indigo-950/80 text-slate-100" 
          : "bg-white border-slate-200 text-slate-800 shadow-xl"}`}
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* LEFT: GROWON CLASS SYNCER */}
          <div>
            <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-semibold tracking-wider bg-indigo-950/40 p-1.5 px-3 rounded-lg border border-indigo-500/20 w-fit mb-4">
              <Layers className="w-3.5 h-3.5" /> GROWON SYNC TUNNEL
            </div>
            
            <h4 className={`font-display font-bold text-base mb-2 transition-colors ${isDark ? "text-slate-200" : "text-slate-900"}`}>
              Cross-Portal Class Registry Synchronizer
            </h4>
            <p className={`text-xs mb-6 leading-relaxed transition-colors ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              In Feeon ecosystems, database records between <code className="text-indigo-350">web.growon.app</code> (class lists) and <code className="text-indigo-350">onboard.growon.app</code> (fees lists) got decoupled. Trigger Ameer's custom portal matcher.
            </p>

            <div className={`flex items-center justify-between gap-4 p-4 rounded-xl border mb-4 transition-all
              ${isDark ? "bg-zinc-950/60 border-indigo-950/80" : "bg-slate-50 border-slate-200"}`}
            >
              <div className="text-center flex-1">
                <span className="text-[10px] font-mono text-slate-500 block mb-1">web.growon</span>
                <span className={`text-xs font-bold font-mono transition-colors ${isDark ? "text-indigo-300" : "text-indigo-650"}`}>Class_Standard_X</span>
              </div>
              <div className="flex flex-col items-center shrink-0">
                {syncStatus === "mismatch" && (
                  <span className="text-[10px] font-mono text-rose-450 border border-rose-500/20 bg-rose-950/30 px-2 py-0.5 rounded-lg animate-pulse">
                    ⚠️ Registry ID Mismatch
                  </span>
                )}
                {syncStatus === "syncing" && (
                  <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin" />
                )}
                {syncStatus === "resolved" && (
                  <span className="text-[10px] font-mono text-emerald-400 border border-emerald-500/25 bg-emerald-950/30 px-2 py-0.5 rounded-lg">
                    ✅ Resolved
                  </span>
                )}
              </div>
              <div className="text-center flex-1">
                <span className="text-[10px] font-mono text-slate-500 block mb-1">onboard.growon</span>
                <span className={`text-xs font-bold font-mono transition-colors ${isDark ? "text-indigo-300" : "text-indigo-650"}`}>
                  {syncStatus === "resolved" ? "Class_Standard_X" : "Standard_X_Unknown"}
                </span>
              </div>
            </div>

            <button
              onClick={triggerPortalSync}
              disabled={syncStatus !== "mismatch"}
              className={`w-full py-2.5 rounded-xl text-xs font-bold font-display tracking-widest transition-all duration-300 cursor-pointer
                ${syncStatus === "mismatch" 
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white shadow-md shadow-indigo-550/15" 
                  : syncStatus === "syncing"
                    ? "bg-indigo-950 text-indigo-600 cursor-not-allowed"
                    : "bg-emerald-950/30 text-emerald-400 border border-emerald-500/25 cursor-default"}`}
            >
              {syncStatus === "mismatch" && "Audit & Map Portal ID Registers"}
              {syncStatus === "syncing" && "Aligning data payloads..."}
              {syncStatus === "resolved" && "Sync Authenticated & Validated"}
            </button>
            
            {syncStatus === "resolved" && (
              <button 
                onClick={() => setSyncStatus("mismatch")}
                className="text-[10px] font-mono text-slate-500 hover:text-slate-700 underline mt-2 text-center block w-full bg-transparent border-none cursor-pointer"
              >
                Reset Sync Simulator
              </button>
            )}
          </div>

          {/* RIGHT: SEAT ALLOCATOR */}
          <div className={`border-t md:border-t-0 md:border-l pt-6 md:pt-0 md:pl-8 transition-colors
            ${isDark ? "border-indigo-950/65" : "border-slate-205"}`}
          >
            <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-semibold tracking-wider bg-purple-950/40 p-1.5 px-3 rounded-lg border border-purple-500/20 w-fit mb-4">
              <Bus className="w-3.5 h-3.5" /> ROUTE SEAT CALCULATOR
            </div>

            <h4 className={`font-display font-bold text-base mb-2 transition-colors ${isDark ? "text-slate-200" : "text-slate-900"}`}>
              Vehicle Seat Pool Recalculator
            </h4>
            <p className={`text-xs mb-6 leading-relaxed transition-colors ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Ameer solved transport seat leaks: before, removing students from route checklists left seat counts locked, throwing capacity block failures. Add/remove students below:
            </p>

            <div className={`p-4 rounded-xl border mb-5 transition-colors
              ${isDark ? "bg-zinc-950/60 border-indigo-950/80" : "bg-slate-50 border-slate-200"}`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-slate-550">Route-3 Whitefield Bus Cap</span>
                <span className="text-xs font-mono font-bold text-purple-650">{busSeats} / {maxBusCapacity}</span>
              </div>
              
              {/* Bus progress container */}
              <div className={`w-full h-2.5 rounded-full overflow-hidden border transition-colors
                ${isDark ? "bg-zinc-900 border-zinc-950" : "bg-slate-200 border-slate-300"}`}
              >
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${busSeats >= maxBusCapacity ? "bg-rose-500" : "bg-purple-500"}`} 
                  style={{ width: `${(busSeats / maxBusCapacity) * 105}%` }}
                />
              </div>

              {busSeats >= maxBusCapacity ? (
                <div className="text-[10px] text-rose-500 font-mono mt-2 animate-pulse font-bold">
                  🚫 WARNING: Whitefield route capacity fully reached! Empty seats depleted.
                </div>
              ) : (
                <div className="text-[10px] text-emerald-600 font-mono mt-2 font-bold">
                  ✅ Capacity okay: {maxBusCapacity - busSeats} seats remaining.
                </div>
              )}
            </div>

            {/* Interaction controls */}
            <div className="flex gap-4">
              <button
                onClick={() => setBusSeats(prev => Math.min(maxBusCapacity, prev + 1))}
                disabled={busSeats >= maxBusCapacity}
                className={`flex-1 text-xs py-2 rounded-lg font-mono border transition-all text-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed
                  ${isDark 
                    ? "bg-[#141624] hover:bg-zinc-900 text-slate-300 border-indigo-950/50 hover:border-indigo-500/25" 
                    : "bg-white hover:bg-slate-50 text-slate-750 border-slate-250 hover:border-slate-350"}`}
              >
                + Allocate Student
              </button>
              <button
                onClick={() => setBusSeats(prev => Math.max(0, prev - 1))}
                disabled={busSeats === 0}
                className={`flex-1 text-xs py-2 rounded-lg font-mono border transition-all text-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed
                  ${isDark 
                    ? "bg-red-950/20 hover:bg-red-900/10 text-red-300 border-red-500/15" 
                    : "bg-red-55 hover:bg-red-101 text-red-700 border-red-200"}`}
              >
                - Remove Student (Free Seat)
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
