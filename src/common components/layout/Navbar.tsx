"use client";

import { usePlatformStore } from "@/src/stores/usePlatformStore";
import ThemeToggle from "../ui/ThemeToggle";

export default function Navbar() {
  const { platform, setPlatform } = usePlatformStore();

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
        {/* Left Side */}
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
            {platform === "srs" ? "SRS Monitor" : "MediaMTX Monitor"}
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

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* SRS Button */}
          <button
            onClick={() => setPlatform("srs")}
            className={`
              rounded-lg
              px-4
              py-2
              text-sm
              font-medium
              transition-all
              ${
                platform === "srs"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }
            `}
          >
            SRS
          </button>

          {/* MediaMTX Button */}
          <button
            onClick={() => setPlatform("mediamtx")}
            className={`
              rounded-lg
              px-4
              py-2
              text-sm
              font-medium
              transition-all
              ${
                platform === "mediamtx"
                  ? "bg-green-600 text-white"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }
            `}
          >
            MediaMTX
          </button>

        </div>
        <ThemeToggle />

      </div>
    </header>
  );
}