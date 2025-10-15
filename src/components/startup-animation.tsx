"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Fuel } from "lucide-react";

const containerVariants = {
    exit: { opacity: 0, transition: { duration: 0.5, delay: 1.5 } }
}

const svgVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delay: 1.5,
      staggerChildren: 0.2,
    },
  },
};

const pathVariants = {
  hidden: {
    pathLength: 0,
    opacity: 0,
  },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 2.5 } }
}

const textLetterVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
}

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 0.3,
    transition: { duration: 1, delay: 0.2 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.5 },
  },
};

const carVariants = {
  animate: (i: number) => ({
    x: [0, 50, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 1050, 1100, 1150, 1200, 1250, 1300, 1350, 1400, 1450, 1500, 1550, 1600, 1650, 1700, 1750, 1800, 1850, 1900, 1950, 2000],
    y: [0, 20, -10, 30, 0, -20, 10, 0, 30, -10, 20, 0, -30, 10, 0, -20, 0, 10, 30, -10, 0, 20, 0, -30, 10, 0, -10, 20, 0, -20, 30, 0, -10, 10, 0, -30, 20, 0, -20, 10],
    transition: {
      x: { duration: 20, repeat: Infinity, ease: "linear" },
      y: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 },
      opacity: { duration: 0.5, delay: i * 0.2 },
    },
  }),
  initial: { opacity: 0 }
};

const evPoints = [
  { x: "15%", y: "20%" },
  { x: "80%", y: "30%" },
  { x: "50%", y: "85%" },
  { x: "25%", y: "70%" },
  { x: "90%", y: "60%" },
];


export default function StartupAnimation({ onAnimationComplete }: { onAnimationComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onAnimationComplete();
    }, 4500); // Increased animation duration

    return () => clearTimeout(timer);
  }, [onAnimationComplete]);

  const text = "Electron Drive";

  return (
    <AnimatePresence>
        <motion.div 
            variants={containerVariants}
            exit="exit"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background overflow-hidden"
        >
            {/* Animated Grid Background */}
            <motion.svg
                width="100%"
                height="100%"
                className="absolute inset-0"
                variants={gridVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
            >
                <defs>
                    <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                        <motion.path d="M 80 0 L 0 0 0 80" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.5"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                        />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </motion.svg>
            
            {/* EV Cars */}
            <AnimatePresence>
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{ top: `${20 + i * 30}%`, left: "-5%" }}
                  custom={i}
                  variants={carVariants}
                  initial="initial"
                  animate="animate"
                >
                  <Car className="w-6 h-6 text-accent" style={{ filter: "drop-shadow(0 0 4px hsl(var(--accent)))" }}/>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* EV Pumps */}
            {evPoints.map((point, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{ top: point.y, left: point.x }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 1, 0.5, 1], scale: 1 }}
                transition={{ duration: 1.5, delay: 0.5 + i * 0.3, repeat: Infinity, repeatType: "mirror" }}
              >
                <Fuel className="w-5 h-5 text-primary" style={{ filter: "drop-shadow(0 0 6px hsl(var(--primary)))" }} />
              </motion.div>
            ))}


            <motion.svg
                width="120"
                height="120"
                viewBox="0 0 24 24"
                initial="hidden"
                animate="visible"
                variants={svgVariants}
                className="relative z-10"
                style={{ filter: "drop-shadow(0 0 10px hsl(var(--primary)))" }}
            >
                {/* E parts */}
                <motion.path
                d="M 12,5 L 5,5 L 5,19 L 12,19"
                stroke="hsl(var(--primary))"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
                variants={pathVariants}
                />
                 <motion.path
                d="M 5,12 L 10,12"
                stroke="hsl(var(--primary))"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
                variants={pathVariants}
                />
                
                {/* D parts */}
                <motion.path
                d="M 12,5 L 12,19"
                stroke="hsl(var(--accent))"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
                variants={pathVariants}
                />
                <motion.path
                d="M 12,5 C 22,5 22,19 12,19"
                stroke="hsl(var(--accent))"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
                variants={pathVariants}
                />
            </motion.svg>
            <motion.h1 
                className="mt-4 font-headline text-3xl font-bold text-foreground relative z-10"
                variants={textContainerVariants}
                initial="hidden"
                animate="visible"
            >
                {text.split("").map((char, index) => (
                    <motion.span key={index} variants={textLetterVariants}>
                        {char === " " ? "\u00A0" : char}
                    </motion.span>
                ))}
            </motion.h1>
        </motion.div>
    </AnimatePresence>
  );
}
