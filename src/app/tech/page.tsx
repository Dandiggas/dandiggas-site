import Link from "next/link";
import Image from "next/image";
import { Cover, Arrow } from "@/components/press/Cover";
import type { Metadata } from "next";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { formatDate, readMinutes } from "@/lib/format";
import { THEMES, themeByKey } from "@/content/themes";
import { FEATURED } from "@/content/featured";
import { PROJECTS } from "@/content/projects";
import { getNowFeed } from "@/content/now";
import { Reveal } from "@/components/motion/Reveal";
import { NowFeed } from "@/components/site/NowFeed";
import { LedgerRow } from "@/components/site/LedgerRow";
import { ThemeFilter } from "@/components/site/ThemeFilter";
import { KeepUpBand } from "@/components/site/KeepUpBand";

export const metadata: Metadata = {
  title: "Tech — Dan Diggas",
  description:
    "Daniel Adekugbe: backend and AI engineer. Every post measured on my own AI agents, every project shipped with its proof.",
};

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default function TechPage() {
  const posts = getAllPosts();
  const feed = getNowFeed(posts);
  const featured = FEATURED.map((f) => ({ ...f, post: getPostBySlug(f.slug)! }));
  const shotProjects = PROJECTS.filter((p) => p.featured);
  const rowProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <div className="tech-page edition">
      <Cover section="Tech">
        <h2>{posts[0].title}</h2>
        <p>{posts[0].line}</p>
        <Link href={`/posts/${posts[0].slug}`}>Read the story <Arrow/></Link>
        <a href="#ledger">Browse posts <Arrow/></a>
      </Cover>
      {/* Hero: the words and the newest thing. The full feed lives on /now. */}
      <section className="wrap tech-hero">
        <div>
          <h2 className="tech-h1">I run AI coding agents all day and write about what happens.</h2>
          <p className="lead rise" style={{ ["--i" as string]: 3 }}>
            I&rsquo;m a backend and AI engineer. Outside work I build tools for security, ops and music.
            Everything I write about here, I tested on my own setup first.
          </p>
        </div>

        <aside className="now-card rise" style={{ ["--i" as string]: 2 }} aria-label="Now: the newest thing I made">
          <div className="head">
            <p className="eyebrow"><span className="live" aria-hidden="true" />Now</p>
          </div>
          <NowFeed items={feed} limit={1} />
          <Link className="link now-all" href="/now">Everything on the Now page →</Link>
        </aside>
      </section>

      {/* Start here */}
      <section className="wrap section">
        <Reveal className="section-head">
          <div>
            <h2 className="h2">Start here</h2>
          </div>
          <a className="link" href="#ledger">All {posts.length} posts ↓</a>
        </Reveal>
        <div className="start">
          {featured.map((f, i) => (
            <Reveal key={f.slug} i={i} className="start-item">
              <Link className="card" href={`/posts/${f.slug}`}>
                {f.shot && (
                  <div className="shot">
                    <Image src={f.shot} alt={f.shotAlt ?? ""} fill sizes="(min-width: 960px) 460px, 100vw" />
                  </div>
                )}
                <div className="card-body">
                  <p className="card-title">{f.post.title}</p>
                  <p className="small">{f.post.line}</p>
                  <div className="meta">
                    <span className="pill">{themeByKey(f.post.theme)?.chip}</span>
                    <span className="tiny mono">
                      {formatDate(f.post.date, "long")} · {readMinutes(f.post.readTime)}
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* The ledger */}
      <section className="wrap section" id="ledger">
        <Reveal className="section-head">
          <div>
            <h2 className="h2">All posts</h2>
          </div>
          <ThemeFilter themes={THEMES.map((t) => ({ key: t.key, chip: t.chip }))} total={posts.length} />
        </Reveal>

        {THEMES.map((t) => {
          const group = posts.filter((p) => p.theme === t.key);
          return (
            <div key={t.key} className="theme-block" data-theme={t.key}>
              <Reveal className="label" variant="from-left">
                <h3>{t.label}</h3>
              </Reveal>
              <div className="ledger">
                {group.map((p, i) => (
                  <LedgerRow key={p.slug} post={p} i={i} />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Built and shown */}
      <section className="wrap section" id="projects">
        <Reveal className="section-head">
          <div>
            <h2 className="h2">Projects</h2>
          </div>
        </Reveal>
        <div className="built">
          {shotProjects.map((p, i) => (
            <Reveal key={p.title} i={i} as="article" className="card">
              <div className="shot">
                <Image src={p.shot!} alt={p.title} fill sizes="(min-width: 720px) 560px, 100vw" />
              </div>
              <div className="card-body">
                <div className="card-row">
                  <h3 className="h3">{p.title}</h3>
                  {p.pill && <span className="pill">{p.pill}</span>}
                </div>
                <p className="small">{p.description}</p>
                <div className="actions">
                  {p.actions.slice(0, 1).map((a) => (
                    <Link key={a.label} className="link" href={a.href} {...ext(a.href)}>
                      {a.label}
                      {a.external && " ↗"}
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="more">
          {rowProjects.map((p, i) => (
            <Reveal key={p.title} i={i} className="more-row">
              <span>
                <span className="title">{p.title}</span>
                <span className="sub">{p.description}</span>
              </span>
              <span className="acts">
                {p.pill && <span className="pill">{p.pill}</span>}
                {p.actions.slice(0, 1).map((a) => (
                  <Link key={a.label} className="link" href={a.href} {...ext(a.href)}>
                    {a.label}
                    {a.external && " ↗"}
                  </Link>
                ))}
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      <KeepUpBand />
    </div>
  );
}
