"use client";

import {
  Moon,
  Sun,
} from "lucide-react";

import {
  useThemeStore,
} from "@/store/themeStore";

export default function ThemeToggle() {

  const theme =
    useThemeStore(
      (state) =>
        state.theme
    );

  const toggleTheme =
    useThemeStore(
      (state) =>
        state.toggleTheme
    );

  return (

    <button
      onClick={
        toggleTheme
      }
      className="hover:scale-110 transition"
    >

      {
        theme === "dark"

          ? <Sun size={22} />

          : <Moon size={22} />
      }

    </button>

  );
}