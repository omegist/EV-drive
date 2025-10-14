"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const logoVariants = {
  hidden: {
    opacity: 0,
    pathLength: 0,
  },
  visible: {
    opacity: 1,
    pathLength: 1,
    transition: {
      duration: 1.5,
      ease: "easeInOut",
    },
  },
};

const textVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 1 } },
}

const containerVariants = {
    exit: { opacity: 0, transition: { duration: 0.5, delay: 0.5 } }
}

export default function StartupAnimation({ onAnimationComplete }: { onAnimationComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onAnimationComplete();
    }, 3000); // Total animation duration

    return () => clearTimeout(timer);
  }, [onAnimationComplete]);

  return (
    <AnimatePresence>
        <motion.div 
            variants={containerVariants}
            exit="exit"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
        >
            <motion.svg
                width="120"
                height="120"
                viewBox="0 0 24 24"
                initial="hidden"
                animate="visible"
            >
                {/* E */}
                <motion.path
                d="M 5,5 L 12,5 M 5,12 L 12,12 M 5,19 L 12,19 M 5,5 L 5,19"
                stroke="hsl(var(--primary))"
                strokeWidth="1.5"
                strokeLinecap="round"
                variants={logoVariants}
                />
                {/* D */}
                <motion.path
                d="M 12,5 L 16,7 C 20,9 20,15 16,17 L 12,19 L 12,5 Z"
                stroke="hsl(var(--accent))"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                variants={logoVariants}
                />
            </motion.svg>
            <motion.h1 
                className="mt-4 font-headline text-3xl font-bold text-foreground"
                variants={textVariants}
                initial="hidden"
                animate="visible"
            >
                Electron Drive
            </motion.h1>
        </motion.div>
    </AnimatePresence>
  );
}
