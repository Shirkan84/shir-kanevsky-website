import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import shirkanPortrait from "../../../../pic/shirkan-author-v2.jpeg";
import { Reveal } from "@/components/ui/reveal";
import { ExternalLinkIcon } from "@/components/ui/social-links";
import { storyClubEn } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "About | Shir Kanevsky" },
  description: "About Shir Kanevsky — author, creator, and a woman of technology.",
  alternates: {
    canonical: "/en/about",
    languages: { he: "/about", en: "/en/about" },
  },
  openGraph: {
    title: "About | Shir Kanevsky",
    description: "About Shir Kanevsky — author, creator, and a woman of technology.",
    url: "/en/about",
    locale: "en_US",
  },
};

export default function AboutPageEn() {
  return (
    <>
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute right-0 top-0 hidden h-full w-[32%] bg-navy lg:block" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <Reveal>
            <p className="text-sm tracking-[0.16em] text-orange">About</p>
            <h1 className="mt-7 max-w-3xl text-5xl leading-[1.08] font-semibold text-navy sm:text-6xl lg:text-7xl">
              I’m Shir Kanevsky.<br />I write to understand people.<br /><span className="text-dusk">And sometimes, to understand myself.</span>
            </h1>
          </Reveal>
          <Reveal delay={100} className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[3/4] overflow-hidden shadow-[0_28px_65px_rgba(74,37,61,0.24)]">
              <Image src={shirkanPortrait} alt="Shir Kanevsky" fill priority sizes="(max-width: 1024px) 90vw, 32vw" className="object-cover object-top" />
            </div>
            <span className="absolute -bottom-4 -left-4 h-28 w-28 border-b border-l border-orange" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-gold/25 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-10 lg:grid-cols-[0.62fr_1.38fr]">
          <Reveal>
            <p className="font-serif text-4xl text-orange">Between Worlds</p>
            <div className="mt-6 h-px w-24 bg-gold" aria-hidden="true" />
          </Reveal>
          <Reveal delay={80} className="space-y-7 text-lg leading-9 text-ink/75">
            <p className="font-serif text-3xl text-navy">I am an author, a creator, and a woman of technology.</p>
            <p>For years I have lived inside worlds that seem, at least from the outside, very different from one another: technology and cyber on one side, writing, creation and emotion on the other.</p>
            <p>It is precisely the connection between them that fascinates me most.</p>
            <p>I love asking what happens when we bring humanity into technology, and what happens when technology begins to touch our most human places: connection, intimacy, loneliness, curiosity, fear and love.</p>
          </Reveal>
        </div>
      </section>

      <section className="dark-chapter py-20 text-cream md:py-28">
        <Reveal className="mx-auto max-w-5xl px-5 md:px-10">
          <span className="block h-16 w-px bg-orange" aria-hidden="true" />
          <blockquote className="mt-8 max-w-4xl font-serif text-4xl leading-[1.25] sm:text-5xl">
            “I am not looking for the line between human and technology.<br />What interests me is what happens at the exact moment that line begins to blur.”
          </blockquote>
        </Reveal>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-10 lg:grid-cols-[0.62fr_1.38fr]">
          <Reveal>
            <p className="text-sm tracking-[0.16em] text-orange">Listening to Complexity</p>
          </Reveal>
          <Reveal delay={80} className="space-y-7 text-lg leading-9 text-ink/75">
            <p>My professional career was built in the world of technology and cyber. I started from a place where I had to learn almost everything from scratch, continued into support and management roles, and today I work with clients, people and teams around complex technological solutions.</p>
            <p className="font-serif text-3xl text-navy">That work taught me far more than technology.</p>
            <div className="border-l-2 border-orange pl-6 font-serif text-2xl leading-relaxed text-dusk sm:pl-10">
              <p>It taught me to listen.</p>
              <p>To ask the right question.</p>
              <p>To recognize what truly lies behind a problem.</p>
              <p>And to turn something complex into something that can be understood, taken apart, and built anew.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-deep py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-10 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <p className="text-sm tracking-[0.16em] text-orange">A New Chapter</p>
            <h2 className="mt-6 text-5xl font-semibold text-navy sm:text-6xl">And then I returned to writing.</h2>
          </Reveal>
          <Reveal delay={80} className="space-y-7 text-lg leading-9 text-ink/75">
            <p>Writing was always there, but at some point it stopped being something that stayed in a drawer.</p>
            <p>I decided to take an idea, stay with it even while it was still unclear, and let it become a story.</p>
            <p className="font-serif text-4xl text-orange">That’s how 2% was born.</p>
            <p>The road to the book sharpened something I believe in deeply: we almost never truly feel ready before we begin.</p>
            <p className="border-l-2 border-gold pl-6 font-serif text-3xl leading-snug text-navy">Sometimes the creation itself is what makes us ready.</p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-gold/25 bg-paper py-16 md:py-20">
        <Reveal className="mx-auto grid max-w-5xl gap-8 px-5 md:grid-cols-[0.65fr_1.35fr] md:items-start md:px-10">
          <div>
            <p className="text-sm tracking-[0.16em] text-orange">More Projects</p>
            <div className="mt-5 h-px w-20 bg-gold" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-serif text-4xl font-semibold text-plum">{storyClubEn.name}</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-ink/70">{storyClubEn.description}</p>
            <a
              href={storyClubEn.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2 border-b border-orange pb-1 text-sm text-plum transition-colors hover:text-orange"
            >
              Visit StoryClub
              <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><ExternalLinkIcon /></span>
            </a>
          </div>
        </Reveal>
      </section>

      <section className="bg-navy py-20 text-cream md:py-24">
        <Reveal className="mx-auto max-w-5xl px-5 md:px-10">
          <p className="max-w-3xl font-serif text-3xl leading-snug sm:text-4xl">I keep writing, creating, exploring AI, and looking for new ways to tell stories.</p>
          <p className="mt-5 text-lg text-cream/65">And it is in this place that the lectures and writing guidance I offer today were also born.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/en/book" className="bg-orange px-6 py-3 text-sm text-cream transition-colors hover:bg-copper">To the book 2%</Link>
            <Link href="/en/writing-guidance" className="border border-gold/70 px-6 py-3 text-sm text-gold transition-colors hover:border-orange hover:text-orange">Writing Guidance</Link>
            <Link href="/en/contact" className="border border-cream/25 px-6 py-3 text-sm text-cream transition-colors hover:border-gold hover:text-gold">Book a lecture</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
