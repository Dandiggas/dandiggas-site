import { Cover, Arrow } from "@/components/press/Cover";
import type { Metadata } from "next";
import Link from "next/link";
import { Intro } from "@/components/about/Intro";
import { Tracks } from "@/components/about/Tracks";

export const metadata: Metadata = {
  title: "About — Dan Diggas",
  description:
    "Daniel Adekugbe (Dan Diggas): producer, songwriter and multi-instrumentalist, and a backend and AI engineer. Based in London.",
};

export default function AboutPage() {
  return (
    <div className="edition">
      <Cover section="About">
        <h2>Daniel Adekugbe</h2>
        <p>From playing keys for Cleo Sol to building tools for musicians. Two sides of my life in London.</p>
        <a href="#story">More about me <Arrow/></a>
      </Cover>
      <div className="wrap about-page" id="story">
      <Intro />
      <Tracks />
      <div className="elsewhere">
        <div>
          <p className="small">For live dates, sessions, or to talk about agent systems.</p>
        </div>
        <div className="buttons">
          <Link className="btn ghost" href="/tech">Explore the tech →</Link>
          <Link className="btn" href="/music">See the music →</Link>
        </div>
      </div>
      </div>
    </div>
  );
}
