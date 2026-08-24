"use client";

import { useRef } from "react";
import ServicePageHeader from "@/components/services/ServicePageHeader";
import BlogArticleHero from "./BlogArticleHero";
import BlogArticleBody from "./BlogArticleBody";
import BlogRelated from "./BlogRelated";
import CTA from "@/components/home/CTA";
import type { BlogPost } from "@/data/blogPosts";
import { getRelatedPosts } from "@/data/blogPosts";
import {
  useAnimReveal,
  useAnimTextReveal,
  useImageReveals,
  useCtaGlow,
} from "@/animations/usePageAnimations";

export default function BlogDetailPageContent({ post }: { post: BlogPost }) {
  const pageRef = useRef<HTMLDivElement>(null);
  const related = getRelatedPosts(post.slug, 3);

  useAnimReveal(pageRef);
  useAnimTextReveal(pageRef);
  useImageReveals(pageRef);
  useCtaGlow(pageRef);

  const titleParts = post.title.split(/[:–—-]/);
  const titleLine1 =
    titleParts.length > 1
      ? titleParts[0].trim()
      : post.title.split(" ").slice(0, 6).join(" ");
  const titleLine2 =
    titleParts.length > 1
      ? titleParts.slice(1).join(" ").trim()
      : post.title.split(" ").slice(6).join(" ") || "Enterprise Insights.";

  return (
    <div ref={pageRef}>
      <ServicePageHeader
        category={`ARTICLE / ${post.categoryLabel}`}
        titleLine1={titleLine1}
        titleLine2={titleLine2 || "Enterprise Insights."}
        summary={post.excerpt}
        trustTags={[
          {
            icon: "fa-solid fa-clock text-cyan",
            text: post.readTime,
          },
          {
            icon: "fa-solid fa-calendar text-red",
            text: post.date,
          },
          {
            icon: "fa-solid fa-user text-cyan",
            text: `By ${post.author}`,
          },
        ]}
        floatingPills={[
          {
            position: "pill-top",
            icon: "fa-solid fa-book-open text-cyan",
            text: post.categoryLabel,
          },
          {
            position: "pill-bottom-left",
            icon: "fa-solid fa-clock text-red",
            text: post.readTime,
          },
          {
            position: "pill-bottom-right",
            icon: "fa-solid fa-calendar text-cyan",
            text: post.date,
          },
        ]}
        showcaseImg={
          post.image.startsWith("http") ? post.image : post.image
        }
        showcaseAlt={post.imageAlt}
        pillImg={
          post.image.startsWith("http") ? "/images/faq.png" : post.image
        }
      />

      {post.body ? (
        <>
          <BlogArticleHero post={post} />
          <BlogArticleBody body={post.body} />
        </>
      ) : (
        <section className="article-body-section position-relative">
          <div className="container position-relative z-10">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-8">
                <div className="article-card spotlight-card ind-anim-card p-4 p-md-5 anim-reveal">
                  <div className="image-reveal-wrapper mb-4 rounded-4 overflow-hidden">
                    <div className="image-reveal-mask" />
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      className="img-fluid image-reveal-img"
                    />
                  </div>
                  <div className="d-flex align-items-center gap-3 mb-3 flex-wrap">
                    <span className="sector-code">{post.categoryLabel}</span>
                    <span className="text-bright-muted small">{post.readTime}</span>
                    <span className="text-bright-muted small">{post.date}</span>
                  </div>
                  <p className="text-bright-muted mb-0">{post.excerpt}</p>
                  <p className="text-bright-muted mt-3 mb-0">
                    By {post.author}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <BlogRelated posts={related} />
      <CTA />
    </div>
  );
}
