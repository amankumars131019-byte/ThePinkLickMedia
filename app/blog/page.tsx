import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { PostCard } from "@/components/sections/PostCard";
import { insightsSection } from "@/content/home";
import { getAllPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog — Marketing Ideas & Playbooks",
  description: "Practical social media, reels and ads advice from the team that makes the content.",
  path: "/blog",
  absoluteTitle: true,
});

export default async function BlogPage() {
  const posts = await getAllPosts();
  return (
    <>
      <PageHero label="Blog" headline={insightsSection.heading} emphasis="playbooks" intro={insightsSection.intro} />
      <section aria-label="Articles" className="bg-warm-off-white py-section-sm md:py-section-lg">
        <ul className="container-site grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={(i % 3) * 0.08}>
              <PostCard post={post} headingLevel="h2" eager={i < 3} />
            </Reveal>
          ))}
        </ul>
      </section>
      <FinalCta />
    </>
  );
}
