"use client";

import {
  ClerkLoaded,
  ClerkLoading,
  Show,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";
import {
  BarChart3,
  BookOpen,
  Camera,
  Copyright,
  FileSpreadsheet,
  Loader,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { LangToggle } from "@/components/lang-toggle";
import { Button } from "@/components/ui/button";
import { t, UI_TEXT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useExamkuStore } from "@/store/use-examku-store";

import { SidebarItem } from "./sidebar-item";

type SidebarProps = {
  className?: string;
};

export const Sidebar = ({ className }: SidebarProps) => {
  const { lang } = useExamkuStore();

  return (
    <div
      className={cn(
        "left-0 top-0 flex h-full flex-col overflow-y-auto border-r-2 bg-white px-4 lg:fixed lg:w-[256px]",
        className
      )}
    >
      <Link href="/learn" prefetch>
        <div className="flex items-center gap-x-3 pb-4 pl-2 pt-6">
          <Image
            src="/examku-logo.png"
            alt="Examku Octopus Logo"
            height={48}
            width={48}
            className="rounded-xl object-contain"
          />
          <div>
            <h1 className="text-2xl font-extrabold tracking-wide text-green-600">
              Examku
            </h1>
            <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
              SPM Form 4 &amp; 5
            </p>
          </div>
        </div>
      </Link>

      <div className="mb-3 px-2">
        <LangToggle />
      </div>

      <div className="flex flex-1 flex-col gap-y-1">
        <SidebarItem
          label={t(UI_TEXT.nav.learn, lang)}
          href="/learn"
          iconSrc="/learn.svg"
        />
        <SidebarItem
          label={t(UI_TEXT.nav.subjects, lang)}
          href="/courses"
          icon={<BookOpen className="h-5 w-5 text-sky-600" />}
        />
        <SidebarItem
          label={t(UI_TEXT.nav.analysis, lang)}
          href="/analysis"
          icon={<BarChart3 className="h-5 w-5 text-emerald-600" />}
        />
        <SidebarItem
          label={t(UI_TEXT.nav.patterns, lang)}
          href="/patterns"
          icon={<TrendingUp className="h-5 w-5 text-indigo-600" />}
        />
        <SidebarItem
          label={t(UI_TEXT.nav.predictions, lang)}
          href="/predictions"
          icon={<Sparkles className="h-5 w-5 text-amber-500" />}
        />
        <SidebarItem
          label={t(UI_TEXT.nav.papers, lang)}
          href="/papers"
          icon={<FileSpreadsheet className="h-5 w-5 text-purple-600" />}
        />
        <SidebarItem
          label={t(UI_TEXT.nav.upload, lang)}
          href="/upload"
          icon={<Camera className="h-5 w-5 text-rose-500" />}
        />
        <SidebarItem
          label={t(UI_TEXT.nav.settings, lang)}
          href="/settings"
          icon={<Settings className="h-5 w-5 text-neutral-600" />}
        />
        <SidebarItem
          label={t(UI_TEXT.nav.security, lang)}
          href="/security"
          icon={<ShieldCheck className="h-5 w-5 text-green-600" />}
        />
        <SidebarItem
          label={t(UI_TEXT.nav.declaration, lang)}
          href="/declaration"
          icon={<Copyright className="h-5 w-5 text-slate-500" />}
        />
      </div>

      <div className="mt-4 border-t py-3">
        <ClerkLoading>
          <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
        </ClerkLoading>

        <ClerkLoaded>
          <Show when="signed-in">
            <div className="flex items-center gap-3 px-2">
              <UserButton
                appearance={{
                  elements: {
                    userButtonPopoverCard: { pointerEvents: "initial" },
                  },
                }}
              />
              <span className="text-xs font-bold text-neutral-600">
                SPM Account
              </span>
            </div>
          </Show>

          <Show when="signed-out">
            <div className="space-y-2 px-1">
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-800">
                {t(UI_TEXT.auth.guestBadge, lang)}
              </div>
              <SignInButton mode="modal">
                <Button size="sm" variant="primaryOutline" className="w-full">
                  {t(UI_TEXT.auth.signInNow, lang)}
                </Button>
              </SignInButton>
            </div>
          </Show>
        </ClerkLoaded>
      </div>
    </div>
  );
};
