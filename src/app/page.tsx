
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import StartupAnimation from "@/components/startup-animation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/dashboard');
    }, 4500); 

    return () => clearTimeout(timer);
  }, [router]);

  return <StartupAnimation onAnimationComplete={() => router.push('/dashboard')} />;
}
