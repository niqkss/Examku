import Link from "next/link";

import { LangToggle } from "./lang-toggle";
import { MobileSidebar } from "./mobile-sidebar";

export const MobileHeader = () => {
  return (
    <nav className="fixed top-0 z-50 flex h-[50px] w-full items-center justify-between border-b bg-green-500 px-4 lg:hidden">
      <div className="flex items-center gap-3">
        <MobileSidebar />
        <Link href="/learn" className="text-lg font-extrabold text-white">
          Examku
        </Link>
      </div>
      <LangToggle compact />
    </nav>
  );
};
