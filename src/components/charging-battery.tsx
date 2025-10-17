"use client";

import { motion } from 'framer-motion';
import { BatteryCharging } from 'lucide-react';

const ChargingBattery = () => {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <motion.div
        className="absolute inset-0 border-2 border-primary rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute inset-2 border-2 border-accent/50 rounded-full"
         animate={{
          scale: [1.2, 1, 1.2],
          opacity: [1, 0.5, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <BatteryCharging className="w-8 h-8 text-primary z-10 [filter:drop-shadow(0_0_3px_hsl(var(--primary)))]" />
    </div>
  );
};

export default ChargingBattery;
