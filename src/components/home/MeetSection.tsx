import Link from "next/link";
import Image from "next/image";
import { MEET_CARDS } from "@/content/meet";
import { Reveal } from "@/components/motion/Reveal";

/** "Where the two halves meet": one line about the seam, then the three tools that are both halves at once. */
export function MeetSection() {
  return (
    <section className="wrap meet" aria-labelledby="meet-h">
      <Reveal>
        <h2 id="meet-h" className="meet-h2">
          Things I&rsquo;ve built
        </h2>
        <p className="lead">Most of these started as a problem I kept hitting as a musician.</p>
      </Reveal>
      <div className="meet-grid">
        {MEET_CARDS.map((c, i) => (
          <Reveal key={c.title} i={i} className="meet-item">
            <Link className="card" href={c.href}>
              <div className="shot">
                <Image src={c.shot} alt={c.title} fill sizes="(min-width: 720px) 370px, 100vw" />
              </div>
              <div className="card-body">
                <div className="card-row">
                  <h3 className="h3 card-title">{c.title}</h3>
                  <span className="pill">{c.pill}</span>
                </div>
                <p className="small">{c.line}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
