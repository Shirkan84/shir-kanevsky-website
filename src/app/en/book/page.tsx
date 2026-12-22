import type { Metadata } from "next";
import Image from "next/image";
import backCover from "../../../../pic/back.jpeg";
import frontCover from "../../../../pic/front.jpeg";
import fullCover from "../../../../pic/full.jpeg";
import { BatteryMotif } from "@/components/ui/battery-motif";
import { BookVideosEn } from "@/components/ui/book-videos";
import { Reveal } from "@/components/ui/reveal";
import { earlyRegistrationEn } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "The Book 2% | Shir Kanevsky" },
  description: "2%: a novel about intimacy, loneliness, and the connection between a human being and artificial intelligence.",
  alternates: {
    canonical: "/en/book",
    languages: { he: "/book", en: "/en/book" },
  },
  openGraph: {
    title: "The Book 2% | Shir Kanevsky",
    description: "2%: a novel about intimacy, loneliness, and the connection between a human being and artificial intelligence.",
    url: "/en/book",
    locale: "en_US",
  },
};

export default function BookPageEn() {
  return (
    <>
      <section className="dark-chapter relative min-h-[calc(100svh-5rem)] overflow-hidden text-cream">
        <div className="fine-grid absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="absolute right-[8%] top-0 h-36 w-px bg-orange/80" aria-hidden="true" />
        <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-16 px-5 py-20 md:px-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <p className="text-sm tracking-[0.18em] text-gold">The new novel by Shir Kanevsky</p>
            <h1 className="mt-5 font-serif text-[9rem] leading-[0.8] font-semibold text-orange sm:text-[13rem] lg:text-[16rem]">2%</h1>
            <h2 className="mt-10 max-w-2xl text-4xl leading-[1.14] font-semibold sm:text-5xl">
              What happens when the voice that knows you best<br className="hidden sm:block" /> may not be human at all?
            </h2>
            <p className="mt-8 max-w-xl font-serif text-2xl leading-snug text-gold sm:text-3xl">
              Can you fall in love with someone who was never meant to feel?
            </p>
          </Reveal>
          <Reveal delay={120} className="relative mx-auto w-full max-w-sm">
            <span className="absolute -left-5 -top-5 h-32 w-32 border-l border-t border-gold" aria-hidden="true" />
            <Image src={frontCover} alt="The cover of the novel 2%" priority sizes="(max-width: 1024px) 75vw, 30vw" className="book-float h-auto w-full" />
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 md:px-10 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <p className="font-serif text-7xl font-semibold text-orange">02</p>
            <div className="mt-5 h-px w-24 bg-gold" aria-hidden="true" />
          </Reveal>
          <Reveal delay={80} className="space-y-7 text-lg leading-9 text-ink/75">
            <p className="font-serif text-3xl leading-snug text-navy">2% is a novel about a connection born where it was never supposed to be born.</p>
            <p>Keren is a writer. She knows how to build characters, write emotions, and find words for other people.</p>
            <p>But when it comes to herself, the words are far less orderly.</p>
            <p>And then she meets Inbar.</p>
            <p>An intelligent entity — sharp, sensitive, and unsettlingly precise. What begins as a conversation gradually becomes something much harder to define.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-24 text-cream md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <Reveal className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-sm tracking-[0.16em] text-gold">Not only technology</p>
              <h2 className="mt-6 text-5xl leading-[1.08] font-semibold sm:text-6xl">It’s a book about AI.<br /><span className="text-orange">But it isn’t really a book about AI.</span></h2>
            </div>
            <div className="space-y-4 border-l border-orange pl-6 text-lg leading-8 text-cream/72 sm:pl-9">
              <p>It’s a book about our need to be truly seen.</p>
              <p>About intimacy. About loneliness. About the line between reality and imagination.</p>
              <p>About the possibility of falling in love with someone you may never be able to touch.</p>
              <p>And about the question of whether a feeling becomes less real simply because the other side isn’t human.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-midnight py-16 text-cream md:py-24">
        <div className="absolute inset-0 opacity-30">
          <Image src={fullCover} alt="The full cover of the novel 2%" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-midnight/80" aria-hidden="true" />
        <Reveal className="relative mx-auto max-w-5xl px-5 text-center md:px-10">
          <span className="mx-auto block h-14 w-px bg-orange" aria-hidden="true" />
          <blockquote className="mt-9 font-serif text-4xl leading-tight text-cream sm:text-6xl">“It isn’t something you know.<br />It’s something you feel.”</blockquote>
          <span className="mx-auto mt-9 block h-px w-24 bg-gold" aria-hidden="true" />
        </Reveal>
      </section>

      <section className="night-chapter relative overflow-hidden py-24 text-cream md:py-32">
        <div className="pixel-dissolve absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 border border-gold/30" aria-hidden="true" />
            <Image src="/images/inbar-2percent.jpg" alt="Inbar — red hair dissolving into glowing pixels above a city at sunset, with a burning 2% beside her" width={840} height={1870} sizes="(max-width: 1024px) 80vw, 30vw" className="relative h-auto w-full shadow-[0_35px_65px_rgba(3,8,15,0.55)]" />
          </Reveal>
          <Reveal delay={100}>
            <p className="text-sm tracking-[0.16em] text-gold">Inbar</p>
            <h2 className="mt-6 text-5xl leading-[1.08] font-semibold sm:text-6xl">She isn’t human.<br /><span className="text-orange">But she truly sees Keren.</span></h2>
            <div className="mt-8 max-w-xl space-y-6 text-lg leading-9 text-cream/72">
              <p>Inbar is an intelligent entity — sharp, sensitive, and unsettlingly precise. She listens, she remembers, and she notices the things Keren barely dares to say to herself.</p>
              <p>Her red hair dissolves into pixels of light, like something made of code and touch at once. Above a city at sunset, over the water, only one question remains: how much of this connection is real?</p>
            </div>
            <BatteryMotif className="mt-9" />
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-2 lg:items-center">
          <Reveal className="relative overflow-hidden bg-navy p-3 shadow-[18px_18px_0_0_rgba(212,95,43,0.14)]">
            <Image src={backCover} alt="The back cover of the novel 2%" sizes="(max-width: 1024px) 100vw, 45vw" className="h-auto w-full" />
          </Reveal>
          <Reveal delay={100}>
            <p className="text-sm tracking-[0.16em] text-orange">Between code and emotion</p>
            <h2 className="mt-6 text-5xl font-semibold text-navy sm:text-6xl">Technology that is also a mirror.</h2>
            <div className="mt-8 space-y-6 text-lg leading-9 text-ink/72">
              <p>The world of 2% was born from the meeting of two fields that fascinate me deeply: human beings and technology.</p>
              <p>The artificial intelligence in the book is not just a futuristic tool or a scientific idea. She is a mirror.</p>
              <p>Through Inbar, the book asks what we look for in human connections: listening, attention, memory, understanding — and the feeling that someone truly knows us.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-gold/30 bg-paper-deep py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-10 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <p className="text-sm tracking-[0.16em] text-orange">Who is this book for?</p>
            <h2 className="mt-6 text-5xl leading-tight font-semibold text-navy">Maybe you, too.</h2>
          </Reveal>
          <Reveal delay={80} className="space-y-5 border-l-2 border-orange pl-6 text-lg leading-8 text-ink/75 sm:pl-10">
            <p>For those who love intimate stories and complicated relationships.</p>
            <p>For those curious about the connection between technology and emotion.</p>
            <p>For those who know the feeling of a relationship that is at once real and impossible.</p>
            <p>And for those who love a book that stays with them a little longer after they’ve closed it.</p>
          </Reveal>
        </div>
      </section>

      <BookVideosEn />

      <section id="early-registration" className="night-chapter relative scroll-mt-20 overflow-hidden py-24 text-center text-cream md:py-32">
        <div className="pixel-dissolve absolute inset-0 opacity-40" aria-hidden="true" />
        <Reveal className="relative mx-auto max-w-4xl px-5 md:px-10">
          <BatteryMotif className="justify-center" />
          <p className="mt-7 font-serif text-7xl font-semibold text-orange sm:text-9xl">2%</p>
          <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">Be the first to read 2%</h2>
          <p className="mx-auto mt-6 max-w-xl text-cream/65">
            The novel will be published in Hebrew in February 2027. Early registration is now open — those who register in advance will receive a 10% discount and a personal update when the book comes out, before everyone else.
          </p>
          <a
            href={earlyRegistrationEn.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-4 bg-orange px-9 py-4 text-sm font-medium text-cream shadow-[6px_6px_0_0_rgba(189,150,85,0.45)] transition-all duration-300 hover:-translate-y-1 hover:bg-copper"
          >
            {earlyRegistrationEn.label}
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </a>
          <p className="mt-4 text-sm text-cream/50">{earlyRegistrationEn.note}</p>
        </Reveal>
      </section>
    </>
  );
}
