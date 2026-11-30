"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";

import { XIcon } from "lucide-react";
import Link from "next/link";

type BannerProps = {
  hide: boolean;
  setHide: Dispatch<SetStateAction<boolean>>;
};

const BANNER_KEY = "hide-examku-banner";

const Banner = ({ hide, setHide }: BannerProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const hideBanner = localStorage.getItem(BANNER_KEY);
    if (hideBanner) return;
    setHide(false);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBannerClose = () => {
    setHide(true);
    localStorage.setItem(BANNER_KEY, "1");
  };

  if (hide || isScrolled) return null;

  return (
    <div
      id="sticky-banner"
      className="fixed left-0 top-0 z-50 block h-14 w-full bg-secondary p-2.5 opacity-[0.98] shadow-md sm:h-10"
    >
      <div className="relative flex w-full items-center justify-center">
        <p className="text-center text-xs font-medium text-neutral-700 sm:text-sm">
          🇲🇾 <strong>Examku SPM</strong> — Form 4 &amp; Form 5 Interactive Exam Prep.{" "}
          <Link
            href="/declaration"
            className="font-bold text-green-700 underline hover:opacity-75"
          >
            Original Work &amp; Anti-Plagiarism Notice
          </Link>
        </p>

        <button
          data-dismiss-target="#sticky-banner"
          onClick={handleBannerClose}
          type="button"
          className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full border border-gray-300 bg-white p-1 opacity-80 hover:opacity-90"
        >
          <XIcon className="size-3" strokeWidth={3} />
          <span className="sr-only">Close banner</span>
        </button>
      </div>
    </div>
  );
};

export default Banner;
