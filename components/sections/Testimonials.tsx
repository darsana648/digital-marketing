"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { SplitText } from "@/components/motion/SplitText";
import { prefersReducedMotion } from "@/lib/browser";
import { photo } from "@/lib/site";
import { Label } from "./SectionHead";

// Replace with your real reviews
const reviews = [
  { quote: "The live projects made all the difference. I walked into my interview with real campaign results.", name: "Student name", role: "Digital Marketing Executive", photo: "1757744705465-ea08b0ddc38a" },
  { quote: "I restarted my career after a 3-year gap. The mentors never let me feel behind.", name: "Student name", role: "SEO Analyst", photo: "1662850886700-4ec19bd30d11" },
  { quote: "The placement team kept sending interviews until I got the right offer. Truly supportive.", name: "Student name", role: "Performance Marketer", photo: "1531750026848-8ada78f641c2" },
  { quote: "Now I freelance for three international clients from home.", name: "Student name", role: "Freelancer", photo: "1749700332258-775b1b6b9cd5" },
  { quote: "AI tools were part of every class. That alone put me ahead in interviews.", name: "Student name", role: "Content Marketer", photo: "1611181355758-089959e2cfb2" },
];

/** Review slider: arrows or a swipe move one card, and it advances every 6 seconds unless hovered or focused. */
export function Testimonials({ no }: { no: string }) {
  const track = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const move = useCallback((by: number) => setActive((i) => (i + by + reviews.length) % reviews.length), []);

  useEffect(() => {
    const place = () => {
      const cards = track.current?.children as HTMLCollectionOf<HTMLElement> | undefined;
      if (track.current && cards) track.current.style.transform = `translateX(${cards[0].offsetLeft - cards[active].offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const timer = setInterval(() => move(1), 6000);
    return () => clearInterval(timer);
  }, [paused, move]);

  return (
    <section
      className="section section--dark testi"
      id="reviews"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container">
        <div className="testi__head">
          <div className="head__body"><Label no={no}>Reviews</Label><SplitText className="title">What our learners <em className="it">say about us.</em></SplitText></div>
          <div className="testi__score"><b>4.9</b><span><strong>400+ Google</strong>reviews</span></div>
        </div>
        <div className="testi__body">
          <div className="testi__badge" aria-hidden="true">
            <svg className="testi__ring" viewBox="0 0 210 210">
              <defs><path id="tring" d="M105,105 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" /></defs>
              <text><textPath href="#tring">Trusted by learners · Trusted by learners ·</textPath></text>
            </svg>
            <span className="testi__mark">”</span>
          </div>
          <div className="testi__viewport">
            <div
              className="testi__track"
              ref={track}
              onPointerDown={(e) => { swipeStart.current = e.clientX; }}
              onPointerUp={(e) => {
                const distance = swipeStart.current === null ? 0 : e.clientX - swipeStart.current;
                swipeStart.current = null;
                if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
              }}
            >
              {reviews.map((review, i) => (
                <figure className={`tcard${i === active ? " is-active" : ""}`} key={review.photo}>
                  <span className="stars" role="img" aria-label="5 out of 5 stars">{[1, 2, 3, 4, 5].map((n) => <Icon key={n} name="star" className="icon icon--star" />)}</span>
                  <blockquote>{review.quote}</blockquote>
                  <figcaption>
                    <Image src={photo(review.photo, "160x160")} alt="" width={80} height={80} />
                    <span><b>{review.name}</b>{review.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
        <div className="testi__foot">
          <div className="testi__summary"><span className="it">Our learners</span><b>Consistently rate us 4.9/5</b></div>
          <div className="testi__platforms">
            <div><span className="testi__ic" style={{ color: "#4d7cff" }}>G</span><span><b>Google</b><small>4.9/5 (400+ reviews)</small></span></div>
            <div><span className="testi__ic" style={{ color: "#4d7cff" }}>★</span><span><b>Alumni</b><small>4,000+ learners trained</small></span></div>
          </div>
          <div className="testi__nav">
            <button type="button" className="testi__prev" aria-label="Previous review" onClick={() => move(-1)}>←</button>
            <button type="button" className="testi__next" aria-label="Next review" onClick={() => move(1)}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
