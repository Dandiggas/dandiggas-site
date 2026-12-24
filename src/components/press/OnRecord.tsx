"use client";

import { type Ref } from "react";
import Image from "next/image";
import { PlayIcon, useRecords } from "./Previews";
import { Arrow } from "./Cover";
import styles from "./Picks.module.css";

export function OnRecord({ showPhotos, switchButton }: { showPhotos: () => void; switchButton: Ref<HTMLButtonElement> }) {
  const { order: tracks, index, move, playing, toggle } = useRecords()!;
  const track = tracks[index];
  const next = tracks[(index + 1) % tracks.length];
  const label = (playing ? "Pause " : "Play ") + track.title;
  const service = track.url.includes("spotify.com") ? "Spotify" : "Apple Music";
  return (
    <figure aria-label="On record" onKeyDown={e => {
        if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") e.preventDefault();
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    }}>
      <button className={styles.player} type="button" onClick={toggle}
        aria-label={label + " preview"}>
        <span key={track.id} className={styles.scene} data-running={playing}>
          <span className={styles.disc}><span className={styles.label}/></span>
          <span className={styles.sleeve}>
            <span aria-hidden="true" className={styles.loadingTitle}>{track.title}</span>
            <Image src={track.cover} alt="" fill unoptimized loading="eager"/>
            <Image className={styles.next} src={next.cover} alt="" fill unoptimized loading="eager"/>
          </span>
        </span>
      </button>
      <figcaption className={styles.caption}>
        <span className="sr-only" role="status">{track.title} by {track.artist}</span>
        <a href={track.url} target="_blank" rel="noopener noreferrer" aria-label={track.title+" by "+track.artist+" on "+service}>
          <small>0{index+1} / 0{tracks.length}</small><b>{track.title} ↗</b><em>{track.artist}</em>
        </a>
        <button type="button" aria-label={label} aria-pressed={playing} onClick={toggle}>
          <PlayIcon playing={playing}/>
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
