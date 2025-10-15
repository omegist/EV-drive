
"use client";

import * as React from "react";
import Header from "@/components/header";
import { TranslationProvider } from "@/context/translation-context";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <TranslationProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          {children}
        </main>
      </div>
    </TranslationProvider>
  );
}
