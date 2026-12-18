import type { Metadata } from "next";
import { BlogCard } from "@/components/blog/BlogCard";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { getPosts } from "@/lib/posts";
import { caseStudiesIndexJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Case Studies",
  description:
    "Real client outcomes and finance journeys with mortgage broker Rewanta Basnet in Tasmania and Brisbane — first home, refinance, investment and more.",
  path: "/case-studies",
  ogTitle: "Case studies | Rewanta Basnet Mortgage Broker",
});

export default async function CaseStudiesPage() {
  const posts = await getPosts();

  return (
    <>
      <JsonLd data={caseStudiesIndexJsonLd()} />
      <Breadcrumb title="Case Studies" />
      <section className="reveal bg-white py-12 md:py-16">
        <Container>
          <div className="mb-8">
            <h2 className="text-[28px] font-bold tracking-tight text-ink md:text-[32px]">
              Latest case studies
            </h2>
            <p className="mt-2 max-w-2xl text-[15.5px] text-body">
              Client journeys and practical finance stories — first home, refinance, investment and more.
            </p>
          </div>
          {posts.length ? (
            <div className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard
                  key={post.slug}
                  href={`/case-studies/${post.slug}`}
                  image={post.image}
                  imageAlt={post.imageAlt}
                  category={post.category}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={post.date}
                />
              ))}
            </div>
          ) : (
            <p className="text-[15.5px] text-muted">
              Case studies will appear here once they are published.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
