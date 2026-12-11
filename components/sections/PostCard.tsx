import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export function PostCard({
  post,
  headingLevel = "h3",
  eager = false,
}: {
  post: Post;
  headingLevel?: "h2" | "h3";
  /** Load the cover straight away (for cards above the fold) */
  eager?: boolean;
}) {
  const H = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-light-outline bg-pure-white transition-[transform,box-shadow] duration-300 ease-card hover:-translate-y-1.5 hover:shadow-card-hover">
      <div className="relative aspect-[16/10] overflow-hidden bg-soft-blush">
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          fill
          loading={eager ? "eager" : undefined}
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-card group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between font-mono text-mono-sm font-bold tracking-[0.8px] text-muted-grey uppercase">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readingTime}</span>
        </div>
        <H className="mt-4 font-sans text-[1.375rem] leading-[1.3] font-semibold tracking-[-0.4px] transition-colors group-hover:text-deep-magenta">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </H>
      </div>
    </article>
  );
}
