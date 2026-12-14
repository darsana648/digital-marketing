import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Arrow } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { PostCard, PostCover } from "@/components/blog/PostCard";
import { ShareLinks } from "@/components/blog/ShareLinks";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { formatDate, getPost, posts, postSummaries, type PostSummary } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false; // unknown articles show the 404 page
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: { absolute: `${post.title} | SMEC Digital Academy Blog` },
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: post.title, description: post.excerpt, publishedTime: post.date, images: post.image },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const index = posts.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const post = posts[index];
  const { html, headings } = addHeadingIds(post.body);

  // "You may also like": the same category first, then the newest others
  const others = postSummaries.filter((p) => p.slug !== slug);
  const related = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);
  const recent = others.filter((p) => !related.includes(p)).slice(0, 4);
  const older = postSummaries[index + 1], newer = postSummaries[index - 1]; // the list is newest first

  return (
    <>
      <section className="post-crumbs">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="post-crumbs__list">
              <li><Link href="/" className="post-crumbs__home"><Icon name="home" />Home</Link></li>
              <li><Icon name="chevron-right" className="icon post-crumbs__sep" /><Link href="/blog">Blog</Link></li>
              <li><Icon name="chevron-right" className="icon post-crumbs__sep" /><span aria-current="page">{post.category}</span></li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="section--off">
        <div className="container post-layout">
          <article className="post-main">
            <ViewTransition name={`post-${slug}`} share="morph" default="none">
              <PostCover post={post} className="post-cover" sizes="(max-width: 1024px) 94vw, 820px" preload />
            </ViewTransition>
            <h1 className="post-title">{post.title}</h1>
            <div className="post-meta">
              <span><Icon name="calendar-days" />{formatDate(post.date)}</span>
              <span><Icon name="clock" />{post.read}</span>
              <span><Icon name="tag" /><Link href="/blog">{post.category}</Link></span>
              <span><Icon name="user" />{post.author}</span>
            </div>
            <div className="prose post-body" dangerouslySetInnerHTML={{ __html: html /* our own text, from lib/posts.ts */ }} />

            <div className="post-foot">
              <div className="post-foot__tags">
                <span className="post-foot__label">Tags:</span>
                <div className="post-tags">{(post.tags ?? [post.category]).map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <ShareLinks title={post.title} url={`${siteUrl}/blog/${slug}`} />
            </div>

            <div className="post-nav">
              {older ? <NeighbourLink post={older} side="prev" /> : <span />}
              {newer ? <NeighbourLink post={newer} side="next" /> : <span />}
            </div>
          </article>

          <aside className="post-side">
            {headings.length > 1 && <TableOfContents headings={headings} />}
            <div className="side-card">
              <div className="side-card__head"><h3>Recent articles</h3><Link href="/blog">All</Link></div>
              <ul className="side-recent">
                {recent.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`}>
                      <span className="side-recent__thumb">{p.image ? <Image src={p.image} alt="" width={1200} height={675} sizes="110px" /> : <Icon name={p.icon} />}</span>
                      <span className="side-recent__text"><b>{p.title}</b><small>{formatDate(p.date)} · {p.read}</small></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="side-card side-card--dark">
              <h3>Want to learn this hands-on?</h3>
              <p>Join Fullstack Digital Marketing with Agentic AI (7 months) or Performance Marketing Mastery (2 months).</p>
              <Link href="/course#enquire" className="side-card__btn">Course enquiry <Arrow /></Link>
              <Link href="/course" className="side-card__btn side-card__btn--ghost">See the syllabus</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="post-related">
        <div className="container">
          <div className="post-related__head">
            <h2>You may also like</h2>
            <Link href="/blog" className="post-related__more">See more <Arrow /></Link>
          </div>
          <div className="post-grid">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
    </>
  );
}

const NeighbourLink = ({ post, side }: { post: PostSummary; side: "prev" | "next" }) => (
  <Link className={`post-nav__card post-nav__card--${side}`} href={`/blog/${post.slug}`}>
    <span className="post-nav__ic"><Icon name={side === "prev" ? "arrow-left" : "arrow-right"} /></span>
    <span><small>{side === "prev" ? "Previous post" : "Next post"}</small><b>{post.title}</b></span>
  </Link>
);

/** Gives each <h2> an id, so "On this page" can link to it. */
function addHeadingIds(body: string) {
  const headings: { id: string; text: string }[] = [];
  const html = body.replace(/<h2>(.*?)<\/h2>/g, (_, inner: string) => {
    const id = `section-${headings.length + 1}`;
    headings.push({ id, text: inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&") });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html, headings };
}
