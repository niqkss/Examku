"use client";

import { Copyright, FileCheck2, Lock, Scale } from "lucide-react";

import { links } from "@/config";
import { t, UI_TEXT } from "@/lib/i18n";
import { useExamkuStore } from "@/store/use-examku-store";

export default function DeclarationPage() {
  const { lang } = useExamkuStore();

  return (
    <div className="mx-auto max-w-[820px] space-y-6 px-4 pb-16">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-neutral-800">
          <Copyright className="h-7 w-7 text-slate-700" />
          {t(UI_TEXT.declaration.title, lang)}
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          {t(UI_TEXT.declaration.subtitle, lang)}
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-extrabold text-amber-900">
          <Scale className="h-5 w-5 shrink-0 text-amber-600" />
          {t(UI_TEXT.declaration.statementHeading, lang)}
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-neutral-700">
          <p>
            <strong>English Declaration:</strong> I hereby declare that{" "}
            <strong>Examku</strong> (including its SPM Form 4 &amp; Form 5
            curriculum organization, student readiness percentage engine,
            multi-year SPM pattern matrix, prediction curation, school paper
            digitizer workflow, and UI branding) is my original project owned by{" "}
            <strong>{links.ownerName}</strong>.
          </p>
          <p>
            <strong>Anti-Plagiarism &amp; Ownership Policy:</strong> No person
            or organization may copy, plagiarize, rebrand, redistribute, or
            submit this application or its original modules as their own work
            without prior written authorization from the creator.
          </p>

          <hr className="my-4" />

          <p>
            <strong>Deklarasi Bahasa Melayu:</strong> Saya dengan ini
            mengisytiharkan bahawa aplikasi <strong>Examku</strong> (termasuk
            susunan kurikulum SPM Tingkatan 4 &amp; 5, formula analisis
            kesediaan pelajar, matriks corak kertas SPM, soalan ramalan, dan
            sistem pendigitalan kertas peperiksaan sekolah) adalah karya asli dan
            hak milik <strong>{links.ownerName}</strong>.
          </p>
          <p>
            <strong>Dasar Anti-Plagiarisme:</strong> Sebarang tindakan meniru,
            memplagiat, menjenamakan semula, atau mengaku aplikasi ini sebagai
            hasil kerja pihak lain tanpa kebenaran bertulis pemilik adalah
            dilarang sama sekali.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border bg-slate-50 p-3 text-xs">
            <FileCheck2 className="h-5 w-5 text-green-600" />
            <div>
              <p className="font-extrabold text-neutral-800">Owner / Creator</p>
              <p className="text-neutral-600">{links.ownerName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border bg-slate-50 p-3 text-xs">
            <Lock className="h-5 w-5 text-indigo-600" />
            <div>
              <p className="font-extrabold text-neutral-800">
                Integrity Status
              </p>
              <p className="text-neutral-600">
                Verified Original • Zero Plagiarism Permitted
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
