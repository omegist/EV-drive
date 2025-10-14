"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ scale: 0, y: 100 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1, type: "spring" }}
        className="fixed bottom-6 right-6 z-40"
      >
        <Button
          size="icon"
          className="rounded-full w-16 h-16 bg-accent text-accent-foreground shadow-lg shadow-accent/40 transition-all hover:bg-accent/90 hover:shadow-accent/60"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Assistant"
        >
          <MessageCircle className="w-8 h-8" />
        </Button>
      </motion.div>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="w-full sm:max-w-md bg-background/90 backdrop-blur-xl border-l border-accent/20 flex flex-col">
          <SheetHeader>
            <SheetTitle className="font-headline text-2xl flex items-center gap-2 text-accent [text-shadow:0_0_8px_hsl(var(--accent)/0.5)]">
              <MessageCircle className="w-6 h-6" />
              AI Assistant
            </SheetTitle>
            <SheetDescription>
              Your personal guide to the world of EV. Ask me anything!
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto p-4 my-4 space-y-4 rounded-lg bg-black/20">
            {/* Chat messages will go here */}
            <div className="flex items-start gap-3">
              <Avatar className="w-8 h-8 border-2 border-accent">
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
              <div className="bg-accent/20 p-3 rounded-lg rounded-tl-none max-w-[80%]">
                <p className="text-sm">Hello! How can I help you navigate your journey today?</p>
              </div>
            </div>
             <div className="flex items-start gap-3 justify-end">
              <div className="bg-primary/20 p-3 rounded-lg rounded-tr-none max-w-[80%]">
                <p className="text-sm">I want to plan a trip from LA to San Francisco.</p>
              </div>
               <Avatar className="w-8 h-8 border-2 border-primary">
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
            </div>
          </div>
          <div className="p-1 border-t border-border mt-auto">
            <form className="flex items-center gap-2">
              <Input
                type="text"
                placeholder="Ask about routes, stations..."
                className="flex-1 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <Button type="submit" size="icon" className="bg-accent hover:bg-accent/90">
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
