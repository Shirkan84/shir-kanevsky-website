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

export function BookVideos() {
  return (
    <section className="night-chapter relative overflow-hidden py-24 text-cream md:py-32" aria-labelledby="book-videos-title">
      <div className="pixel-dissolve absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <p className="text-sm tracking-[0.18em] text-gold">מהעולם של 2%</p>
          <h2 id="book-videos-title" className="mt-6 max-w-2xl text-4xl leading-tight font-semibold sm:text-5xl">
            הספר כבר זז. תראו אותו.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-cream/65">
            רגעים קצרים מתוך העולם של קרן וענבר — צ׳אט, גשם, ניצוצות, וכתיבה אחת בשקיעה.
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-5">
          {bookVideos.map((video, index) => (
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
                    aria-label={`סרטון: ${video.title}`}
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
