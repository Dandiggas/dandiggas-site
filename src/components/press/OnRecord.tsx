"use client";

import { type Ref, useEffect, useRef, useState } from "react";
import Image from "next/image";
import tracks from "./records.json";
import { Arrow } from "./Cover";
import styles from "./Picks.module.css";

export function OnRecord({ showPhotos, switchButton }: { showPhotos: () => void; switchButton: Ref<HTMLButtonElement> }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(true);
  const [resting, setResting] = useState(true);
  const [visible, setVisible] = useState(false);
  const figure = useRef<HTMLElement>(null);
  const [announcement, setAnnouncement] = useState("");
  const [ready, setReady] = useState<number | null>(null);
  const track = tracks[index];
  const next = tracks[(index + 1) % tracks.length];

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setPaused(motion.matches); setResting(motion.matches); };
    update();
    motion.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(figure.current!);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);

  // Keep the current sleeve still until both sides of the transition can render.
  useEffect(() => {
    const images = figure.current!.querySelectorAll("img");
    const vinyl = new window.Image();
    vinyl.src = "/press/vinyl.jpg";
    let active = true;
    Promise.all([...Array.from(images), vinyl].map(image => image.decode()))
      .then(() => { if (active) setReady(index); })
      .catch(() => { if (active) setPaused(true); });
    return () => { active = false; };
  }, [index]);

  function move(step: number, manual = true) {
    setResting(paused);
    const target = (index + step + tracks.length) % tracks.length;
    setIndex(target);
    setAnnouncement(manual ? tracks[target].title + " by " + tracks[target].artist : "");
  }
  function toggle() {
    setResting(false);
    setPaused(!paused);
  }
  const action = paused ? "Play" : "Pause";
  return (
    <figure ref={figure} aria-label="On record" onKeyDown={e => {
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    }}>
      <button className={styles.player} type="button" onClick={toggle}
        aria-label={action + " the record display"}>
        <span key={index} className={styles.scene} data-running={!paused && visible && ready === index} data-resting={resting || ready !== index}>
          <span className={styles.disc}><span className={styles.label}/></span>
          <span className={styles.sleeve}>
            <span aria-hidden="true" className={styles.loadingTitle}>{track.title}</span>
            <Image src={track.cover} alt="" fill unoptimized loading="eager"/>
            <Image className={styles.next} src={next.cover} alt="" fill unoptimized loading="eager"/>
          </span>
          <span className={styles.progress} onAnimationIteration={() => move(1, false)}/>
        </span>
      </button>
      <figcaption className={styles.caption}>
        <span className="sr-only" role="status">{announcement}</span>
        <a href={track.url} target="_blank" rel="noopener noreferrer" aria-label={track.title+" by "+track.artist+" on Spotify"}>
          <small>0{index+1} / 0{tracks.length}</small><b>{track.title} ↗</b><em>{track.artist}</em>
        </a>
        <button type="button" aria-label={action+" records"} onClick={toggle}>
          <svg width="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={paused?"M6 3L21 12L6 21Z":"M5 4H10V20H5ZM14 4H19V20H14Z"}/></svg>
        </button>
        <button type="button" aria-label="Previous record" className={styles.back} onClick={()=>move(-1)}><Arrow/></button>
        <button type="button" aria-label="Next record" onClick={()=>move(1)}><Arrow/></button>
        <button type="button" ref={switchButton} aria-label="Show photographs" onClick={showPhotos}>
          <svg width="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="1"/><circle cx="8" cy="9" r="2"/><path d="m3 18 6-5 3 3 5-6 5 6"/>
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
