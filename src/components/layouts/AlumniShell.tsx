"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

export function AlumniShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <>
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-gutter h-16 max-w-container-max mx-auto bg-surface-container/80 backdrop-blur-xl border-b border-white/5 shadow-sm">
        <div className="flex items-center">
          <span className="text-headline-md font-headline-md font-bold text-primary tracking-tight">VIT.alumni</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/alumni/dashboard" className={cn("border-b-2 pb-1 flex flex-col justify-center h-16 transition-colors duration-200", pathname === "/alumni/dashboard" ? "text-primary border-primary font-bold" : "text-on-surface-variant border-transparent hover:text-primary font-medium")}>
            Threads
          </Link>
          <Link href="/alumni/questions" className={cn("pb-1 border-b-2 flex flex-col justify-center h-16 transition-colors duration-200", pathname === "/alumni/questions" ? "text-primary border-primary font-bold" : "text-on-surface-variant border-transparent hover:text-primary font-medium")}>
            Questions Board
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={handleSignOut} className="text-on-surface-variant hover:text-error transition-colors duration-200 p-2 rounded-full hover:bg-white/5" title="Sign out">
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </header>

      <main className="pt-24 pb-24 md:pb-12 px-4 md:px-gutter max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-lg relative min-h-screen">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-safe md:hidden bg-surface-container-high/80 border-t border-white/5 backdrop-blur-xl shadow-sm rounded-t-xl">
        <Link href="/alumni/dashboard" className="flex flex-col items-center justify-center text-primary bg-primary/10 rounded-xl px-3 py-1">
          <span className="material-symbols-outlined">forum</span>
          <span className="text-label-sm font-label-sm mt-1">Threads</span>
        </Link>
        <Link href="/alumni/questions" className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-white/5 px-3 py-1 rounded-xl">
          <span className="material-symbols-outlined">list_alt</span>
          <span className="text-label-sm font-label-sm mt-1">Questions</span>
        </Link>
      </nav>
    </>
  );
}
