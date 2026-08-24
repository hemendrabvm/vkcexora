"use client";

import type { BlogBodyBlock } from "@/data/blogPosts";

function renderInlineBold(text: string) {
  // Support **bold** markers from source content
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function BlogArticleBody({ body }: { body: BlogBodyBlock[] }) {
  const listItems = body.filter((b) => b.type === "li");
  const hasList = listItems.length > 0;

  // Render sequential blocks; group consecutive li into one ul
  const nodes: React.ReactNode[] = [];
  let i = 0;
  while (i < body.length) {
    const block = body[i];
    if (block.type === "li") {
      const items: string[] = [];
      while (i < body.length && body[i].type === "li") {
        items.push((body[i] as { type: "li"; text: string }).text);
        i++;
      }
      nodes.push(
        <ul className="article-phase-list list-unstyled mb-4" key={`list-${i}`}>
          {items.map((text) => (
            <li
              className="spotlight-card ind-anim-card p-3 p-md-4 mb-3 anim-reveal"
              key={text.slice(0, 40)}
            >
              <p className="text-bright-muted mb-0">{renderInlineBold(text)}</p>
            </li>
          ))}
        </ul>
      );
      continue;
    }
    if (block.type === "h2") {
      nodes.push(
        <h2 className="text-white mt-5 mb-3 anim-reveal" key={`h2-${i}`}>
          {block.text}
        </h2>
      );
    } else if (block.type === "blockquote") {
      nodes.push(
        <blockquote
          className="article-quote border-start border-3 border-cyan ps-4 my-4 anim-reveal"
          key={`bq-${i}`}
        >
          <p className="text-white fs-5 mb-0 fst-italic">
            &ldquo;{block.text}&rdquo;
          </p>
        </blockquote>
      );
    } else {
      nodes.push(
        <p className="text-bright-muted mb-3 anim-reveal" key={`p-${i}`}>
          {renderInlineBold(block.text)}
        </p>
      );
    }
    i++;
  }

  return (
    <section className="article-body-section position-relative">
      <div className="container position-relative z-10">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">{nodes}</div>
        </div>
      </div>
    </section>
  );
}
