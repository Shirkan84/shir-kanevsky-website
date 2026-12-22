import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { ExternalLinkIcon, SocialLinks } from "@/components/ui/social-links";
import { siteConfig, storyClubEn } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Contact | Shir Kanevsky" },
  description: "Write to Shir Kanevsky about the book 2%, lecture bookings, writing guidance, and creative collaborations.",
  alternates: {
    canonical: "/en/contact",
    languages: { he: "/contact", en: "/en/contact" },
  },
  openGraph: {
    title: "Contact | Shir Kanevsky",
    description: "Write to Shir Kanevsky about the book 2%, lecture bookings, writing guidance, and creative collaborations.",
    url: "/en/contact",
    locale: "en_US",
  },
};

export default function ContactPageEn() {
  return (
    <section className="dark-chapter relative min-h-[calc(100svh-5rem)] overflow-hidden text-cream">
      <div className="fine-grid absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="absolute right-[12%] top-0 h-40 w-px bg-orange" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-5xl items-center px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <p className="mb-7 flex items-center gap-3 text-sm font-semibold tracking-[0.13em] text-gold before:h-px before:w-10 before:bg-orange">Contact</p>
          <h1 className="max-w-4xl text-5xl leading-[1.08] font-semibold tracking-[-0.025em] sm:text-7xl">Do you have an idea, a question, or a lecture invitation?</h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-cream/65">You’re welcome to write about the book, lectures, writing guidance, or any creative collaboration.</p>
          <Link href={`mailto:${siteConfig.email}`} className="group mt-12 inline-flex items-center gap-3 border-b border-orange pb-2 text-lg text-gold transition-colors hover:text-cream" dir="ltr">
            {siteConfig.email}
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
          <div className="mt-12 border-t border-cream/15 pt-8">
            <p className="text-sm tracking-[0.1em] text-cream/60">You can also find me here</p>
            <SocialLinks className="mt-5" linkClassName="text-cream/65 hover:border-orange/60 hover:text-orange" />
            <a
              href={storyClubEn.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-sm text-gold transition-colors hover:text-orange"
            >
              Visit StoryClub
              <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><ExternalLinkIcon /></span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
