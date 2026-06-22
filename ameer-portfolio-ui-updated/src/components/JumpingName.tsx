import React from "react";
import { motion } from "motion/react";

interface JumpingNameProps {
  isDark: boolean;
}

export default function JumpingName({ isDark }: JumpingNameProps) {
  const firstName = "Ameer".split("");
  const lastName = "Shathali".split("");

  // Staggered launch container variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  // Letter bounce/jump transition on initial load
  const letterVariants = {
    hidden: { 
      y: -80, 
      opacity: 0,
      scale: 0.4,
      rotate: -15
    },
    visible: { 
      y: 0, 
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        damping: 11,
        stiffness: 140,
      }
    }
  };

  // Dynamic light/dark mode color schemes with elegant background gradients
  // We'll apply premium gradient animations on hover
  const gradientClasses = isDark
    ? "bg-gradient-to-r from-cyan-400 via-emerald-400 via-pink-400 via-purple-450 via-yellow-300 to-cyan-400 text-transparent bg-clip-text animate-gradient-x select-none font-extrabold font-syne"
    : "bg-gradient-to-r from-indigo-600 via-pink-600 via-amber-500 via-indigo-600 via-cyan-500 to-indigo-600 text-transparent bg-clip-text animate-gradient-x select-none font-extrabold font-syne";

  return (
    <motion.div 
      className="flex flex-col sm:flex-row flex-wrap items-start sm:gap-x-6 gap-y-1 lg:gap-y-4 tracking-tight leading-none overflow-visible py-2"
      id="jumping-name-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* First Name Block */}
      <div className="flex overflow-visible h-[64px] sm:h-[80px] md:h-[96px] xl:h-[110px] items-center">
        {firstName.map((char, index) => (
          <motion.span
            key={`first-${index}`}
            variants={letterVariants}
            whileHover={{ 
              y: -22,
              scale: 1.25,
              rotate: [0, -10, 10, 0],
              transition: { 
                type: "spring", 
                stiffness: 400, 
                damping: 10 
              }
            }}
            className={`${gradientClasses} inline-block font-syne text-[55px] sm:text-[70px] md:text-[85px] xl:text-[100px] leading-none cursor-pointer filter hover:drop-shadow-[0_15px_15px_rgba(99,102,241,0.25)] select-none`}
            style={{ display: "inline-block" }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      {/* Last Name Block */}
      <div className="flex overflow-visible h-[64px] sm:h-[80px] md:h-[96px] xl:h-[110px] items-center">
        {lastName.map((char, index) => (
          <motion.span
            key={`last-${index}`}
            variants={letterVariants}
            whileHover={{ 
              y: -22,
              scale: 1.25,
              rotate: [0, 10, -10, 0],
              transition: { 
                type: "spring", 
                stiffness: 400, 
                damping: 10 
              }
            }}
            className={`${gradientClasses} inline-block font-syne text-[55px] sm:text-[70px] md:text-[85px] xl:text-[100px] leading-none cursor-pointer filter hover:drop-shadow-[0_15px_15px_rgba(99,102,241,0.25)] select-none`}
            style={{ display: "inline-block" }}
          >
            {char}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
