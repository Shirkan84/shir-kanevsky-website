import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: { absolute: "Writing Guidance | Shir Kanevsky" },
  description: "Personal guidance through the process of writing and creation. Thinking together about an idea, characters, structure and voice.",
  alternates: {
    canonical: "/en/writing-guidance",
    languages: { he: "/writing-guidance", en: "/en/writing-guidance" },
  },
  openGraph: {
    title: "Writing Guidance | Shir Kanevsky",
    description: "Personal guidance through the process of writing and creation. Thinking together about an idea, characters, structure and voice.",
    url: "/en/writing-guidance",
    locale: "en_US",
  },
};

const writingTopics = [
  "Turn a first idea into a clear concept",
  "Build characters with voice, depth and motives",
  "Think through plot, structure and pace",
  "Sharpen dialogue",
  "Identify where the text works — and where it doesn’t sit right yet",
  "Overcome blocks and decide on the next step",
  "Reading and feedback on existing chapters",
  "Use AI wisely as part of the creative process, without losing your personal voice",
];

export default function WritingGuidancePageEn() {
  return (
    <>
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="absolute right-[12%] top-0 h-40 w-px bg-orange" aria-hidden="true" />
        <div className="absolute -right-28 bottom-0 size-80 rounded-full border border-gold/25" aria-hidden="true" />
        <Reveal className="relative mx-auto max-w-6xl px-5 md:px-10">
          <p className="text-sm tracking-[0.16em] text-orange">Writing Guidance &amp; Creation</p>
          <h1 className="mt-7 max-w-4xl text-6xl leading-[1.06] font-semibold sm:text-7xl lg:text-8xl">You have a story.<br /><span className="text-dusk">It isn’t always clear yet how to write it.</span></h1>
          <div className="mt-12 max-w-2xl space-y-3 border-l-2 border-orange pl-6 text-xl leading-9 text-ink/72 sm:pl-9">
            <p>Sometimes there’s an idea.</p>
            <p>Sometimes there’s a character.</p>
            <p>Sometimes there are twenty pages.</p>
            <p>And sometimes there’s only a stubborn feeling that something here needs to come out.</p>
          </div>
          <p className="mt-9 max-w-3xl font-serif text-3xl leading-snug text-navy">My writing guidance is for those who want someone to think with them about the story — not instead of them.</p>
        </Reveal>
      </section>

      <section className="dark-chapter py-24 text-cream md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Reveal>
            <p className="text-sm tracking-[0.16em] text-gold">Inside the process</p>
            <h2 className="mt-6 text-5xl font-semibold sm:text-6xl">What can we do together?</h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-2">
            {writingTopics.map((topic, index) => (
              <Reveal key={topic} delay={(index % 2) * 70} className="border-b border-cream/15 md:odd:border-r">
                <div className="flex min-h-32 gap-5 px-0 py-7 md:px-8">
                  <span className="font-serif text-sm text-orange">0{index + 1}</span>
                  <p className="max-w-md font-serif text-2xl leading-snug text-cream/88">{topic}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="text-sm tracking-[0.16em] text-orange">The voice stays yours</p>
            <h2 className="mt-6 text-5xl leading-tight font-semibold text-navy sm:text-6xl">Not writing instead of you</h2>
          </Reveal>
          <Reveal delay={80} className="space-y-7 text-lg leading-9 text-ink/75">
            <p className="font-serif text-3xl text-dusk">I don’t want to turn your text into my text.</p>
            <p>The goal is exactly the opposite.</p>
            <p>To find the thing that is only yours: the voice, the rhythm, the characters and the way you look at the world — and help it become clearer and stronger.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-deep py-20 md:py-28">
        <Reveal className="mx-auto max-w-5xl px-5 md:px-10">
          <span className="block h-14 w-px bg-orange" aria-hidden="true" />
          <blockquote className="mt-8 max-w-4xl font-serif text-4xl leading-[1.25] text-navy sm:text-5xl">
            “Good writing doesn’t begin once you already know exactly what you want to say.<br />Sometimes you discover it only while writing.”
          </blockquote>
        </Reveal>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-10 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <p className="text-sm tracking-[0.16em] text-orange">In practice</p>
            <h2 className="mt-6 text-5xl font-semibold text-navy sm:text-6xl">How does it work?</h2>
          </Reveal>
          <Reveal delay={80} className="space-y-6 border-l-2 border-gold pl-6 text-lg leading-9 text-ink/75 sm:pl-10">
            <p>The guidance can revolve around a new idea, a manuscript in progress, or several chapters already written.</p>
            <p>We can work in one focused meeting, or in a process of several meetings.</p>
            <p>Before the meeting you can send relevant material, so we can devote our time together to truly thinking about the text.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-20 text-cream md:py-24">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-10">
          <h2 className="max-w-2xl text-4xl font-semibold sm:text-5xl">Let’s talk about what you’re writing</h2>
          <Link href="/en/contact" className="group inline-flex w-fit items-center gap-3 bg-orange px-7 py-3.5 text-sm text-cream transition-colors hover:bg-copper">
            Get in touch <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
