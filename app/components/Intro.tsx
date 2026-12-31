"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { photos } from "@/lib/data";
import { Arrow } from "./Links";

const count = photos.length;
const pad = (n: number) => String(n).padStart(2, "0");

export default function Intro() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState(false);
  const current = preview ? 1 : selected;

  function advance(step: number) {
    setSelected((current + step + count) % count);
    setPreview(false);
  }

  return (
    <div className="intro">
      <p className="bio">
        i’m from toronto and study software engineering at{" "}
        <a href="https://uwaterloo.ca/software-engineering/">waterloo</a>.{" "}
        <br />i’m into machine learning and game development.
      </p>
      <section className="facts" id="about">
        <h2>a little about me</h2>
        <p>i spoke at the{" "}
          <button
            className="un-link" aria-controls="photos"
            onPointerEnter={e => { if (e.pointerType === "mouse") setPreview(true); }}
            onPointerLeave={() => setPreview(false)}
            onFocus={e => { if (e.currentTarget.matches(":focus-visible")) setPreview(true); }}
            onBlur={() => setPreview(false)}
            onClick={() => { setSelected(1); setPreview(false); }}
          >united nations</button> in new york.
        </p>
        <p>my bot <Link href="/?p=laplace#projects">laplace</Link> hit #150 worldwide on pokémon showdown.</p>
      </section>
      <div className="gallery" id="photos" role="group" aria-label="Photos of Jayden"
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            advance(e.key === "ArrowRight" ? 1 : -1);
          }
        }}>
        <button className="stack" aria-label="Show next photo" onClick={() => advance(1)}>
          {photos.map((photo, i) => (
            <span className="print" key={photo.src} aria-hidden="true" data-depth={(i - current + count) % count}>
              <span className="photo">
                <Image src={photo.src} alt="" fill sizes="(max-width: 650px) 120px, 164px"
                  priority={i === 0} style={{ objectPosition: photo.position }} />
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
