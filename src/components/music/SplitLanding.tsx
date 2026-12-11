import Link from "next/link";
import Image from "next/image";
import { Code, MusicNotes, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SeamBar } from "@/components/home/SeamBar";
import { GlassButton } from "@/components/liquid-glass/glass-button";

const stagger = (i: number) =>
  ({ ["--stagger" as string]: i } as React.CSSProperties);

// The text block sits above the whole-panel link (z-20 over z-10) and lets
// clicks fall through. Only the glass button takes the pointer, so the glass
// can react. It is the link that keyboards and screen readers use.
// The colour classes are the look before the glass draws, and the look for
// good on a browser with no WebGL2. The photos are dark in both themes, so
// the "!" makes these win over the light-theme colours the library sets.
const glassButton = "pointer-events-auto mt-8 border-white/15! bg-white/10! text-white!";

export function SplitLanding() {
  return (
    <div className="split-panels relative flex min-h-[calc(100dvh-4.375rem)] flex-col md:flex-row">
      {/* Engineer */}
      <section
        className="split-panel rise-in group relative flex min-h-[46dvh] items-center overflow-hidden bg-black md:min-h-0"
        style={stagger(0)}
      >
        <Image
          src="/tech/engineer-2.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="drift object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40 md:bg-gradient-to-l md:from-black/45 md:via-black/45 md:to-black/80" />
        {/* A click anywhere on the photo. Hidden from keyboards: the glass button below is the named link. */}
        <Link
          href="/tech"
          aria-hidden
          tabIndex={-1}
          className="absolute inset-0 z-10"
        />
        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-xl px-8 py-16 md:px-14">
          <Code weight="duotone" size={40} className="text-amber-400" />
          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Engineer
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/75">
            Backend and AI engineer. I write about running AI coding agents,
            and I build tools for security, ops and music.
          </p>
          <GlassButton asChild size="lg" tint={0.2} icon={<ArrowRight weight="bold" />} className={glassButton}>
            <Link href="/tech">Enter the tech</Link>
          </GlassButton>
        </div>
      </section>

      {/* Phones: the name between the two panels */}
      <SeamBar />

      {/* Musician */}
      <section
        className="split-panel rise-in group relative flex min-h-[46dvh] items-center overflow-hidden bg-black md:min-h-0"
        style={stagger(1)}
      >
        <Image
          src="/music/keys-warm.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="drift object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40 md:bg-gradient-to-r md:from-black/50 md:via-black/40 md:to-black/75" />
        {/* A click anywhere on the photo. Hidden from keyboards: the glass button below is the named link. */}
        <Link
          href="/music"
          aria-hidden
          tabIndex={-1}
          className="absolute inset-0 z-10"
        />
        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-xl px-8 py-16 md:px-14">
          <MusicNotes weight="duotone" size={40} className="text-amber-300" />
          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Musician
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/75">
            Producer, songwriter and multi-instrumentalist. Records with
            Mahalia and Central Cee, live for Little Simz, Cleo Sol, and more.
          </p>
          <GlassButton asChild size="lg" tint={0.2} icon={<ArrowRight weight="bold" />} className={glassButton}>
            <Link href="/music">Enter the music</Link>
          </GlassButton>
        </div>
      </section>

      {/* Seam wordmark + tagline (desktop) */}
      <div
        className="rise-in pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 md:flex"
        style={stagger(2)}
      >
        <span className="rounded-full border border-white/20 bg-neutral-900/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-md">
          Dan Diggas
        </span>
        <span className="rounded-full bg-neutral-900/55 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-amber-300/90 backdrop-blur-md">
          Keys open doors
        </span>
      </div>
    </div>
  );
}
