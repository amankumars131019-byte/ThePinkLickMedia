import type { MDXComponents } from "mdx/types";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";

/** Global MDX element overrides for blog posts. Typography comes from the prose styles on the article. */
const components: MDXComponents = {
  a: ({ href = "", children, ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} {...props}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    ),
  img: ({ alt = "", ...props }) => (
    <Image alt={alt} sizes="(min-width: 768px) 720px, 100vw" className="rounded-xl" {...(props as Omit<ImageProps, "alt">)} />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
