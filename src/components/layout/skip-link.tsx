"use client";

import { usePathname } from "next/navigation";
import { isEnglishPath } from "@/config/site";

export function SkipLink() {
  const pathname = usePathname();
  const isEn = isEnglishPath(pathname);

  return (
    <a
      href="#main-content"
      className={`sr-only focus:not-sr-only focus:absolute focus:top-4 focus:z-[100] focus:bg-orange focus:px-5 focus:py-3 focus:text-cream ${isEn ? "focus:left-4" : "focus:right-4"}`}
    >
      {isEn ? "Skip to content" : "דלגו לתוכן"}
    </a>
  );
}
