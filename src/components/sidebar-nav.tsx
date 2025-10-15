
"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  CarFront,
  LayoutDashboard,
  MapPin,
  CalendarClock,
  Wallet,
  User,
  Map as MapIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/context/translation-context";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "home" },
  { href: "/trip-planner", icon: CarFront, label: "ai_trip_planner" },
  { href: "/stations", icon: MapPin, label: "nearby_stations" },
  { href: "/map", icon: MapIcon, label: "live_map" },
  { href: "/booking", icon: CalendarClock, label: "slot_booking" },
  { href: "/wallet", icon: Wallet, label: "wallet" },
  { href: "/profile", icon: User, label: "profile" },
];

export default function SidebarNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <nav className="flex flex-col md:flex-row gap-2 md:gap-4 lg:gap-6">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
              "md:flex-col md:gap-1 md:h-auto md:p-2 md:bg-transparent",
              isActive && "text-primary bg-primary/10 md:bg-transparent",
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-base md:text-sm">{t(item.label)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
