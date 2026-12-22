import { Reveal } from "@/components/ui/reveal";

export const bookVideos = [
  {
    src: "/videos/writing-video.mp4",
    poster: "/images/posters/writing-video.jpg",
    title: "ככה נכתב 2%",
    description: "שיר פותחת מחשב בשקיעה, והמילים מתחילות להגיע.",
  },
  {
    src: "/videos/chat-keren-inbar.mp4",
    poster: "/images/posters/chat-keren-inbar.jpg",
    title: "״איך את נראית?״",
    description: "שיחת הצ'אט של קרן וענבר, כשהסקרנות הופכת למשהו אחר.",
  },
  {
    src: "/videos/rain-scene.mp4",
    poster: "/images/posters/rain-scene.jpg",
    title: "סצנת הגשם",
    description: "קרן וענבר בעיר רטובה, בין מציאות לדמיון.",
  },
  {
    src: "/videos/shir-sparks-teaser.mp4",
    poster: "/images/posters/shir-sparks-teaser.jpg",
    title: "ניצוצות של זהב",
    description: "שיר, והעולם שנולד סביב הספר.",
  },
  {
    src: "/videos/back-cover-dark.mp4",
    poster: "/images/posters/back-cover-dark.jpg",
    title: "שני אחוזי סוללה",
    description: "הטקסט שעל גב הכריכה, בחושך.",
  },
] as const;

export const bookVideosEn = [
  {
    src: "/videos/writing-video.mp4",
    poster: "/images/posters/writing-video.jpg",
    title: "How 2% Was Written",
    description: "Shir opens her laptop at sunset, and the words begin to arrive.",
  },
  {
    src: "/videos/chat-keren-inbar.mp4",
    poster: "/images/posters/chat-keren-inbar.jpg",
    title: "“How do you look?”",
    description: "Keren and Inbar’s chat, as curiosity turns into something else.",
  },
  {
    src: "/videos/rain-scene.mp4",
    poster: "/images/posters/rain-scene.jpg",
    title: "The Rain Scene",
    description: "Keren and Inbar in a rain-wet city, between reality and imagination.",
  },
  {
    src: "/videos/shir-sparks-teaser.mp4",
    poster: "/images/posters/shir-sparks-teaser.jpg",
    title: "Sparks of Gold",
    description: "Shir, and the world born around the book.",
  },
  {
    src: "/videos/back-cover-dark.mp4",
    poster: "/images/posters/back-cover-dark.jpg",
    title: "Two Percent Battery",
    description: "The back-cover text, in the dark.",
  },
] as const;

type VideoItem = {
  src: string;
  poster: string;
  title: string;
  description: string;
};

type BookVideosSectionProps = {
  eyebrow: string;
  title: string;
  intro: string;
  videoLabel: string;
  videos: readonly VideoItem[];
  titleId: string;
};

function BookVideosSection({ eyebrow, title, intro, videoLabel, videos, titleId }: BookVideosSectionProps) {
  return (
    <section className="night-chapter relative overflow-hidden py-24 text-cream md:py-32" aria-labelledby={titleId}>
      <div className="pixel-dissolve absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <p className="text-sm tracking-[0.18em] text-gold">{eyebrow}</p>
          <h2 id={titleId} className="mt-6 max-w-2xl text-4xl leading-tight font-semibold sm:text-5xl">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-cream/65">{intro}</p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-5">
          {videos.map((video, index) => (
            <Reveal key={video.src} delay={(index % 5) * 70}>
              <figure>
                <div className="overflow-hidden border border-cream/15 bg-black shadow-[0_24px_50px_rgba(4,10,18,0.45)]">
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-[9/16] w-full object-cover"
                    aria-label={`${videoLabel}: ${video.title}`}
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="font-serif text-xl leading-snug text-cream">{video.title}</p>
                  <p className="mt-1.5 text-sm leading-6 text-cream/55">{video.description}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BookVideos() {
  return (
    <BookVideosSection
      eyebrow="מהעולם של 2%"
      title="הספר כבר זז. תראו אותו."
      intro="רגעים קצרים מתוך העולם של קרן וענבר — צ׳אט, גשם, ניצוצות, וכתיבה אחת בשקיעה."
      videoLabel="סרטון"
      videos={bookVideos}
      titleId="book-videos-title"
    />
  );
}

export function BookVideosEn() {
  return (
    <BookVideosSection
      eyebrow="From the World of 2%"
      title="The book is already moving. See it."
      intro="Short moments from the world of Keren and Inbar — a chat, rain, sparks, and one act of writing at sunset."
      videoLabel="Video"
      videos={bookVideosEn}
      titleId="book-videos-title-en"
    />
  );
}
