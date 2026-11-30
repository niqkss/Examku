"use client";

import {
  ClerkLoaded,
  Show,
  SignInButton,
  SignOutButton,
  SignUpButton,
} from "@clerk/nextjs";
import { Languages, RotateCcw, Settings, Shield, UserCheck } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { t, UI_TEXT } from "@/lib/i18n";
import { useExamkuStore } from "@/store/use-examku-store";

export default function SettingsPage() {
  const { lang, setLang, isGuest, enterGuestMode, resetLocalProgress } =
    useExamkuStore();

  return (
    <div className="mx-auto max-w-[780px] space-y-6 px-4 pb-16">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-neutral-800">
          <Settings className="h-7 w-7 text-neutral-700" />
          {t(UI_TEXT.settings.title, lang)}
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          {t(UI_TEXT.settings.subtitle, lang)}
        </p>
      </div>

      {/* Bilingual Language Setting */}
      <div className="space-y-4 rounded-2xl border-2 bg-white p-6">
        <div className="flex items-center gap-2 text-lg font-extrabold text-neutral-800">
          <Languages className="h-5 w-5 text-green-600" />
          {t(UI_TEXT.settings.languageTitle, lang)}
        </div>
        <p className="text-sm text-neutral-500">
          {t(UI_TEXT.settings.languageDesc, lang)}
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Button
            size="lg"
            variant={lang === "en" ? "secondary" : "primaryOutline"}
            onClick={() => {
              setLang("en");
              toast.success("Language switched to English");
            }}
          >
            🇬🇧 {t(UI_TEXT.settings.englishLabel, lang)}
          </Button>
          <Button
            size="lg"
            variant={lang === "ms" ? "secondary" : "primaryOutline"}
            onClick={() => {
              setLang("ms");
              toast.success("Bahasa ditukar ke Bahasa Melayu");
            }}
          >
            🇲🇾 {t(UI_TEXT.settings.malayLabel, lang)}
          </Button>
        </div>
      </div>

      {/* Account & Guest Mode */}
      <div className="space-y-4 rounded-2xl border-2 bg-white p-6">
        <div className="flex items-center gap-2 text-lg font-extrabold text-neutral-800">
          <UserCheck className="h-5 w-5 text-amber-600" />
          {t(UI_TEXT.settings.accountTitle, lang)}
        </div>

        <ClerkLoaded>
          <Show when="signed-in">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="text-sm font-bold text-green-800">
                {lang === "ms"
                  ? "Anda log masuk dengan akaun Clerk."
                  : "You are signed in with your Clerk account."}
              </p>
              <SignOutButton>
                <Button variant="dangerOutline" size="sm">
                  {lang === "ms" ? "Log Keluar" : "Sign Out"}
                </Button>
              </SignOutButton>
            </div>
          </Show>

          <Show when="signed-out">
            <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm font-bold text-amber-900">
                {isGuest
                  ? t(UI_TEXT.auth.guestPrompt, lang)
                  : t(UI_TEXT.auth.guestModeDesc, lang)}
              </p>
              <div className="flex flex-wrap gap-2">
                {!isGuest && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      enterGuestMode();
                      toast.success("Guest mode active");
                    }}
                  >
                    {t(UI_TEXT.auth.guestMode, lang)}
                  </Button>
                )}
                <SignInButton mode="modal">
                  <Button size="sm" variant="primary">
                    {t(UI_TEXT.auth.login, lang)}
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button size="sm" variant="primaryOutline">
                    {t(UI_TEXT.auth.getStarted, lang)}
                  </Button>
                </SignUpButton>
              </div>
            </div>
          </Show>
        </ClerkLoaded>
      </div>

      {/* Reset Local Progress & Quick Links */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 bg-slate-50 p-5">
        <Button
          size="sm"
          variant="dangerOutline"
          className="gap-1.5"
          onClick={() => {
            resetLocalProgress();
            toast.success(t(UI_TEXT.settings.resetConfirm, lang));
          }}
        >
          <RotateCcw className="h-4 w-4" />
          {t(UI_TEXT.settings.resetProgress, lang)}
        </Button>

        <div className="flex gap-2">
          <Button size="sm" variant="ghost" asChild className="gap-1.5">
            <Link href="/security">
              <Shield className="h-4 w-4 text-green-600" />
              {t(UI_TEXT.nav.security, lang)}
            </Link>
          </Button>
          <Button size="sm" variant="ghost" asChild>
            <Link href="/declaration">{t(UI_TEXT.nav.declaration, lang)}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
