import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Arrow } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { formatDate, type PostSummary } from "@/lib/posts";

/** The cover photo with its category, or a coloured cover with an icon when there is no photo. */
export const PostCover = ({ post, className, sizes, preload }: { post: PostSummary; className: string; sizes: string; preload?: boolean }) => (
  <div className={`${className} post-thumb ${post.image ? "post-thumb--img" : `post-thumb--${post.theme}`}`}>
    {post.image && <Image src={post.image} alt="" width={1200} height={675} sizes={sizes} preload={preload} />}
    <span className="post-thumb__cat">{post.category}</span>
    {!post.image && <b className="post-thumb__icon"><Icon name={post.icon} /></b>}
  </div>
);

/** `morph` makes the cover grow into the article's cover when the card is opened (use it once per post on a page). */
export function PostCard({ post, morph = false, hidden }: { post: PostSummary; morph?: boolean; hidden?: boolean }) {
  const cover = <PostCover post={post} className="post-card__thumb" sizes="(max-width: 600px) 92vw, (max-width: 1024px) 46vw, 420px" />;
  return (
    <Link className="post-card tilt3d reveal" href={`/blog/${post.slug}`} hidden={hidden}>
      {morph ? <ViewTransition name={`post-${post.slug}`} share="morph" default="none">{cover}</ViewTransition> : cover}
      <div className="post-card__body">
        <span className="post-card__meta">{post.category} · {formatDate(post.date)} · {post.read}</span>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className="post-card__more">Read article <Arrow /></span>
      </div>
    </Link>
  );
}
