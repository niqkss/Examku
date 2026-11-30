"use client";

import { useEffect } from "react";

import { useExamkuStore } from "@/store/use-examku-store";

export const ThemeSync = () => {
  const { theme } = useExamkuStore();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return null;
};
