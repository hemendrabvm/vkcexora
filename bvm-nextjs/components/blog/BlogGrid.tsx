"use client";

import { useRef } from "react";
import type { BlogPost } from "@/data/blogPosts";
import BlogCard from "./BlogCard";
import {
  useAnimReveal,
  useAnimTextReveal,
  useImageReveals,
} from "@/animations/usePageAnimations";

export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const gridRef = useRef<HTMLElement>(null);
  useAnimReveal(gridRef);
  useAnimTextReveal(gridRef);
  useImageReveals(gridRef);

  return (
    <section
      ref={gridRef}
      className="articles-grid-section position-relative"
      id="all-articles"
    >
      <img
        src="/images/3.png"
        className="section-bg-glow section-glow-left"
        alt="Background Glow"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      <div className="container position-relative z-10">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-12 col-lg-8">
            <div className="choose-badge d-inline-flex align-items-center gap-2 mb-3 software-anim-badge anim-reveal">
              <img src="/images/h.png" alt="Icon" />
              <span>LATEST ARTICLES</span>
            </div>

            <h2 className="choose-title text-white">
              <span className="header-line-mask">
                <span className="header-line-inner anim-text-reveal">
                  Technical Guides &amp; GCC Market Analysis
                </span>
              </span>
            </h2>
          </div>
        </div>

        <div className="row g-4">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
