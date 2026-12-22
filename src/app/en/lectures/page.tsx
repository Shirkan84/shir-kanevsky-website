import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: { absolute: "Lectures | Shir Kanevsky" },
  description: "Lectures on writing, creativity, technology, AI, and the road to the novel 2%.",
  alternates: {
    canonical: "/en/lectures",
    languages: { he: "/lectures", en: "/en/lectures" },
  },
  openGraph: {
    title: "Lectures | Shir Kanevsky",
    description: "Lectures on writing, creativity, technology, AI, and the road to the novel 2%.",
    url: "/en/lectures",
    locale: "en_US",
  },
};

const lectureConcepts = [
  {
    number: "01",
    title: "From Idea to Book: Creating Before You Feel Ready",
    description: [
      "The story behind 2% and the road from a first idea to a whole book.",
      "A lecture about doubt, persistence, creation, writing, and the decision to stop waiting for the moment when everything is ready.",
    ],
    topics: [
      "How an idea becomes a project",
      "Why feeling unready is no reason to stop",
      "Creating alongside a job and a full life",
      "Dealing with self-criticism",
      "How to keep going when the first excitement fades",
    ],
  },
  {
    number: "02",
    title: "When AI Meets Creativity",
    description: [
      "Artificial intelligence can write. It can create an image. It can suggest an idea.",
      "But can it be a creator?",
      "A lecture about the new space forming between human and AI, and about how to use these tools to expand creativity rather than replace it.",
    ],
    topics: [
      "AI as a thinking partner",
      "Human creation in a generative world",
      "Keeping a personal voice",
      "Ideas, texts and images in work with AI",
      "The line between inspiration, tool and creator",
    ],
  },
  {
    number: "03",
    title: "2%: Love in the Age of Artificial Intelligence",
    description: [
      "A lecture and encounter around the questions at the heart of the book.",
      "What makes a connection real? Does intimacy require a body? And what happens when technology knows more about us than we tell the people closest to us?",
    ],
    topics: [
      "Readings of short excerpts from the book",
      "Conversation with the audience",
      "AI and human relationships",
      "Intimacy, identity and connection",
      "Behind the scenes of creating the novel",
    ],
  },
];

export default function LecturesPageEn() {
  return (
    <>
      <section className="dark-chapter relative overflow-hidden py-24 text-cream md:py-36">
        <div className="fine-grid absolute inset-0 opacity-25" aria-hidden="true" />
        <Reveal className="relative mx-auto max-w-6xl px-5 md:px-10">
          <p className="text-sm tracking-[0.16em] text-gold">Lectures &amp; Encounters</p>
          <h1 className="mt-7 max-w-4xl text-6xl leading-[1.06] font-semibold sm:text-7xl lg:text-8xl">Stories sometimes begin<br /><span className="text-orange">where we never planned to arrive.</span></h1>
          <div className="mt-12 max-w-3xl space-y-6 border-l-2 border-orange pl-6 text-lg leading-9 text-cream/72 sm:pl-10">
            <p>My lectures live at the meeting point of writing, creativity, technology and AI.</p>
            <p>I don’t come to talk about creativity as a theoretical idea.</p>
            <p>I speak from inside a process: how to begin without knowing exactly where you’re going, how to build something from nothing, how to use technology without letting it replace us, and what happens when you give a small idea enough time to become something real.</p>
          </div>
        </Reveal>
      </section>

      <section className="py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Reveal>
            <p className="text-sm tracking-[0.16em] text-orange">Three possible encounters</p>
            <h2 className="mt-6 text-5xl font-semibold text-navy sm:text-6xl">Every lecture is another chapter in the conversation.</h2>
          </Reveal>
          <div className="mt-16">
            {lectureConcepts.map((lecture) => (
              <Reveal key={lecture.number} className="border-t border-gold/45 py-14 last:border-b md:py-20">
                <article className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
                  <div>
                    <p className="font-serif text-6xl font-semibold text-orange">{lecture.number}</p>
                    <h3 className="mt-6 max-w-md text-4xl leading-tight font-semibold text-navy">{lecture.title}</h3>
                  </div>
                  <div>
                    <div className="space-y-5 text-lg leading-8 text-ink/72">
                      {lecture.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                    <ul className="mt-9 grid gap-x-8 sm:grid-cols-2">
                      {lecture.topics.map((topic) => (
                        <li key={topic} className="flex gap-3 border-b border-navy/12 py-3 text-ink/75 before:mt-2.5 before:size-1.5 before:shrink-0 before:bg-orange">{topic}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-deep py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-10 lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal>
            <p className="text-sm tracking-[0.16em] text-orange">Audience &amp; Context</p>
            <h2 className="mt-6 text-5xl leading-tight font-semibold text-navy">Who are the lectures for?</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="border-l-2 border-orange pl-6 font-serif text-3xl leading-relaxed text-dusk sm:pl-10">
              For organizations and technology companies, communities, cultural events, libraries, women’s groups, schools and adult educational settings, innovation and AI events, and literary and reading evenings.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-20 text-cream md:py-24">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-10">
          <h2 className="max-w-3xl text-4xl leading-tight font-semibold sm:text-5xl">To book a lecture or tailor content to your audience</h2>
          <Link href="/en/contact" className="group inline-flex w-fit items-center gap-3 bg-orange px-7 py-3.5 text-sm text-cream transition-colors hover:bg-copper">
            Let’s talk <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
