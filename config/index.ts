import type { Metadata } from "next";

export const siteConfig: Metadata = {
  title: "Examku — SPM Form 4 & Form 5 Interactive Learning",
  icons: {
    icon: "/examku-logo.png",
    shortcut: "/examku-logo.png",
    apple: "/examku-logo.png",
  },
  description:
    "Examku: Duolingo-style SPM Form 4 & Form 5 exam prep featuring chapter quizzes, readiness analysis, past-year SPM patterns, MRSM/SBP papers, and bilingual BM/EN support.",
  keywords: [
    "examku",
    "spm",
    "form 4",
    "form 5",
    "sejarah",
    "sains",
    "matematik",
    "pendidikan islam",
    "physics",
    "chemistry",
    "biology",
    "addmaths",
    "mrsm",
    "sbp",
    "malaysia",
  ] as Array<string>,
  authors: {
    name: "Aiman (Niqkss)",
    url: "https://github.com/niqkss/Examku",
  },
} as const;

export const links = {
  sourceCode: "https://github.com/niqkss/Examku",
  ownerName: "Aiman (Niqkss)",
} as const;
