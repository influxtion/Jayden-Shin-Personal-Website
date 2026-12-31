"use client";

import { useState } from "react";
import { mobs, sample } from "@/lib/scaling";

export default function MobInspector() {
  const [score, setScore] = useState(60);
  const [index, setIndex] = useState(0);
  const mob = mobs[index];
  const result = sample(score, mob);

  return (
    <section className="inspector" aria-label="Mod simulator using the default configuration">
      <div className="inspector-head">
        <a href="https://github.com/influxtion/Progressive-Difficulty-Scaler/blob/main/src/main/java/com/progdiff/scaling/MobScaler.java"
          target="_blank" rel="noreferrer">MobScaler.java ↗</a>
        <select aria-label="Choose a mob" value={index} onChange={e => setIndex(Number(e.target.value))}>
          {mobs.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}
        </select>
      </div>
      <div className="trace">
        <div><code>f = <b>curveFraction</b>({score}, cfg)</code><span>{result.f.toFixed(3)}</span></div>
        <div><code>hpMult = 1 + {mob.hp.toFixed(1)} * f</code><span>{result.hp.toFixed(2)}×</span></div>
        <div><code>dmgMult = 1 + {mob.damage.toFixed(1)} * f</code><span>{result.damage.toFixed(2)}×</span></div>
      </div>
      <label htmlFor="progress">server progress <span>{score} / 100</span></label>
      <input type="range" id="progress" min="0" max="100" value={score}
        onChange={e => setScore(Number(e.target.value))} />
      <output htmlFor="progress">{mob.name} · {result.hp.toFixed(2)}× health · {result.damage.toFixed(2)}× damage</output>
    </section>
  );
}
