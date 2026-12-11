"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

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
  const move = (step: number) => setSlide(i => (i + step + photos.length) % photos.length);
  return (
    <section className="press-cover" data-section={section}>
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
        <figure onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
          <Image width={1600} height={1000} sizes="(max-width:760px) 90vw, 56vw" loading="eager" className="press-photo" src={src} alt={alt} fetchPriority="high"/>
          {section === "Home" && <Stamp/>}
          <figcaption>
            <span aria-live="polite" aria-atomic="true">0{slide+1} / 04 &nbsp; {caption}</span>
            <button type="button" aria-label="Previous photograph" onClick={()=>move(-1)}><Arrow/></button>
            <button type="button" aria-label="Next photograph" onClick={()=>move(1)}><Arrow/></button>
          </figcaption>
        </figure>
        <div className="press-intro">{children}</div>
      </div>
    </section>
  );
}
