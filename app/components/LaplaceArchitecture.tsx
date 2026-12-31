"use client";

import { useState } from "react";
import styles from "./Architecture.module.css";

// Stock ladder settings in cli/ladder.py and EnginePlayer._turn_search_budget.
// A tree represents a sampled opponent team, not a dedicated CPU thread.
const budgets = [
  { label: "standard", teams: 8, ms: 150 },
  { label: "low info", teams: 16, ms: 75 },
];

function Junction({ split = false }: { split?: boolean }) {
  return (
    <svg className={styles.junction} viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true">
      {split ? (
        <path d="M200 0V12H66Q61 12 61 17V28M200 12H262Q267 12 267 17V28M57 24L61 28L65 24M263 24L267 28L271 24" />
      ) : (
        <path d="M96 0V7Q96 12 101 12H299Q304 12 304 7V0M200 12V28M196 24L200 28L204 24" />
      )}
    </svg>
  );
}

function Forest({ teams }: { teams: number }) {
  const spacing = 400 / teams;
  return (
    <svg className={styles.forest} viewBox="0 0 400 92" aria-hidden="true">
      <path d={`M200 0V11 M${spacing / 2} 11H${400 - spacing / 2} M${spacing / 2} 80H${400 - spacing / 2} M200 80V90M196 86L200 90L204 86`} />
      {Array.from({ length: teams }, (_, i) => {
        const flip = i % 3 === 1 || i % 5 === 0;
        const leaf = i % 4 < 2 ? 5 : 17;
        const x = (i + 0.5) * spacing;
        return (
          <g key={i} transform={`translate(${x} 0) scale(${(flip ? -1 : 1) * spacing / 50} 1)`}>
            <path d="M0 11V21M0 21L-11 35L-17 50M-11 35L-5 50M0 21L11 35L5 50M11 35L17 50M-5 50L-9 63M-5 50L-1 63" />
            <path className={styles.hot} d={`M0 21L11 35L${leaf} 50L10 63`} />
            <path d="M10 65L0 74V80" />
            <rect x="-2" y="19" width="4" height="4" />
            <rect className={styles.leaf} x="8" y="61" width="4" height="4" />
          </g>
        );
      })}
    </svg>
  );
}

// A few representative units per layer. The labels give the actual layer widths.
const layers = [368, 256, 128, 1].map((width, i) => ({
  width,
  x: 22 + 64 * i,
  ys: Array.from({ length: [7, 6, 4, 1][i] }, (_, j) =>
    35 + (j - [3, 2.5, 1.5, 0][i]) * 10),
}));

function ValueNetwork() {
  return (
    <svg viewBox="0 0 236 90" className={styles.network} aria-hidden="true">
      {layers.slice(1).map(({ x, ys }, i) => (
        <g key={x}>
          {layers[i].ys.map(y => ys.map(nextY => (
            <line key={y + "-" + nextY} x1={layers[i].x} y1={y} x2={x} y2={nextY} />
          )))}
        </g>
      ))}
      <path className={styles.hot} d="M22 25L86 50L150 20L214 35" />
      {layers.map(({ x, ys, width }) => (
        <g key={x}>
          {ys.map(y => <rect key={y} x={x - 2.5} y={y - 2.5} width="5" height="5" />)}
          <text x={x} y="85" textAnchor="middle">{width}</text>
        </g>
      ))}
    </svg>
  );
}

export default function LaplaceArchitecture() {
  const [budget, setBudget] = useState(budgets[0]);
  return (
    <figure className={styles.diagram}>
      <figcaption>
        laplace architecture
        <span role="group" aria-label="Search budget">
          {budgets.map(option => (
            <button key={option.label} aria-pressed={budget === option} onClick={() => setBudget(option)}>
              {option.label}
            </button>
          ))}
        </span>
      </figcaption>
      <div className={styles.inputs}>
        <div>live battle state<small>poke-env · turn log</small></div>
        <div>opponent priors<small>gen 9 usage data</small></div>
      </div>
      <Junction />
      <div className={styles.stage}>
        infer hidden sets
        <small>revealed moves · speed · item locks</small>
      </div>
      <div className={styles.down} />
      <div className={styles.compute}>
        <div className={styles.label}>parallel monte carlo tree search</div>
        <div className={styles.budget} aria-live="polite" aria-atomic="true">
          <strong>{budget.teams} teams × {budget.ms} ms</strong>
          <span>{budget.teams === 16
            ? "up to three opponents revealed and no moves seen from the active opponent. twice the teams, half the time per team."
            : "one rust search per sampled team. up to four python workers share a budget of eight engine threads."}</span>
        </div>
        <Forest teams={budget.teams} />
        <div className={styles.policy}>
          pool action visits
          <small>π(a) = meanᵢ [ Nᵢ(a) / Nᵢ ]</small>
        </div>
      </div>
      <Junction split />
      <div className={styles.branches}>
        <div className={styles.bypass}>
          <span>clear lead</span>
          <div>keep search ranking</div>
        </div>
        <div className={styles.close}>
          <span>close call · gap ≤ 0.11</span>
          <div className={styles.rollout}>
            simulate one turn
            <small>up to 3 actions × 2 replies<br />across up to 4 teams</small>
          </div>
          <div className={styles.down} />
          <div className={styles.value}>
            pytorch value network
            <ValueNetwork />
            <small>relu → relu → sigmoid</small>
          </div>
          <div className={styles.down} />
          <div>rerank by win probability<small>weighted by reply visits<br />and outcome probabilities</small></div>
        </div>
      </div>
      <svg className={styles.junction} viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true">
        <path d="M61 0V8Q61 13 66 13H262Q267 13 267 8V0M200 13V28M196 24L200 28L204 24" />
      </svg>
      <div className={styles.stage}>
        filter ineffective actions
        <small>no-op check · choice lock guard</small>
      </div>
      <div className={styles.down} />
      <div className={styles.output}>
        sample a legal move or switch
        <small>eligible scores ≥ 90% of the leader</small>
      </div>
    </figure>
  );
}
