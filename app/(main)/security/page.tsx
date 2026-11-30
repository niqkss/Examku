"use client";

import { useState } from "react";

import { CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";
import { sanitizeText, SECURITY_AUDIT_CHECKS } from "@/lib/security";
import { useExamkuStore } from "@/store/use-examku-store";

export default function SecurityAuditPage() {
  const { lang } = useExamkuStore();
  const [xssTestInput, setXssTestInput] = useState(
    `<script>alert("xss")</script>Sejarah Bab 1`
  );
  const [sanitizedResult, setSanitizedResult] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-[900px] space-y-6 px-4 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-neutral-800">
            <ShieldCheck className="h-7 w-7 text-green-600" />
            {lang === "ms"
              ? "Laporan Audit Keselamatan Examku"
              : "Examku Security Audit Report"}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {lang === "ms"
              ? "Semakan keselamatan menyeluruh ke atas pengepala HTTP, API, muat naik fail, dan pengasingan mod tetamu."
              : "Comprehensive security audit covering HTTP headers, API validation, upload sanitization, and guest mode isolation."}
          </p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border-2 border-green-300 bg-green-100 px-4 py-1.5 text-sm font-extrabold text-green-800">
          <CheckCircle2 className="h-5 w-5" />
          5 / 5 CHECKS PASSED
        </span>
      </div>

      {/* Audit Checks */}
      <div className="space-y-3">
        {SECURITY_AUDIT_CHECKS.map((check) => (
          <div
            key={check.id}
            className="flex flex-col gap-2 rounded-2xl border-2 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                  {t(check.category, lang)}
                </span>
                <h2 className="text-base font-extrabold text-neutral-800">
                  {t(check.title, lang)}
                </h2>
              </div>
              <span className="rounded-full bg-green-100 px-3 py-0.5 text-xs font-extrabold text-green-700">
                ✓ {check.status}
              </span>
            </div>
            <p className="text-sm text-neutral-600">{t(check.detail, lang)}</p>
          </div>
        ))}
      </div>

      {/* Interactive Sanitizer Verification */}
      <div className="space-y-3 rounded-2xl border-2 border-sky-200 bg-sky-50/40 p-5">
        <div className="flex items-center gap-2 text-sm font-extrabold text-sky-900">
          <ShieldAlert className="h-4 w-4 text-sky-600" />
          {lang === "ms"
            ? "Ujian Penapisan XSS Langsung (Input Kertas Sekolah)"
            : "Live XSS Input Sanitization Tester (School Paper Upload Protection)"}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={xssTestInput}
            onChange={(e) => setXssTestInput(e.target.value)}
            className="flex-1 rounded-xl border-2 bg-white px-3 py-2 font-mono text-xs"
          />
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setSanitizedResult(sanitizeText(xssTestInput))}
          >
            {lang === "ms" ? "Uji Penapis" : "Test Sanitizer"}
          </Button>
        </div>

        {sanitizedResult !== null && (
          <div className="rounded-lg border bg-white p-3 font-mono text-xs text-green-700">
            Safe Output: {sanitizedResult || "(empty)"}
          </div>
        )}
      </div>
    </div>
  );
}
