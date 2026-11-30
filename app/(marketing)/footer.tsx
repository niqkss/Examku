import Link from "next/link";

import { SPM_SUBJECTS } from "@/lib/spm-data";

export const Footer = () => {
  return (
    <footer className="w-full border-t-2 border-slate-200 bg-slate-50/70 px-4 py-4">
      <div className="mx-auto flex max-w-screen-lg flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {SPM_SUBJECTS.map((sub) => (
            <Link
              key={sub.id}
              href="/learn"
              className="inline-flex items-center gap-1.5 rounded-lg border bg-white px-3 py-1.5 text-xs font-bold text-neutral-700 shadow-sm transition hover:bg-green-50"
            >
              <span>{sub.emoji}</span>
              <span>{sub.shortTitle.en}</span>
            </Link>
          ))}
        </div>

        <p className="text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} <strong>Examku</strong> (Aiman / Niqkss) — Original SPM Platform. Unauthorized copying or plagiarism is strictly prohibited.{" "}
          <Link href="/declaration" className="font-semibold underline">
            Read Declaration
          </Link>
        </p>
      </div>
    </footer>
  );
};
