import Link from "next/link";
import { NowStrip } from "@/components/home/NowStrip";
import { MeetSection } from "@/components/home/MeetSection";
import { Arrow, Cover } from "@/components/press/Cover";
import { getAllPosts } from "@/lib/posts";
import { HomePreview } from "@/components/press/Previews";
import { gigs } from "@/lib/music";

export default function Home() {
  const post = getAllPosts()[0];
  const gig = gigs[0];
  return (
    <div className="edition">
      <Cover section="Home">
        <h2><span>I make music</span> <span>and I build</span> <span>software.</span></h2>
        <p>Dan Diggas, a producer, keys player and backend engineer based in London.</p>
        <Link href="/tech">Explore tech <Arrow/></Link>
        <Link href="/music">Explore music <Arrow/></Link>
      </Cover>
      <section className="press-contents">
        <h2>Selected work</h2>
        <div className="features">
          <HomePreview>
            <a className="work" href="https://open.spotify.com/track/3f50PY0yOtMHo9BgCX9WRJ" target="_blank" rel="noopener noreferrer">
              <small>On record &nbsp; / &nbsp; 122M+ Spotify streams</small>
              <h3>I Wish I Missed My Ex <Arrow/></h3>
              <p>Mahalia · Co-written by Dan Diggas</p>
            </a>
          </HomePreview>
          <Link className="work" href={`/posts/${post.slug}`}>
            <div className="art"><img src="/press/spending-limit.jpg" alt=""/></div>
            <small>Latest writing &nbsp; / &nbsp; {post.readTime}</small>
            <h3>{post.title} <Arrow/></h3>
            <p>{post.line}</p>
          </Link>
        </div>
        <div className="more-links">
          <Link href="/music#live"><small>Live sets</small><span>{gig.artist} at {gig.venue}</span><Arrow/></Link>
          <Link href="/about"><small>About</small><span>Daniel Adekugbe</span><Arrow/></Link>
        </div>
      </section>
      <MeetSection />
      <NowStrip />
    </div>
  );
}
