"use client";

import {
  ClerkLoaded,
  ClerkLoading,
  Show,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";
import { Loader, UserCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { LangToggle } from "@/components/lang-toggle";
import { Button } from "@/components/ui/button";
import { t, UI_TEXT } from "@/lib/i18n";
import { useExamkuStore } from "@/store/use-examku-store";

export const Header = () => {
  const router = useRouter();
  const { lang, enterGuestMode } = useExamkuStore();

  const handleGuest = () => {
    enterGuestMode();
    router.push("/courses");
  };

  return (
    <header className="h-20 w-full border-b-2 border-slate-200 px-4">
      <div className="mx-auto flex h-full items-center justify-between lg:max-w-screen-lg">
        <Link
          href="/"
          prefetch
          className="flex items-center gap-x-3 pb-7 pl-2 pt-8"
        >
          <Image
            src="/examku-logo.png"
            alt="Examku Octopus Logo"
            height={50}
            width={50}
            className="rounded-xl object-contain"
          />
          <div>
            <h1 className="text-2xl font-extrabold tracking-wide text-green-600">
              Examku
            </h1>
          </div>
        </Link>

        <div className="flex items-center gap-x-2 sm:gap-x-3">
          <LangToggle compact />

          <Button
            size="sm"
            variant="ghost"
            onClick={handleGuest}
            className="hidden gap-1.5 text-amber-700 hover:bg-amber-50 sm:inline-flex"
          >
            <UserCheck className="h-4 w-4" />
            {t(UI_TEXT.auth.guestMode, lang)}
          </Button>

          <ClerkLoading>
            <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
          </ClerkLoading>
          <ClerkLoaded>
            <Show when="signed-in">
              <UserButton />
            </Show>

            <Show when="signed-out">
              <SignInButton mode="modal">
                <Button size="lg" variant="ghost">
                  {t(UI_TEXT.auth.login, lang)}
                </Button>
              </SignInButton>
            </Show>
          </ClerkLoaded>
        </div>
      </div>
    </header>
  );
};
