
"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  CarFront,
  LayoutDashboard,
  MapPin,
  CalendarClock,
  MessageCircle,
  Wallet,
  User,
  Zap,
  Map as MapIcon,
} from "lucide-react";

import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/trip-planner", icon: CarFront, label: "AI Trip Planner" },
  { href: "/stations", icon: MapPin, label: "Nearby Stations" },
  { href: "/map", icon: MapIcon, label: "Live Map" },
  { href: "/booking", icon: CalendarClock, label: "Slot Booking" },
  { href: "/wallet", icon: Wallet, label: "Wallet" },
];

const bottomNavItems = [
  { href: "/profile", icon: User, label: "Profile" },
];

const GlowingIcon = ({ icon: Icon, isActive }: { icon: React.ElementType, isActive: boolean }) => (
  <Icon className={cn("transition-all", isActive && "text-primary [filter:drop-shadow(0_0_5px_hsl(var(--primary)))]")} />
);

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
            <Zap className="h-8 w-8 text-primary [filter:drop-shadow(0_0_8px_hsl(var(--primary)))]" />
            <span className="font-headline text-2xl font-bold group-data-[collapsible=icon]:hidden">
                Electron Drive
            </span>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-1">
        <SidebarMenu>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    isActive={isActive}
                    tooltip={{ children: item.label, side: "right" }}
                    className={cn(isActive && "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary")}
                  >
                    <GlowingIcon icon={item.icon} isActive={isActive} />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarContent className="mt-auto flex-none">
        <SidebarMenu>
           <SidebarMenuItem>
                <SidebarMenuButton
                    tooltip={{ children: "AI Assistant", side: "right" }}
                    className="text-accent hover:bg-accent/20 hover:text-accent"
                >
                    <MessageCircle className="text-accent [filter:drop-shadow(0_0_5px_hsl(var(--accent)))]" />
                    <span>AI Assistant</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
          {bottomNavItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    isActive={isActive}
                    tooltip={{ children: item.label, side: "right" }}
                    className={cn(isActive && "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary")}
                  >
                    <GlowingIcon icon={item.icon} isActive={isActive} />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
