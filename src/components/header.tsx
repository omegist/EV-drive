
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Zap, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import SidebarNav from "./sidebar-nav";
import { useTranslation } from "@/context/translation-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useTranslation();

  return (
    <header className="sticky top-0 z-50 flex h-20 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
          <span className="sr-only">Toggle menu</span>
        </Button>
        <Link href="/dashboard" className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary [filter:drop-shadow(0_0_8px_hsl(var(--primary)))]" />
            <h1 className="font-headline text-xl font-bold">EV Portal</h1>
        </Link>
      </div>

      <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Globe className="h-5 w-5" />
                <span className="sr-only">Change language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLanguage("en")}>
                English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("hi")}>
                हिंदी (Hindi)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button asChild>
            <Link href="/profile">{t('my_account')}</Link>
          </Button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-0 left-0 h-screen w-full max-w-xs bg-background/95 backdrop-blur-sm shadow-lg"
          >
            <div className="flex h-full flex-col p-4">
              <div className="flex items-center justify-between border-b pb-4">
                 <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                    <Zap className="h-6 w-6 text-primary [filter:drop-shadow(0_0_8px_hsl(var(--primary)))]" />
                    <h1 className="font-headline text-xl font-bold">EV Portal</h1>
                </Link>
                <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
                    <X />
                    <span className="sr-only">Close menu</span>
                </Button>
              </div>
                <div className="mt-8" onClick={() => setIsMenuOpen(false)}>
                    <SidebarNav />
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
