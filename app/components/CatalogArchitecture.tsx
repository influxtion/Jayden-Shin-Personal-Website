"use client";

import { useState } from "react";
import graph from "./Architecture.module.css";
import css from "./CatalogArchitecture.module.css";

const reports = "https://github.com/influxtion/cataloggraph/blob/main/reports/";

// Exact-pair-disjoint WDC Block audit, reports/wdc-overlap-audit.json.
// Each cutoff reads the same rankings. The fusion pool always contains 100 candidates.
const positives = 446;
const cutoffs = [
  { k: 5, bm25: 250, trained: 270, hybrid: 291, reranked: 310 },
  { k: 20, bm25: 381, trained: 382, hybrid: 413, reranked: 410 },
  { k: 100, bm25: 439, trained: 404, hybrid: 441, reranked: 441 },
];

// Separate native INT8 evaluation on unseen products, reports/browser-cascade.json.
const pairs = 4500;
const matchers = [
  { label: "gated", calls: 1810, tp: 376, fp: 149, fn: 124 },
  { label: "full", calls: 4500, tp: 387, fp: 165, fn: 113 },
];

function Junction({ split = false }: { split?: boolean }) {
  return (
    <svg className={graph.junction} viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true">
      <path d={split
        ? "M200 0V12H101Q96 12 96 17V28M200 12H299Q304 12 304 17V28M92 24L96 28L100 24M300 24L304 28L308 24"
        : "M96 0V7Q96 12 101 12H299Q304 12 304 7V0M200 12V28M196 24L200 28L204 24"} />
    </svg>
  );
}

