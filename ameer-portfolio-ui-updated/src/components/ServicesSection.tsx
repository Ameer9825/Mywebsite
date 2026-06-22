import { motion } from "motion/react";
const services=["Full Stack Development","Mobile Apps","Data Engineering","Cloud Migration","AI Integration","ETL Automation"];
export default function ServicesSection({theme}:{theme:string}) {
 const isDark=theme==="dark";
 return <section className="py-16"><div className="max-w-7xl mx-auto px-4">
 <h2 className="text-3xl font-bold mb-8 text-center">Services</h2>
 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
 {services.map(s=><motion.div whileHover={{y:-10,scale:1.03}} key={s} className={`p-6 rounded-2xl border ${isDark?"bg-[#0b0c12]":"bg-white"}`}>{s}</motion.div>)}
 </div></div></section>}
