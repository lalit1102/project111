"use client";

import {
  Moon,
  Sun,
} from "lucide-react";

import {
  useTheme,
} from "next-themes";

import {
  useEffect,
  useState,
} from "react";

export default function ThemeToggle() {
  const {
    theme,
    setTheme,
  } = useTheme();

  const [mounted, setMounted] =
    useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="
          w-10
          h-10
          rounded-2xl
          border
          border-slate-300
          dark:border-slate-700
          bg-slate-100
          dark:bg-slate-900
        "
      />
    );
  }

  const isDark =
    theme === "dark";

  return (
    <button
      onClick={() =>
        setTheme(
          isDark
            ? "light"
            : "dark"
        )
      }
      className="
        flex
        items-center
        justify-center
        w-10
        h-10
        rounded-2xl
        border
        border-slate-300
        dark:border-slate-700
        bg-slate-100
        dark:bg-slate-900
        hover:bg-slate-200
        dark:hover:bg-slate-800
        transition
      "
    >
      {isDark ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
}