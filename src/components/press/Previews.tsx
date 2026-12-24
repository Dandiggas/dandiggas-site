"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import featured from "./records.json";

type Track = typeof featured[number];
function usePlayer(home: boolean) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [photos, setPhotos] = useState(false);
  const [order, setOrder] = useState(featured);
  const [index, setIndex] = useState(0);
  const failed = useRef(new Set<string>());
  const id = home ? "i-wish" : order[index].id;
  const source = (key: string) => "/press/clips/" + key + ".mp3";

  function pause() { audio.current?.pause(); }
  function play() {
    // A first visit can require a tap. Keep the sleeve and its play button available.
    const el = audio.current!;
    const request = el.play();
    setPlaying(!el.paused);
    void request.catch(() => { if (el.paused) setPlaying(false); });
  }
  function select(list: Track[], position: number) {
    const el = audio.current!;
    el.pause();
    setOrder(list);
    setIndex(position);
    setPhotos(false);
    // Start in this click handler to retain the listener's permission to play.
    el.src = source(list[position].id);
    play();
  }
  function move(step: number) {
    select(order, (index + step + order.length) % order.length);
  }
  function toggle() {
    if (audio.current?.paused) {
      if (audio.current.error) audio.current.load();
      play();
    } else pause();
  }
  function choose(track: Track) {
    const position = featured.findIndex(t => t.id === track.id);
    if (position < 0) select([track, ...featured], 0);
    else select(featured, position);
    document.getElementById("on-record")?.scrollIntoView({block:"center", behavior:"instant"});
  }
  function showPhotos(value: boolean) {
    if (value) pause();
    setPhotos(value);
  }

  useEffect(() => {
    const el = audio.current!;
    el.volume = .78;
    if (!el.hasAttribute("src")) el.src = source(home ? "i-wish" : featured[0].id);
    let pending = document.hidden && !location.hash;
    if (!document.hidden && !location.hash) play();
    function visibility() {
      if (document.hidden) el.pause();
      else if (pending && !el.currentTime) play();
      pending = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") el.pause();
    }
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("keydown", escape);
    window.addEventListener("pagehide", pause);
    return () => {
      el.pause();
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("pagehide", pause);
    };
  }, []);

  const media = <audio ref={audio} preload="none"
    onPlaying={() => {failed.current.clear(); setPlaying(true);}}
    onPause={event => setPlaying(!event.currentTarget.paused)}
    onEnded={() => {
      setPlaying(false);
      if (!home && !photos && !document.hidden) move(1);
    }}
    onError={event => {
      const el = event.currentTarget;
      if (!el.error || !el.currentSrc.endsWith(source(id))) return;
      setPlaying(false);
      failed.current.add(id);
      if (!home && !photos && !document.hidden && failed.current.size < order.length) move(1);
    }}/>;
  return { playing, photos, showPhotos, order, index, move, toggle, pause, choose, media };
}

const Player = createContext<ReturnType<typeof usePlayer> | null>(null);
export function useRecords() { return useContext(Player); }

export function MusicPreviews({ children }: { children: ReactNode }) {
  const player = usePlayer(false);
  return <Player.Provider value={player}>{player.media}{children}</Player.Provider>;
}

export function PlayIcon({ playing }: { playing: boolean }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d={playing ? "M5 4H10V20H5ZM14 4H19V20H14Z" : "M6 3L21 12L6 21Z"}/>
  </svg>;
}

export function HomePreview({ children }: { children: ReactNode }) {
  const { playing, toggle, media } = usePlayer(true);
  return <div className="album work">
    {media}
    <button type="button" className="art" onClick={toggle} aria-pressed={playing}
      aria-label={(playing ? "Pause" : "Play") + " I Wish I Missed My Ex"}>
      <span className="disc"><img src="/music/credits/i-wish.jpg" alt="Mahalia record cover"/></span>
      <span className="play-icon"><PlayIcon playing={playing}/></span>
    </button>
    {children}
  </div>;
}

type Card = Omit<Track, "id" | "url"> & {url?: string; preview?: string};
export function RecordCard({ song, art, children }: { song: Card; art: ReactNode; children: ReactNode }) {
  const player = useRecords();
  const id = song.preview;
  const preview = player && song.url && id;
  return <div className="group">
    {preview && <button type="button" className="block w-full cursor-pointer" data-preview={id}
      aria-label={"Play " + song.title + " on the record above"} onClick={() => player.choose({...song, id, url:song.url!})}>
      {art}
    </button>}
    <a className="block" href={song.url ?? "#"} target={song.url ? "_blank" : undefined}
      rel={song.url ? "noopener noreferrer" : undefined}>
      {!preview && art}
      {children}
    </a>
  </div>;
}
