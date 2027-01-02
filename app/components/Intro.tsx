"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { photos } from "@/lib/data";
import { Arrow } from "./Links";
import SectionHeading from "./SectionHeading";

const count = photos.length;
const pad = (n: number) => String(n).padStart(2, "0");

export default function Intro() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const current = preview ? 1 : selected;

  function advance(step: number) {
    setHasInteracted(true);
    setSelected((current + step + count) % count);
    setPreview(false);
  }

  function previewSpeech() {
    setHasInteracted(true);
    setPreview(true);
  }

  return (
    <div className="intro">
      <p className="bio">
        i’m from toronto and study software engineering at{" "}
        <a href="https://uwaterloo.ca/software-engineering/">waterloo</a>.{" "}
        <br />i’m into machine learning and game development.
      </p>
      <section className="facts" id="about">
        <SectionHeading>a little about me</SectionHeading>
        <p>i spoke at the{" "}
          <button
            className="un-link" aria-controls="photos"
            onPointerEnter={e => { if (e.pointerType === "mouse") previewSpeech(); }}
            onPointerLeave={() => setPreview(false)}
            onFocus={e => { if (e.currentTarget.matches(":focus-visible")) previewSpeech(); }}
            onBlur={() => setPreview(false)}
            onClick={() => { setHasInteracted(true); setSelected(1); setPreview(false); }}
          >united nations</button> in new york.
        </p>
        <p>my bot <Link href="/?p=laplace#projects">laplace</Link> hit top 150 human ladder on pokémon showdown.</p>
        <p>i got a 1580 on the sat.</p>
      </section>
      <div className="gallery" id="photos" role="group" aria-label="Photos of Jayden"
        data-intro={!hasInteracted}
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            advance(e.key === "ArrowRight" ? 1 : -1);
          }
        }}>
        <button className="stack" aria-label="Show next photo" onClick={() => advance(1)}
          onTouchStart={event => {
            const finger = event.touches[0];
            swipe.current = event.touches.length === 1 ? { x: finger.clientX, y: finger.clientY } : null;
          }}
          onTouchCancel={() => { swipe.current = null; }}
          onTouchEnd={event => {
            const start = swipe.current;
            swipe.current = null;
            if (!start) return;
            const finger = event.changedTouches[0];
            const dx = finger.clientX - start.x;
            const dy = finger.clientY - start.y;
            if (Math.abs(dx) < 28 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
            event.preventDefault(); // Don't also trigger the tap handler after a swipe.
            advance(dx < 0 ? 1 : -1);
          }}>
          {photos.map((photo, i) => (
            <span className="print" key={photo.src} aria-hidden="true" data-depth={(i - current + count) % count}>
              <span className="photo">
                <Image src={photo.src} alt="" fill sizes="(max-width: 650px) 120px, 164px"
                  priority={i === 0 || i === count - 1} style={{ objectPosition: photo.position }} />
              </span>
              {photo.caption && <span className="caption">{photo.caption}</span>}
            </span>
          ))}
        </button>
        <div className="photo-controls">
          <button onClick={() => advance(-1)} aria-label="Previous photo"><Arrow angle={180} /></button>
          <span aria-hidden="true">{pad(current + 1)} / {pad(count)}</span>
          <button onClick={() => advance(1)} aria-label="Next photo"><Arrow /></button>
        </div>
        <span className="sr" aria-live="polite" aria-atomic="true">
          {current + 1} of {count}. {photos[current].alt}
        </span>
      </div>
    </div>
  );
}
