export const siteConfig = {
  name: "שיר קנבסקי",
  description: "כתיבה, הרצאות, יצירה ובינה מלאכותית",
  email: "shir.kanevsky@gmail.com",
};

export const earlyRegistration = {
  href: "https://docs.google.com/forms/d/e/1FAIpQLSeKNjug2cJG5d1PO-HXNAVLlRueVfSbfpAX8ZV9YWT9deSB3A/viewform",
  label: "להרשמה מוקדמת ל-2%",
};

export const storyClub = {
  name: "StoryClub",
  description: "ספרייה דיגיטלית עצמאית שיצרתי לסיפורים, כתיבה והשראה.",
  href: "https://storyclub.vercel.app/",
};

export const socialLinks = [
  {
    platform: "instagram",
    label: "Instagram - Shir Kanevsky",
    href: "https://www.instagram.com/shirkanevsky/",
  },
  {
    platform: "linkedin",
    label: "LinkedIn - Shir Kanevsky",
    href: "https://www.linkedin.com/in/shirkan1984",
  },
  {
    platform: "facebook",
    label: "Facebook - Shir Kanevsky",
    href: "https://www.facebook.com/shir.kanevsky",
  },
] as const;

export const navigation = [
  { href: "/", label: "בית" },
  { href: "/book", label: "הספר 2%" },
  { href: "/lectures", label: "הרצאות" },
  { href: "/writing-guidance", label: "ליווי כתיבה" },
  { href: "/about", label: "אודות" },
  { href: "/contact", label: "יצירת קשר" },
] as const;

export const siteConfigEn = {
  name: "Shir Kanevsky",
  description: "Writing, lectures, creation and artificial intelligence",
  email: siteConfig.email,
};

export const earlyRegistrationEn = {
  href: earlyRegistration.href,
  label: "Register early for 2%",
  note: "(registration form in Hebrew)",
};

export const storyClubEn = {
  name: "StoryClub",
  description: "An independent digital library I created for stories, writing and inspiration.",
  href: storyClub.href,
};

export const navigationEn = [
  { href: "/en", label: "Home" },
  { href: "/en/book", label: "The Book 2%" },
  { href: "/en/lectures", label: "Lectures" },
  { href: "/en/writing-guidance", label: "Writing Guidance" },
  { href: "/en/about", label: "About" },
  { href: "/en/contact", label: "Contact" },
] as const;

export const footerNavigationEn = [
  { href: "/en/about", label: "About" },
  { href: "/en/book", label: "The Book 2%" },
  { href: "/en/lectures", label: "Lectures" },
  { href: "/en/writing-guidance", label: "Writing Guidance" },
  { href: "/en/contact", label: "Contact" },
] as const;

/** Maps a Hebrew path to its English twin and back ("/book" <-> "/en/book", "/" <-> "/en"). */
export function toEnglishPath(pathname: string): string {
  if (pathname === "/") return "/en";
  if (pathname === "/en" || pathname.startsWith("/en/")) return pathname;
  return `/en${pathname}`;
}

export function toHebrewPath(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}

export function isEnglishPath(pathname: string | null): boolean {
  return pathname === "/en" || (pathname?.startsWith("/en/") ?? false);
}
