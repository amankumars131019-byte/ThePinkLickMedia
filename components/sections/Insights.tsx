import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { insightsSection } from "@/content/home";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "./PostCard";

export async function Insights() {
  const posts = (await getAllPosts()).slice(0, 3);
  if (posts.length === 0) return null;
  return (
    <section id="insights" className="border-t border-light-outline bg-warm-off-white py-section-sm text-ink-black md:py-section-lg">
      <div className="container-site">
        <SectionHeading
          label={insightsSection.label}
          heading={insightsSection.heading}
          intro={insightsSection.intro}
          action={
            <Button href="/blog" variant="dark">
              {insightsSection.cta}
            </Button>
          }
        />
        <ul className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 0.08}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
