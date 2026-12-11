import Link from "next/link";
import { NowStrip } from "@/components/home/NowStrip";
import { MeetSection } from "@/components/home/MeetSection";
import { Arrow, Cover } from "@/components/press/Cover";
import { getAllPosts } from "@/lib/posts";
import { gigs, releases } from "@/lib/music";

export default function Home() {
  const post = getAllPosts()[0];
  const record = releases[0];
  const gig = gigs[0];
  return (
    <div className="edition">
      <Cover section="Home">
        <h2>I make music and I build software.</h2>
        <p>Dan Diggas, a producer, keys player and backend engineer based in London.</p>
        <Link href="/tech">Explore tech <Arrow/></Link>
        <Link href="/music">Explore music <Arrow/></Link>
      </Cover>
      <section className="press-contents">
        <h2>Selected work</h2>
        <div>
          <Link href={`/posts/${post.slug}`}><small>Latest writing</small><span>{post.title}</span><Arrow/></Link>
          <a href={record.url} target="_blank" rel="noopener noreferrer"><small>On record</small><span>{record.title} · {record.artist}</span><Arrow/></a>
          <Link href="/music#live"><small>Live sets</small><span>{gig.artist} at {gig.venue}</span><Arrow/></Link>
          <Link href="/about"><small>About</small><span>Daniel Adekugbe</span><Arrow/></Link>
        </div>
      </section>
      <MeetSection />
      <NowStrip />
    </div>
  );
}
