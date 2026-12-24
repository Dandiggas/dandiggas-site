"use client";

import Image from "next/image";
import styles from "./Picks.module.css";
import { useRecords } from "./Previews";
import { OnRecord } from "./OnRecord";
import { useEffect, useRef, useState, type ReactNode } from "react";

const photos = [
  ["/music/hero-crowd.jpg", "Behind the keys", "Dan facing a festival crowd from his keyboard"],
  ["/tech/engineer-2.jpg", "At the desk", "Dan working on software in the studio"],
  ["/music/keys-warm.jpg", "On stage", "Dan performing on keyboards under golden stage lights"],
  ["/music/backstage-jupiter.jpg", "Backstage", "Dan with the Roland Jupiter-80 before a show"],
];
const sections = ["Home", "Tech", "Music", "About"] as const;

export function Arrow() {
  return <svg className="press-arrow" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M3 16h25M17 5l11 11-11 11"/></svg>;
}

function Stamp() {
  return (
    <svg className="press-stamp" viewBox="0 0 140 140" aria-hidden="true">
      <defs><path id="stamp-ring" d="M70 70m-49 0a49 49 0 1 1 98 0a49 49 0 1 1-98 0"/></defs>
      <circle cx="70" cy="70" r="69" fill="currentColor"/>
      <text fill="#161616" fontSize="14" fontWeight="700" letterSpacing="1.35"><textPath href="#stamp-ring" textLength="305">STUDIO · STAGE · SOFTWARE · </textPath></text>
      <g transform="translate(70 70) rotate(-18)" fill="#161616">
        {Array.from({length:12},(_,i)=><rect key={i} y="-35" x="-4" width="8" height="36" transform={`rotate(${30*i})`}/>)}
      </g>
    </svg>
  );
}

export function Cover({ section, children }: { section: typeof sections[number]; children: ReactNode }) {
  const number = sections.indexOf(section);
  const [slide, setSlide] = useState(number);
  const [src, caption, alt] = photos[slide];
  const player = useRecords();
  const records = section === "Music" && !player?.photos;
  const [playing, setPlaying] = useState(false);
  const switchButton = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  function switchView() {
    if (records && location.hash === "#on-record") {
      history.replaceState(history.state, "", location.pathname + location.search);
    }
    restoreFocus.current = true;
    player?.showPhotos(records);
  }
  useEffect(() => {
    if (restoreFocus.current) switchButton.current?.focus({ preventScroll: true });
    restoreFocus.current = false;
  }, [records]);
  const film = useRef<HTMLVideoElement>(null);
  const pending = useRef<AbortController | null>(null);
  const loaded = useRef<string | null>(null);
  const [loading, setLoading] = useState(false);

  function stopFilm() {
    pending.current?.abort();
    pending.current = null;
    setLoading(false);
    film.current?.pause();
  }

  async function playFilm(video: HTMLVideoElement) {
    // Buffer the three seconds before replacing the still image.
    if (pending.current) return;
    const request = new AbortController();
    pending.current = request;
    setLoading(true);
    try {
      if (!loaded.current) {
        const response = await fetch("/press/two-keyboards.mp4", { signal: request.signal });
        if (!response.ok) return;
        const data = await response.blob();
        if (request.signal.aborted) return;
        loaded.current = URL.createObjectURL(data);
        video.src = loaded.current;
      }
      video.currentTime = 0;
      await video.play();
    } catch {
      if (!request.signal.aborted) setPlaying(false);
    } finally {
      if (pending.current === request) {
        pending.current = null;
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    if (section === "Music") {
      const onHash = () => { if (location.hash === "#on-record") player?.showPhotos(false); };
      window.addEventListener("hashchange", onHash);
      return () => window.removeEventListener("hashchange", onHash);
    }
    const video = film.current;
    if (!video) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!motion.matches) void playFilm(video);
    motion.addEventListener("change", stopFilm);
    return () => {
      motion.removeEventListener("change", stopFilm);
      stopFilm();
      if (loaded.current) URL.revokeObjectURL(loaded.current);
      loaded.current = null;
    };
  }, [section]);
  function move(step: number) {
    stopFilm();
    setSlide(i => (i + step + photos.length) % photos.length);
  }
  function toggleIntro() {
    const video = film.current;
    if (!video) return;
    if (playing || loading) stopFilm();
    else {
      setSlide(0);
      void playFilm(video);
    }
  }
  return (
    <section id={section === "Music" ? "on-record" : undefined} className="press-cover" data-section={section} style={section === "Music" ? {scrollMarginTop:96} : undefined}>
      {section === "Home" ? (
        <h1 aria-label="Dan Diggas">
          <svg viewBox="0 0 1300 198" aria-hidden="true" preserveAspectRatio="none">
            <text x="0" y="192" textLength="1298" lengthAdjust="spacingAndGlyphs">DAN DIGGAS</text>
          </svg>
        </h1>
      ) : (
        <div className="press-folio"><h1>{section}</h1><span>Dan Diggas<br/>Section 0{number}</span></div>
      )}
      <div className="press-spread">
        {records ? <OnRecord showPhotos={switchView} switchButton={switchButton} /> : <figure onKeyDown={event => {
        if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
          <Image width={1600} height={1000} sizes="(max-width:760px) 90vw, 56vw" loading="eager" className="press-photo" src={src} alt={alt} fetchPriority="high"/>
          {section === "Home" && <>
            <video ref={film} className={styles.film} data-playing={playing} playsInline muted preload="none"
              aria-label="A finger plays a piano key, then releases a computer spacebar."
              data-film="/press/two-keyboards.mp4" onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setPlaying(false)}/>
            <Stamp/>
          </>}
          <figcaption className={section === "Home" || section === "Music" ? styles.photoCaption : undefined}>
            <span aria-live="polite" aria-atomic="true">{playing ? "Two keyboards" : <>0{slide+1} / 04 &nbsp; {caption}</>}</span>
            <button type="button" aria-label="Previous photograph" onClick={()=>move(-1)}><Arrow/></button>
            <button type="button" aria-label="Next photograph" onClick={()=>move(1)}><Arrow/></button>
            {section === "Home" && <button type="button" className={styles.extra} onClick={toggleIntro}>{playing ? "Skip intro" : loading ? "Cancel intro" : "Replay intro"}</button>}
            {section === "Music" && <button type="button" className={styles.extra} ref={switchButton} onClick={switchView}>On record</button>}
          </figcaption>
        </figure>}
        <div className="press-intro">{children}</div>
      </div>
    </section>
  );
}