// Schematic posting lists and layered nearest-neighbor links.
function Postings() {
  return (
    <svg className={css.index} viewBox="0 0 152 69" aria-hidden="true">
      {[5, 3, 6, 4].map((length, i) => (
        <g key={i} transform={`translate(4 ${9 + 17 * i})`}>
          <path d={`M${[7, 1, 13, 6][i]} 0H33`} strokeWidth="4" />
          <path d={`M39 0H${32 + length * 18}`} />
          {Array.from({length}, (_, j) => (
            <rect key={j} className={j === 2 || i === 2 && j === 4 ? graph.leaf : css.cell}
              x={44 + j * 18} y="-4" width="9" height="8" />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Neighbors() {
  return (
    <svg className={css.index} viewBox="0 0 152 69" aria-hidden="true">
      <path strokeDasharray="3 3" d="M23 7V58M67 7V58M118 7V58M45 32V58M94 32V58" />
      <path d="M23 7H118M23 32H118M23 32Q45 6 67 32M67 32Q94 6 118 32M8 58H144M23 58Q45 34 67 58M67 58Q94 34 118 58M94 58Q118 36 144 58" />
      <path className={graph.hot} d="M23 7H67V32H94V58H106" />
      {[[23, 67, 118], [23, 45, 67, 94, 118], [8, 23, 34, 45, 56, 67, 81, 94, 106, 118, 131, 144]].map((xs, i) =>
        xs.map(x => <rect key={i + "-" + x} className={x === 106 ? graph.leaf : undefined}
          x={x - 2.5} y={[7, 32, 58][i] - 2.5} width="5" height="5" />)
      )}
    </svg>
  );
}

function Recall({ hits, k }: { hits: number; k: number }) {
  const percent = (100 * hits / positives).toFixed(2) + "%";
  return (
    <div className={css.recall}>
      <div aria-hidden="true"><span style={{ width: percent }} /></div>
      <small>{percent} recall@{k}</small>
    </div>
  );
}

function Retrieval() {
  const [limit, setLimit] = useState(cutoffs[0]);
  const { k, bm25, trained, hybrid, reranked } = limit;
  return (
    <figure className={graph.diagram}>
      <figcaption>
        candidate retrieval
        <span role="group" aria-label="Retrieval cutoff">
          {cutoffs.map(c => (
            <button key={c.k} aria-pressed={limit === c} onClick={() => setLimit(c)}>top {c.k}</button>
          ))}
        </span>
      </figcaption>
      <div className={graph.stage}>search 200,000 offers<small>title · brand · description</small></div>
      <Junction split />
      <div className={graph.inputs}>
        <div>
          bm25 keywords
          <small>title + brand</small>
          <Postings />
          <small>inverted index<br />k₁ = 1.2 · b = .75</small>
          <Recall hits={bm25} k={k} />
        </div>
        <div>
          tuned minilm
          <small>all three fields</small>
          <Neighbors />
          <small>faiss hnsw<br />m = 32 · ef = 128</small>
          <Recall hits={trained} k={k} />
        </div>
      </div>
      <Junction />
      <div className={graph.compute}>
        <div className={graph.label}>reciprocal rank fusion</div>
        <small>top 100 per index → 100 candidates</small>
        <div className={css.formula}>
          <span>0.5 / (30 + keyword rank)</span> + <span>0.5 / (30 + vector rank)</span>
        </div>
        <Recall hits={hybrid} k={k} />
      </div>
      <div className={graph.down} />
      <div className={graph.stage}>
        gradient-boosted reranker
        <small>25% pair score + 75% rank prior</small>
        <Recall hits={reranked} k={k} />
      </div>
      <div className={css.insight} aria-live="polite">
        {k === 5 && `the reranker was tuned for the first five results. it finds ${reranked} of ${positives} matches, ${reranked - hybrid} more than rank fusion alone.`}
        {k === 20 && `in the first 20 results, rank fusion finds ${hybrid} of ${positives} matches. reranking finds ${reranked}, a tradeoff for better top-five recall.`}
        {k === 100 && `both methods find ${hybrid} of ${positives} matches. reranking changes the order of the 100 candidates without changing which listings make the cut.`}
      </div>
      <a className={css.report} href={reports + "wdc-overlap-audit.json"} target="_blank" rel="noreferrer">wdc block · retrieval audit ↗</a>
    </figure>
  );
}

function PairEncoder() {
  return (
    <svg className={css.encoder} viewBox="0 0 240 78" aria-hidden="true">
      {[0, 1].map(i => (
        <g key={i} transform={`translate(${i * 120} 0)`}>
          <text x="60" y="12" textAnchor="middle">listing {i ? "b" : "a"}</text>
          {Array.from({ length: 6 }, (_, j) => (
            <rect key={j} x={10 + 17 * j} y="20" width="14" height="7"
              className={i === 0 ? css.cell : graph.leaf} />
          ))}
        </g>
      ))}
      {Array.from({ length: 12 }, (_, j) => (
        <path key={j} d={`M${17 + 17 * j + (j >= 6 ? 18 : 0)} 29L${j % 2 ? 88 : 152} 52L120 74`} />
      ))}
      <path className={graph.hot} d="M51 29L152 52L120 74L88 52L188 29" />
      <rect x="117" y="71" width="6" height="6" className={graph.leaf} />
    </svg>
  );
}

function Matching() {
  const [mode, setMode] = useState(matchers[0]);
  const { calls, tp, fp, fn } = mode;
  const skipped = pairs - calls;
  const f1 = (200 * tp / (2 * tp + fp + fn)).toFixed(2);
  return (
    <figure className={graph.diagram}>
      <figcaption>
        pair matching
        <span role="group" aria-label="Pair scoring mode">
          {matchers.map(m => (
            <button key={m.label} aria-pressed={mode === m} onClick={() => setMode(m)}>{m.label}</button>
          ))}
        </span>
      </figcaption>
      <div className={graph.stage}>query + candidate<small>4,500 unseen-product test pairs</small></div>
      <div className={graph.down} />
      <div className={graph.compute}>
        <div className={graph.label}>{skipped ? "gradient-boosted filter" : "filter disabled"}</div>
        <small>{skipped ? "20 pair features · 220 trees" : "all pairs go to roberta"}</small>
        <div className={css.routing} aria-hidden="true">
          <div style={{ width: 100 * skipped / pairs + "%" }} />
        </div>
        <div className={css.routes}>
          <span>{skipped.toLocaleString("en-US")} skipped</span>
          <span>{calls.toLocaleString("en-US")} scored</span>
        </div>
      </div>
      <div className={graph.down} />
      <div className={graph.value}>
        roberta cross-encoder
        <small>125m parameters · onnx int8</small>
        <PairEncoder />
        <small>joint encoding → softmax → p(match)</small>
      </div>
      <div className={graph.down} />
      <div className={graph.output} aria-live="polite">
        {tp + fp} predicted matches · {f1} f1
        <small>p(match) ≥ 0.9459</small>
      </div>
      <div className={css.insight}>
        {skipped
          ? "pairs with a filter score below 0.1249 count as non-matches. that saves 59.8% of roberta calls."
          : "the cross-encoder checks every pair, including easy negatives. this sets the full int8 baseline."}
      </div>
      <a className={css.report} href={reports + "browser-cascade.json"} target="_blank" rel="noreferrer">wdc products · native int8 evaluation ↗</a>
    </figure>
  );
}

export default function CatalogArchitecture() {
  return (
    <div className={css.pipeline}>
      <Retrieval />
      <Matching />
    </div>
  );
}
