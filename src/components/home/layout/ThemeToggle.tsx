"use client";

import { Moon, Sun } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

export default function ThemeToggle() {
  const { t } = useLang();

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("ateliergo:theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      aria-label={t("theme.toggle")}
      className="rounded-full p-2 text-brand-700 hover:bg-brand-100"
    >
      <Moon className="h-5 w-5 dark:hidden" />
      <Sun className="hidden h-5 w-5 dark:block" />
    </button>
  );
}