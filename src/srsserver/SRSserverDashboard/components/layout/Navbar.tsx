"use client";

import ThemeToggle from "@/src/common components/ui/ThemeToggle";

export default function Navbar() {
  return (
    <header
      className="
        sticky
        top-0
        z-50
        h-20
        border-b
        border-slate-200
        dark:border-slate-800
        bg-white/90
        dark:bg-[#081028]/90
        backdrop-blur
        transition-colors
      "
    >
      <div
        className="
          flex
          h-full
          items-center
          justify-between
          px-4
          md:px-6
        "
      >
        <div className="min-w-0">
          <h1
            className="
              truncate
              text-xl
              md:text-2xl
              font-bold
              text-slate-900
              dark:text-white
            "
          >
            SRS Monitor
          </h1>

          <p
            className="
              mt-1
              hidden
              sm:block
              text-sm
              text-slate-500
              dark:text-slate-400
            "
          >
            Real-time streaming analytics dashboard
          </p>
        </div>

        <div className="flex items-center gap-3">
          
        </div>
      </div>
    </header>
  );
}