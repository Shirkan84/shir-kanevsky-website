"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "../../../pic/Logo.jpeg";
import { isEnglishPath, navigation, navigationEn, siteConfig, siteConfigEn, toEnglishPath, toHebrewPath } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const isEn = isEnglishPath(pathname);
  const navItems = isEn ? navigationEn : navigation;
  const switchHref = isEn ? toHebrewPath(pathname ?? "/en") : toEnglishPath(pathname ?? "/");

  return (
    <header dir={isEn ? "ltr" : undefined} className="sticky top-0 z-50 border-b border-plum/12 bg-paper/90 backdrop-blur-lg">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl flex-col justify-center gap-3 overflow-hidden px-5 py-3 md:flex-row md:items-center md:justify-start md:gap-12 md:px-10 md:py-4">
        <Link href={isEn ? "/en" : "/"} className="group flex w-fit max-w-full shrink-0 items-center" aria-label={isEn ? "Shir Kanevsky, home page" : `${siteConfig.name}, דף הבית`}>
          <Image
            src={logo}
            alt={isEn ? "Shir Kanevsky's logo" : "הלוגו של שיר קנבסקי"}
            priority
            sizes="(max-width: 640px) 128px, 170px"
            className="h-9 w-auto max-w-full object-contain transition-opacity duration-300 group-hover:opacity-80 sm:h-12"
          />
          <span className="sr-only">{isEn ? siteConfigEn.name : siteConfig.name}</span>
        </Link>
        <nav aria-label={isEn ? "Main navigation" : "ניווט ראשי"} className="w-full max-w-full pb-1 md:w-auto md:pb-0">
          <ul className="grid grid-cols-3 items-center gap-x-5 gap-y-2.5 text-base font-medium text-copper md:flex md:min-w-max md:gap-8 md:text-[1.0625rem] lg:gap-9">
            {navItems.map((item) => {
              const isRoot = item.href === "/" || item.href === "/en";
              const isActive = isRoot ? pathname === item.href : (pathname?.startsWith(item.href) ?? false);

              return (
                <li key={item.href}>
                  <Link
                    className={`relative inline-flex min-h-11 items-center py-2 transition-colors duration-300 after:absolute after:bottom-1 after:right-0 after:h-px after:bg-orange after:transition-all after:duration-300 hover:text-plum hover:after:w-full ${isActive ? "text-plum after:w-full" : "after:w-0"}`}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex md:ms-auto">
          <Link
            href={switchHref}
            lang={isEn ? "he" : "en"}
            className="inline-flex min-h-11 items-center border border-plum/25 px-4 py-2 text-sm font-semibold tracking-[0.08em] text-plum transition-colors duration-300 hover:border-orange hover:text-copper"
            aria-label={isEn ? "לצפייה באתר בעברית" : "View this site in English"}
          >
            {isEn ? "עברית" : "EN"}
          </Link>
        </div>
      </div>
    </header>
  );
}
