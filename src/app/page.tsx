"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BatteryCharging, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import StartupAnimation from "@/components/startup-animation";
import ParticleBackground from "@/components/particle-background";
import ChargingBattery from "@/components/charging-battery";
import { cn } from "@/lib/utils";

export default function Home() {
  const [loading, setLoading] = React.useState(true);

  // You can fetch this from your image library
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === "hero-background"
  );

  return (
    <>
      {loading && <StartupAnimation onAnimationComplete={() => setLoading(false)} />}
      <main className={cn("flex flex-col items-center justify-center min-h-screen w-full transition-opacity duration-500", loading ? "opacity-0" : "opacity-100")}>
        <div className="absolute inset-0 w-full h-full">
          <ParticleBackground />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background to-background" />
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover opacity-20"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
        </div>

        <div className="relative z-10 flex flex-col items-center text-center p-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1 rounded-full text-sm mb-6"
          >
            <Zap className="w-4 h-4" />
            <span>The Future of Electric Mobility</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-headline text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/60"
          >
            Charge Smarter. <br /> Drive Farther.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-xl mx-auto text-lg text-muted-foreground mb-8"
          >
            Welcome to Electron Drive, your all-in-one portal for a seamless EV experience. Plan trips, find stations, and book slots with futuristic ease.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link href="/dashboard" passHref>
              <Button size="lg" className="w-full sm:w-auto font-bold text-lg py-6 px-8 shadow-[0_0_20px_hsl(var(--primary)/0.5)] transition-all hover:shadow-[0_0_30px_hsl(var(--primary)/0.7)]">
                Launch App
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
             <Link href="/trip-planner" passHref>
              <Button size="lg" variant="outline" className="w-full sm:w-auto font-bold text-lg py-6 px-8 border-accent/50 text-accent-foreground shadow-[0_0_20px_hsl(var(--accent)/0.3)] transition-all hover:shadow-[0_0_30px_hsl(var(--accent)/0.5)] hover:bg-accent/10">
                Plan a Trip
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="mt-16 flex items-center justify-center gap-4"
          >
            <ChargingBattery />
            <div className="text-left">
              <p className="font-headline text-primary font-bold">Powering On...</p>
              <p className="text-sm text-muted-foreground">System initializing</p>
            </div>
          </motion.div>
        </div>
      </main>
    </>
  );
}
