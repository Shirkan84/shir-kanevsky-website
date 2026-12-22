import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import backCover from "../../../pic/back.jpeg";
import frontCover from "../../../pic/front.jpeg";
import shirkanPortrait from "../../../pic/shirkan-author-v2.jpeg";
import { BatteryMotif } from "@/components/ui/battery-motif";
import { BookVideosEn } from "@/components/ui/book-videos";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Shir Kanevsky — Author, Creator, Speaker" },
  description: "The website of Shir Kanevsky: the novel 2%, lectures on writing and AI, and personal writing guidance.",
  alternates: {
    canonical: "/en",
    languages: { he: "/", en: "/en" },
  },
  openGraph: {
    title: "Shir Kanevsky — Author, Creator, Speaker",
    description: "The website of Shir Kanevsky: the novel 2%, lectures on writing and AI, and personal writing guidance.",
    url: "/en",
    locale: "en_US",
  },
};

const lectures = [
  "From Idea to Book: Creating Before You Feel Ready",
  "When AI Meets Creativity",
  "2%: Love in the Age of Artificial Intelligence",
];

export default function HomeEn() {
  return (
    <>
      <section className="relative min-h-[calc(100svh-5rem)] overflow-hidden bg-paper">
        <div className="absolute -left-8 top-8 hidden font-serif text-[26rem] leading-none text-plum/[0.035] select-none lg:block" aria-hidden="true">02</div>
        <div className="absolute left-[7%] top-0 h-28 w-px bg-orange" aria-hidden="true" />
        <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-[90rem] items-center gap-14 px-5 py-14 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-0 lg:py-16">
          <Reveal className="relative z-20 lg:-mr-8">
            <p className="mb-7 flex items-center gap-3 text-base font-semibold tracking-[0.12em] text-orange before:h-px before:w-12 before:bg-gold sm:text-lg">
              Creator * Writer * Speaker
            </p>
            <h1 className="font-serif text-[clamp(1.7rem,6vw,4rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-plum">
              <span className="block lg:whitespace-nowrap">Don’t wait for the moment you feel ready.{" "}</span>
              <span className="mt-3 block text-ink lg:whitespace-nowrap">Create it while you’re moving.</span>
            </h1>
            <p className="mt-9 max-w-lg text-lg leading-8 text-ink/68">
              Literature, creation and technology meet where a small idea begins to take shape.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="/en/book" className="group inline-flex items-center gap-4 bg-orange px-8 py-4 text-sm font-medium text-cream shadow-[6px_6px_0_0_#4a253d] transition-all duration-300 hover:-translate-y-1 hover:bg-copper hover:shadow-[9px_9px_0_0_#4a253d]">
                To the book 2% <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
              <Link href="/en/about" className="group relative inline-flex min-h-11 items-center py-2 text-sm text-plum after:absolute after:bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-50">
                Get to know me
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="group relative z-10 mx-auto h-[28rem] w-full max-w-xl sm:h-[43rem] lg:-right-10 lg:h-[46rem]">
            <div className="absolute inset-y-8 right-0 w-[88%] bg-plum" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 h-[92%] w-[82%] overflow-hidden shadow-[0_35px_75px_rgba(53,45,47,0.25)]">
              <Image src={shirkanPortrait} alt="Shir Kanevsky" fill priority sizes="(max-width: 1024px) 82vw, 36vw" className="image-zoom object-cover object-top" />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-plum/45 to-transparent" aria-hidden="true" />
            </div>
            <div className="book-float absolute bottom-6 right-0 w-[34%] sm:w-[30%] lg:-right-4 lg:w-[34%]">
              <Image src={frontCover} alt="The cover of the novel 2%" priority sizes="(max-width: 1024px) 30vw, 14vw" className="h-auto w-full border border-cream/20" />
            </div>
            <span className="absolute left-[8%] top-0 h-24 w-px bg-orange" aria-hidden="true" />
            <span className="absolute left-[8%] top-0 h-px w-28 bg-orange" aria-hidden="true" />
          </Reveal>
        </div>
        <p className="absolute bottom-8 right-5 hidden origin-right rotate-90 text-[0.65rem] tracking-[0.3em] text-plum/45 xl:block" aria-hidden="true">STORIES / PEOPLE / TECHNOLOGY</p>
      </section>

      <section id="book-feature" className="night-chapter relative scroll-mt-20 overflow-hidden py-24 text-cream md:py-36">
        <div className="pixel-dissolve absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="absolute -left-10 top-1/2 -translate-y-1/2 font-serif text-[18rem] leading-none font-semibold text-cream/[0.035] sm:text-[28rem]" aria-hidden="true">2%</div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-gold/35" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal className="relative mx-auto w-full max-w-sm lg:translate-y-10">
            <div className="absolute -inset-6 border border-gold/25" aria-hidden="true" />
            <div className="group relative overflow-hidden">
              <Image src={frontCover} alt="The cover of the novel 2%" sizes="(max-width: 1024px) 75vw, 28vw" className="image-zoom h-auto w-full shadow-[0_35px_65px_rgba(24,10,19,0.45)]" />
            </div>
            <span className="absolute -left-10 top-16 h-px w-20 bg-orange" aria-hidden="true" />
          </Reveal>
          <Reveal delay={100} className="lg:-translate-y-8">
            <div className="flex flex-wrap items-center gap-5">
              <p className="text-sm tracking-[0.18em] text-gold">01 / The Book</p>
              <BatteryMotif />
            </div>
            <p className="mt-5 font-serif text-[8rem] leading-[0.8] font-semibold text-orange sm:text-[12rem]">2%</p>
            <h2 className="mt-8 max-w-2xl text-4xl leading-tight font-semibold sm:text-6xl">Be the first to read the book</h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-cream/68">
              A novel about an impossible connection, about intimacy in the age of artificial intelligence, and about the question of whether a feeling becomes less real when the other side isn’t human.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/en/book" className="group inline-flex min-h-11 items-center gap-4 text-sm text-gold transition-colors hover:text-cream">
                <span className="h-px w-12 bg-orange transition-all duration-300 group-hover:w-20" aria-hidden="true" />
                Enter the world of 2%
              </Link>
              <Link href="/en/book#early-registration" className="inline-flex items-center gap-3 bg-orange px-7 py-3.5 text-sm font-medium text-cream shadow-[6px_6px_0_0_rgba(189,150,85,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper">
                Details &amp; early registration
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <BookVideosEn />

      <section id="about-feature" className="relative scroll-mt-20 overflow-hidden bg-paper py-24 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-0 px-5 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal className="group relative z-10 lg:-translate-x-8">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src={shirkanPortrait} alt="Shir Kanevsky, author, creator and a woman of technology" fill sizes="(max-width: 1024px) 100vw, 38vw" className="image-zoom object-cover object-top" />
            </div>
            <span className="absolute -bottom-5 -right-5 h-32 w-32 border-b border-r border-orange" aria-hidden="true" />
            <span className="absolute -left-7 top-12 font-serif text-7xl text-gold/65" aria-hidden="true">“</span>
          </Reveal>
          <Reveal delay={100} className="relative z-20 -mt-12 bg-cream px-6 py-12 shadow-[0_22px_55px_rgba(74,37,61,0.12)] sm:px-12 lg:-ml-14 lg:mt-0 lg:px-16 lg:py-16">
            <p className="text-sm tracking-[0.18em] text-orange">02 / About</p>
            <h2 className="mt-7 max-w-2xl text-5xl leading-[1.05] font-semibold text-plum sm:text-7xl">I write to understand people.</h2>
            <blockquote className="mt-7 border-l-2 border-gold pl-6 font-serif text-3xl leading-snug text-dusk">And sometimes, to understand myself.</blockquote>
            <p className="mt-8 max-w-xl text-lg leading-8 text-ink/70">
              I am an author, a creator and a woman of technology. I’m drawn to the space between code and emotion, and to what happens when technology begins to touch the most human places in us.
            </p>
            <Link href="/en/about" className="group mt-9 inline-flex items-center gap-4 text-sm text-plum">
              <span className="h-px w-10 bg-orange transition-all duration-300 group-hover:w-16" aria-hidden="true" />
              Get to know me a little more
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="lectures-feature" className="relative scroll-mt-20 overflow-hidden bg-midnight py-24 text-cream md:py-36">
        <div className="absolute -left-20 -top-28 size-[28rem] rounded-full border border-gold/10" aria-hidden="true" />
        <div className="absolute bottom-0 right-[12%] h-32 w-px bg-orange" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-10">
          <Reveal className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm tracking-[0.18em] text-gold">03 / Lectures</p>
              <h2 className="mt-7 max-w-3xl text-5xl leading-[1.04] font-semibold sm:text-7xl">Stories sometimes begin where we never planned to arrive.</h2>
              <p className="mt-8 max-w-xl text-lg leading-8 text-cream/62">Encounters born of writing, technology, the making of the book, and the questions that open between them.</p>
              <Link href="/en/lectures" className="mt-10 inline-flex items-center gap-3 border border-gold/55 px-7 py-3.5 text-sm text-gold transition-colors hover:border-orange hover:text-orange">
                All the lectures <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="border-l border-orange/70 pl-6 sm:pl-10">
              {lectures.map((lecture, index) => (
                <p key={lecture} className="flex items-start gap-5 border-b border-cream/12 py-7 font-serif text-2xl leading-snug text-cream/85 first:pt-0">
                  <span className="mt-1 min-w-6 shrink-0 font-sans text-xs text-orange">0{index + 1}</span>
                  <span>{lecture}</span>
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="guidance-feature" className="relative scroll-mt-20 overflow-hidden bg-paper py-24 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <Reveal className="relative z-10 lg:-mr-10">
            <p className="text-sm tracking-[0.18em] text-orange">04 / Writing Guidance &amp; Creation</p>
            <h2 className="mt-7 max-w-3xl text-5xl leading-[1.06] font-semibold text-plum sm:text-7xl">You have a story.<br /><span className="text-ink">It isn’t always clear yet how to write it.</span></h2>
            <blockquote className="mt-9 max-w-2xl border-l-2 border-gold pl-6 font-serif text-2xl leading-relaxed text-dusk sm:text-3xl">
              “Good writing doesn’t begin once you already know exactly what you want to say. Sometimes you discover it only while writing.”
            </blockquote>
            <p className="mt-7 max-w-xl text-lg leading-8 text-ink/68">Guidance for those who want someone to think with them about the story — not instead of them.</p>
            <Link href="/en/writing-guidance" className="group mt-9 inline-flex items-center gap-4 text-sm text-plum">
              <span className="h-px w-10 bg-orange transition-all duration-300 group-hover:w-16" aria-hidden="true" />
              How we can work together
            </Link>
          </Reveal>
          <Reveal delay={100} className="group relative mx-auto aspect-[2/3] w-full max-w-lg">
            <div className="absolute inset-0 overflow-hidden bg-plum">
              <Image src={backCover} alt="A writing desk at night, from the visual world of 2%" fill sizes="(max-width: 1024px) 100vw, 40vw" className="image-zoom object-contain object-top opacity-90" />
              <div className="absolute inset-0 bg-plum/18" aria-hidden="true" />
            </div>
            <span className="absolute -bottom-4 -left-4 h-28 w-28 border-b border-l border-orange" aria-hidden="true" />
            <span className="absolute -right-4 -top-4 h-20 w-px bg-gold" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-plum/15 bg-paper-deep py-20 md:py-24">
        <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <p className="text-sm tracking-[0.18em] text-orange">05 / Contact</p>
            <h2 className="mt-5 max-w-2xl text-4xl leading-tight font-semibold text-plum sm:text-5xl">An idea, a question, or a conversation that doesn’t yet know where it will lead.</h2>
          </div>
          <a href={`mailto:${siteConfig.email}`} className="w-fit border-b border-orange pb-2 text-lg text-plum transition-colors hover:text-copper" dir="ltr">
            {siteConfig.email}
          </a>
        </Reveal>
      </section>
    </>
  );
}
