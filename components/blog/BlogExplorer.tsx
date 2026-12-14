"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition, useEffect, useState, ViewTransition } from "react";
import { Arrow } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { PageHeroObjects } from "@/components/Objects";
import { SplitText } from "@/components/motion/SplitText";
import { Breadcrumb } from "@/components/sections/PageHero";
import { prefersReducedMotion } from "@/lib/browser";
import { formatDate, type PostSummary } from "@/lib/posts";
import { PostCard, PostCover } from "./PostCard";

const ALL = "All";

/** The blog list: search, topics and the latest article on top, then a filterable grid. */
export function BlogExplorer({ posts }: { posts: PostSummary[] }) {
  const [category, setCategory] = useState(ALL);
  const [search, setSearch] = useState("");
  const router = useRouter();

  // old article links were post.html#slug
  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    if (posts.some((p) => p.slug === slug)) router.replace(`/blog/${slug}`);
  }, [posts, router]);

  const categories = [...new Set(posts.map((p) => p.category))];
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (p: PostSummary) => {
    const text = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase();
    return (category === ALL || p.category === category) && words.every((w) => text.includes(w));
  };
  const choose = (name: string) => startTransition(() => setCategory(name));
  const latest = posts[0];

  return (
    <>
      <section className="phero">
        <PageHeroObjects />
        <div className="container">
          <Breadcrumb page="Blog" />
          <p className="kicker" style={{ marginBottom: "1.5rem" }}><span className="dot" /> {posts.length} articles · updated every week</p>
          <SplitText as="h1" className="display">Ideas you can use <em className="it">this week.</em></SplitText>
          <div className="phero__grid">
            <p className="lead">Practical guides on SEO, ads, social media, AI and building a marketing career.</p>
            <div>
              <form className="blog-search" role="search" onSubmit={(e) => e.preventDefault()}>
                <Icon name="search" />
                <input type="search" placeholder="Search articles" aria-label="Search articles" autoComplete="off" value={search} onChange={(e) => setSearch(e.target.value)} />
              </form>
              <div className="blog-topics">
                <span>Topics:</span>
                <div>
                  {categories.map((name) => (
                    <a
                      key={name}
                      href="#posts"
                      className="blog-topic"
                      onClick={(e) => {
                        e.preventDefault();
                        choose(name);
                        document.getElementById("posts")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
                      }}
                    >{name}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {latest && (
            <Link className="blog-feature" href={`/blog/${latest.slug}`} aria-label={`Latest article: ${latest.title}`}>
              <PostCover post={latest} className="blog-feature__cover" sizes="(max-width: 860px) 92vw, 640px" preload />
              <span className="blog-feature__body">
                <span className="blog-feature__badge"><Icon name="sparkles" /> Latest article</span>
                <b className="blog-feature__title">{latest.title}</b>
                <span className="blog-feature__excerpt">{latest.excerpt}</span>
                <span className="blog-feature__meta">
                  <span><Icon name="calendar-days" />{formatDate(latest.date)}</span>
                  <span><Icon name="clock" />{latest.read}</span>
                  <span className="blog-feature__go">Read article <Arrow /></span>
                </span>
              </span>
            </Link>
          )}
        </div>
      </section>

      <section className="section" id="posts" style={{ paddingTop: "2rem" }}>
        <div className="container">
          <div className="filter-bar" role="toolbar" aria-label="Filter articles">
            {[ALL, ...categories].map((name) => (
              <button key={name} type="button" className={`filter${name === category ? " is-active" : ""}`} aria-pressed={name === category} onClick={() => choose(name)}>{name}</button>
            ))}
          </div>
          <ViewTransition>
            <div className="post-grid">{posts.map((p) => <PostCard key={p.slug} post={p} morph hidden={!matches(p)} />)}</div>
          </ViewTransition>
          <p className="blog-empty" hidden={posts.some(matches)}>
            No articles match your search. <button type="button" className="link-btn" onClick={() => { setSearch(""); choose(ALL); }}>Show all articles</button>
          </p>
        </div>
      </section>
    </>
  );
}
