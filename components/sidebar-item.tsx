"use client";

import type { ReactNode } from "react";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";

type SidebarItemProps = {
  label: string;
  iconSrc?: string;
  icon?: ReactNode;
  href: string;
  onNavigate?: () => void;
};

export const SidebarItem = ({
  label,
  iconSrc,
  icon,
  href,
  onNavigate,
}: SidebarItemProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Button
      variant={isActive ? "sidebarOutline" : "sidebar"}
      className="h-[46px] justify-start px-3"
      asChild
    >
      <Link href={href} prefetch onClick={onNavigate}>
        {iconSrc ? (
          <Image
            src={iconSrc}
            alt={label}
            className="mr-4"
            height={26}
            width={26}
          />
        ) : (
          <span className="mr-4 flex h-[26px] w-[26px] items-center justify-center">
            {icon}
          </span>
        )}
        <span className="truncate text-sm">{label}</span>
      </Link>
    </Button>
  );
};
