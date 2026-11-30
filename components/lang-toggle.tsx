"use client";

import { Languages } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useExamkuStore } from "@/store/use-examku-store";

type LangToggleProps = {
  compact?: boolean;
};

export const LangToggle = ({ compact = false }: LangToggleProps) => {
  const { lang, setLang } = useExamkuStore();

  const toggle = () => setLang(lang === "en" ? "ms" : "en");

  return (
    <Button
      type="button"
      size="sm"
      variant="primaryOutline"
      onClick={toggle}
      className="gap-1.5 font-bold"
      title="Switch between English & Bahasa Melayu"
    >
      <Languages className="h-4 w-4" />
      {compact
        ? lang === "en"
          ? "EN → BM"
          : "BM → EN"
        : lang === "en"
          ? "English (Switch BM)"
          : "Bahasa Melayu (Tukar EN)"}
    </Button>
  );
};
