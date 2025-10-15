
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { useTranslation } from "@/context/translation-context";

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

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
          aria-label={t('open_ai_assistant')}
        >
          <MessageCircle className="w-8 h-8" />
        </Button>
      </motion.div>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="w-full sm:max-w-md bg-background/90 backdrop-blur-xl border-l border-accent/20 flex flex-col">
          <SheetHeader>
            <SheetTitle className="font-headline text-2xl flex items-center gap-2 text-accent [text-shadow:0_0_8px_hsl(var(--accent)/0.5)]">
              <MessageCircle className="w-6 h-6" />
              {t('ai_assistant')}
            </SheetTitle>
            <SheetDescription>
              {t('your_personal_guide_to_the_world_of_ev')}
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto p-4 my-4 space-y-4 rounded-lg bg-black/20">
            {/* Chat messages will go here */}
            <div className="flex items-start gap-3">
              <Avatar className="w-8 h-8 border-2 border-accent">
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
              <div className="bg-accent/20 p-3 rounded-lg rounded-tl-none max-w-[80%]">
                <p className="text-sm">{t('hello_how_can_i_help')}</p>
              </div>
            </div>
             <div className="flex items-start gap-3 justify-end">
              <div className="bg-primary/20 p-3 rounded-lg rounded-tr-none max-w-[80%]">
                <p className="text-sm">{t('i_want_to_plan_a_trip')}</p>
              </div>
               <Avatar className="w-8 h-8 border-2 border-primary">
                <AvatarFallback>{t('me')}</AvatarFallback>
              </Avatar>
            </div>
          </div>
          <div className="p-1 border-t border-border mt-auto">
            <form className="flex items-center gap-2">
              <Input
                type="text"
                placeholder={t('ask_about_routes')}
                className="flex-1 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <Button type="submit" size="icon" className="bg-accent hover:bg-accent/90">
                <Send className="h-4 w-4" />
                <span className="sr-only">{t('send')}</span>
              </Button>
            </form>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
