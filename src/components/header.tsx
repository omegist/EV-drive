"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Zap } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <SidebarTrigger className="md:hidden" />
        <div className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary" />
            <h1 className="font-headline text-xl font-bold">Electron Drive</h1>
        </div>
    </header>
  );
}
