
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CarFront, Zap, Loader2, MapPin, BarChart, Bell, Power } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { aiTripPlanner, type AiTripPlannerOutput } from "@/ai/flows/ai-trip-planner";
import { toast } from "@/hooks/use-toast";
import Link from "next/link";
import { useTranslation } from "@/context/translation-context";
import ParticleBackground from "@/components/particle-background";


const featureCards = [
  {
    title: "find_charging_stations",
    description: "locate_nearby_ev_charging_points",
    icon: MapPin,
    href: "/stations",
    color: "text-blue-400",
    shadow: "shadow-blue-400/20",
    gradient: "from-blue-500/10 to-card"
  },
  {
    title: "plan_your_route",
    description: "optimize_your_journey_with_smart_route_planning",
    icon: CarFront,
    href: "/trip-planner",
    color: "text-green-400",
    shadow: "shadow-green-400/20",
    gradient: "from-green-500/10 to-card"
  },
    {
    title: "fast_charging",
    description: "access_high_speed_charging_networks",
    icon: Zap,
    href: "/booking",
    color: "text-yellow-400",
    shadow: "shadow-yellow-400/20",
    gradient: "from-yellow-500/10 to-card"
  },
  {
    title: "track_usage",
    description: "monitor_your_charging_history_and_costs",
    icon: BarChart,
    href: "/dashboard",
    color: "text-purple-400",
    shadow: "shadow-purple-400/20",
    gradient: "from-purple-500/10 to-card"
  }
];

const CarAnimation = () => {
    const [cars, setCars] = useState<any[]>([]);
  
    useEffect(() => {
      const generatedCars = [...Array(5)].map((_, i) => {
        const isReversed = i % 2 === 0;
        const duration = 15 + Math.random() * 15;
        return {
          id: i,
          isReversed,
          duration,
          size: 16 + Math.random() * 32,
          yPos: 10 + Math.random() * 80,
          opacity: 0.1 + Math.random() * 0.4,
          yAnimDuration: 2 + Math.random() * 2,
          delay: Math.random() * duration,
          yOffset: Math.random() * 2 - 1,
        };
      });
      setCars(generatedCars);
    }, []);
  
    return (
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        {cars.map((car) => (
          <motion.div
            key={car.id}
            className="absolute"
            style={{
              top: `${car.yPos}%`,
              left: car.isReversed ? '110%' : '-10%',
              opacity: car.opacity,
            }}
            animate={{
              left: car.isReversed ? '-10%' : '110%',
              y: [`${car.yPos}%`, `${car.yPos + car.yOffset}%`, `${car.yPos}%`],
            }}
            transition={{
              duration: car.duration,
              repeat: Infinity,
              ease: "linear",
              delay: car.delay,
              y: {
                duration: car.yAnimDuration,
                repeat: Infinity,
                ease: 'easeInOut',
                yoyo: Infinity
              }
            }}
          >
            <CarFront
              className="text-primary"
              style={{
                width: car.size,
                height: car.size,
                transform: `rotateY(${car.isReversed ? 180 : 0}deg)`,
              }}
            />
          </motion.div>
        ))}
      </div>
    );
  };


export default function DashboardPage() {
  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <ParticleBackground />
      <CarAnimation />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold font-headline"
          >
            {t('power_your')} <span className="text-primary">{t('electric_journey')}</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            {t('ultimate_platform_for_ev_charging')}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center gap-4 mt-8"
          >
            <Button asChild size="lg" className="bg-primary/90 hover:bg-primary text-primary-foreground shadow-[0_0_20px_hsl(var(--primary)/0.5)] transition-all hover:shadow-[0_0_30px_hsl(var(--primary)/0.7)]">
              <Link href="/trip-planner">{t('start_your_trip')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/stations">{t('explore_features')}</Link>
            </Button>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 w-full max-w-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {featureCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
              >
              <Card className={`bg-gradient-to-br ${card.gradient} bg-card/50 backdrop-blur-sm border-border/20 text-left h-full flex flex-col transition-all hover:border-primary/50 hover:shadow-2xl ${card.shadow}`}>
                  <CardHeader className="flex-row items-center gap-4 space-y-0">
                    <motion.div whileHover={{rotate: [0, 15, -15, 0], scale: 1.2}} transition={{duration: 0.4}} className={`p-3 rounded-lg bg-primary/10 ${card.color}`}>
                        <card.icon className="w-8 h-8" style={{ filter: `drop-shadow(0 0 8px currentColor)` }} />
                    </motion.div>
                    <CardTitle className="font-headline text-lg">{t(card.title)}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground text-sm">{t(card.description)}</p>
                  </CardContent>
                   <div className="p-6 pt-0">
                     <Button variant="outline" asChild className="w-full">
                        <Link href={card.href}>{t('view_more')}</Link>
                    </Button>
                   </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

        <motion.div 
          className="mt-16 w-full max-w-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <Card className="bg-card/50 backdrop-blur-sm border-border/20 text-left">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{t('battery_level')}</span>
                <span className="text-primary font-bold">74%</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full bg-muted rounded-full h-2.5">
                  <div className="bg-primary h-2.5 rounded-full" style={{width: "74%"}}></div>
              </div>
              <Button className="w-full mt-4 bg-primary/90 hover:bg-primary text-primary-foreground">
                <Power className="mr-2"/>
                {t('start_charging')}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
