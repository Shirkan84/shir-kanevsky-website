import type { ReactNode } from "react";

export default function EnglishLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div dir="ltr" lang="en" className="text-left">
      {children}
    </div>
  );
}
