"use client";

import { useEffect, useState } from "react";

/** "On this page": marks the heading being read. */
export function TableOfContents({ headings }: { headings: { id: string; text: string }[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const inView = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => (isIntersecting ? inView.add(target.id) : inView.delete(target.id)));
        const first = headings.find(({ id }) => inView.has(id));
        if (first) setActive(first.id); // between headings, the last one stays marked
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );
    headings.forEach(({ id }) => {
      const heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    });
    return () => observer.disconnect();
  }, [headings]);

  return (
    <nav className="side-card" aria-labelledby="tocHeading">
      <h3 id="tocHeading">On this page</h3>
      <ul className="side-toc">
        {headings.map(({ id, text }) => <li key={id}><a href={`#${id}`} className={id === active ? "is-active" : undefined}>{text}</a></li>)}
      </ul>
    </nav>
  );
}
