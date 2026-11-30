"use client";

import {
  ClerkLoaded,
  ClerkLoading,
  Show,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";
import { Loader, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { t, UI_TEXT } from "@/lib/i18n";
import { useExamkuStore } from "@/store/use-examku-store";

export default function MarketingPage() {
  const router = useRouter();
  const { lang, enterGuestMode } = useExamkuStore();

  const handleGuestStart = () => {
    enterGuestMode();
    router.push("/courses");
  };

  return (
    <div className="mx-auto flex w-full max-w-[1040px] flex-1 flex-col items-center justify-center gap-8 p-6 lg:flex-row">
      <div className="relative mb-4 h-[250px] w-[250px] lg:mb-0 lg:h-[400px] lg:w-[400px]">
        <Image
          src="/examku-hero.png"
          alt="Examku SPM Octopus & Students"
          fill
          className="rounded-3xl object-contain"
        />
      </div>

      <div className="flex flex-col items-center gap-y-6 lg:items-start">
        <div className="inline-flex items-center gap-2 rounded-full border border-green-300 bg-green-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-green-700">
          <Sparkles className="h-3.5 w-3.5" />
          SPM Form 4 &amp; Form 5 • BM / EN
        </div>

        <h1 className="max-w-[500px] text-center text-2xl font-extrabold text-neutral-700 lg:text-left lg:text-3xl">
          {t(UI_TEXT.tagline, lang)}
        </h1>

        <div className="flex w-full max-w-[350px] flex-col items-center gap-y-3">
          <Button
            size="lg"
            variant="secondary"
            className="w-full gap-2"
            onClick={handleGuestStart}
          >
            <UserCheck className="h-5 w-5" />
            {t(UI_TEXT.auth.guestMode, lang)}
          </Button>
          <p className="text-center text-xs font-medium text-neutral-500">
            {t(UI_TEXT.auth.guestModeDesc, lang)}
          </p>

          <ClerkLoading>
            <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
          </ClerkLoading>

          <ClerkLoaded>
            <Show when="signed-in">
              <Button size="lg" variant="primary" className="w-full" asChild>
                <Link href="/learn" prefetch>
                  {t(UI_TEXT.auth.continueLearning, lang)}
                </Link>
              </Button>
            </Show>

            <Show when="signed-out">
              <SignUpButton mode="modal">
                <Button size="lg" variant="primary" className="w-full">
                  {t(UI_TEXT.auth.getStarted, lang)}
                </Button>
              </SignUpButton>

              <SignInButton mode="modal">
                <Button size="lg" variant="primaryOutline" className="w-full">
                  {t(UI_TEXT.auth.haveAccount, lang)}
                </Button>
              </SignInButton>
            </Show>
          </ClerkLoaded>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-semibold text-neutral-500">
          <Link
            href="/declaration"
            className="underline decoration-dotted hover:text-neutral-800"
          >
            © Examku — Original &amp; Anti-Plagiarism Declaration
          </Link>
          <Link
            href="/security"
            className="inline-flex items-center gap-1 text-green-700 hover:underline"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Security Audited
          </Link>
        </div>
      </div>
    </div>
  );
}
