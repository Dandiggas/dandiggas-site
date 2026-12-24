import { MusicPreviews } from "@/components/press/Previews";
import { Karma } from "@/components/press/Karma";
import { Cover, Arrow } from "@/components/press/Cover";
import type { Metadata } from "next";
import Image from "next/image";
import { ArtistMarquee } from "@/components/music/ArtistMarquee";
import { LiveVideos } from "@/components/music/LiveVideos";
import { PhotoGallery } from "@/components/music/PhotoGallery";
import { Releases } from "@/components/music/Releases";
import { Credits } from "@/components/music/Credits";
import { ContactCTA } from "@/components/music/ContactCTA";
import { Reveal } from "@/components/music/Reveal";
import { instruments, releases, credits, gigs } from "@/lib/music";

export const metadata: Metadata = {
  title: "Music — Dan Diggas",
  description:
    "Dan Diggas is a London producer, songwriter and multi-instrumentalist. Production, writing, keys, bass and guitar for Mahalia, Central Cee, SG Lewis, Marie Dahlstrøm, and more.",
  openGraph: {
    title: "Music — Dan Diggas",
    description:
      "London producer, songwriter and multi-instrumentalist. Credits with Mahalia, Central Cee, SG Lewis, Sinéad Harnett, Marie Dahlstrøm, and more.",
    images: ["/music/hero-crowd.jpg"],
    type: "website",
  },
};

export default function MusicPage() {
  return (
    <MusicPreviews>
    <div className="bg-music-bg text-music-fg edition">
      <Cover section="Music">
        <h2>In the studio.<br/>On stage.</h2>
        <p>Records with Mahalia and Central Cee. Live keys for Little Simz, Cleo Sol and more.</p>
        <a href="#records">Browse the records <Arrow/></a>
        <a href="#live">Watch live sets <Arrow/></a>
      </Cover>
      <nav className="press-index" id="records" aria-label="Music catalogue">
        <a href="#karma">Karma</a>
        <a href="#releases">Releases · {releases.length}</a>
        <a href="#credits">Credits · {credits.length}</a>
        <a href="#live">Live sets · {gigs.length}</a>
        <a href="#bookings">Bookings</a>
      </nav>
      <Karma />

      {/* Records (renders only when releases are added) */}
      {releases.length > 0 && (
        <section id="releases" className="mx-auto max-w-6xl px-6 pb-20 sm:pb-28">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Releases
            </h2>
            <p className="mt-3 max-w-xl text-music-muted">
              Tracks and EPs I&rsquo;m credited on. Tap through to listen.
            </p>
          </Reveal>
          <div className="mt-10">
            <Releases />
          </div>
        </section>
      )}

      {/* Bio */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="order-2 md:order-1">
            <div className="overflow-hidden rounded-2xl border border-music-hairline">
              <Image
                src="/music/backstage-jupiter.jpg"
                alt="Dan behind his Roland Jupiter-80 and Nord Stage 3"
                width={2200}
                height={1650}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="order-1 md:order-2">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Keys for the room and the record
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-music-muted">
              <p>
                I&rsquo;m a producer, songwriter and multi-instrumentalist from
                London, playing keys, bass and guitar. Over the last decade
                I&rsquo;ve made records with Mahalia, Central Cee, SG Lewis,
                Sinéad Harnett and more, and played keys on stages from
                festivals to live TV.
              </p>
              <p>
                Away from the stage I build software, backend and AI at Sophos,
                and tools for musicians like The Shed. Same instinct either way:
                make the thing that gets out of the way, so the playing can
                happen.
              </p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {instruments.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-music-hairline bg-music-surface px-3 py-1 text-xs text-music-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Selected credits (production, writing, keys for other artists) */}
      <section id="credits" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-20 sm:pb-28">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Selected credits
          </h2>
          <p className="mt-3 max-w-xl text-music-muted">
            Production, songwriting and keys for other artists.
          </p>
        </Reveal>
        <div className="mt-10">
          <Credits />
        </div>
      </section>

      {/* Played for */}
      <section className="border-y border-music-hairline bg-music-surface/40 py-14">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight">Played for</h2>
          </Reveal>
        </div>
        <div className="mt-8">
          <ArtistMarquee />
        </div>
      </section>

      {/* Live sets */}
      <section id="live" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Live sets
          </h2>
          <p className="mt-3 max-w-xl text-music-muted">
            A run of shows and sessions. Tap to play.
          </p>
        </Reveal>
        <div className="mt-10">
          <LiveVideos />
        </div>
      </section>

      {/* From the stage */}
      <section className="mx-auto max-w-6xl px-6 pb-20 sm:pb-28">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            From the stage
          </h2>
        </Reveal>
        <div className="mt-10">
          <PhotoGallery />
        </div>
      </section>

      {/* Bookings */}
      <section id="bookings" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
        <ContactCTA />
      </section>
    </div>
    </MusicPreviews>
  );
}
