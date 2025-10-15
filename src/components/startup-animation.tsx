"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const containerVariants = {
    exit: { opacity: 0, transition: { duration: 0.5, delay: 0.8 } }
}

const svgVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.5,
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
    visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 1.5 } }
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


export default function StartupAnimation({ onAnimationComplete }: { onAnimationComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onAnimationComplete();
    }, 3500); // Total animation duration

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
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.5"/>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </motion.svg>
            
            <motion.svg
                width="120"
                height="120"
                viewBox="0 0 24 24"
                initial="hidden"
                animate="visible"
                variants={svgVariants}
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
                className="mt-4 font-headline text-3xl font-bold text-foreground"
                variants={textContainerVariants}
                initial="hidden"
                animate="visible"
            >
                {text.split("").map((char, index) => (
                    <motion.span key={index} variants={textLetterVariants}>
                        {char}
                    </motion.span>
                ))}
            </motion.h1>
        </motion.div>
    </AnimatePresence>
  );
}