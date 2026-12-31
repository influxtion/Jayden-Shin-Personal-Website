export const jobs = [
  {
    company: "Magic Hour",
    role: "Machine Learning Intern",
    dates: "Dec 2026 – Present",
    description: "i’ve been testing how well coding agents can turn written instructions into video edits. one renderer cut export time by 74.7% on a 72-second edit. i wrote a regression test to check that the other 4,200 frames stayed pixel-identical.",
  },
  {
    company: "Marble Investments",
    role: "Operations Intern",
    dates: "Sep – Nov 2026",
    description: "i built a python stock screener for a $2m student-run fund. it pulled financial data from sec filings and vendor apis, then compared companies within each sector to narrow hundreds of stocks down to a shortlist.",
  },
  {
    company: "RookBook Sports",
    role: "Software Engineer Intern",
    dates: "Jun – Oct 2024",
    description: "i worked with two engineers to build a football agency’s website in flutter and dart. i built the roster, player profiles, and a way for clubs and players to get in touch.",
  },
];

export const leadership = [
  {
    company: "United Nations",
    role: "speaker",
    dates: "2025",
    description: "invited by the un to deliver a speech and attend a 3-day forum in new york. participated in discussions and small-group meetings with world leaders. delivered a live, televised speech to 1000+ people, including the un ecosoc president.",
  },
];

export const photos = [
  { src: "/night.webp", alt: "Jayden flashing a peace sign with a friend outside at night", position: "50% 62%" },
  { src: "/un-tight.webp", alt: "Jayden speaking at the 2025 UN ECOSOC Youth Forum in New York", caption: "speech in action\nun, nyc", position: "50% 37%" },
  { src: "/friends.webp", alt: "Two friends holding up peace signs", position: "50% 61%" },
  { src: "/headshot_2_optimized_1000.jpg", alt: "Studio portrait of Jayden Shin", position: "50% 14%" },
];

export const projects = [
  {
    slug: "laplace",
    name: "Laplace",
    summary: "battle ai · #150 worldwide",
    stack: "Python, Rust, PyTorch",
    description: "i built a bot that peaked at #150 worldwide (2,231 elo) on pokémon showdown’s gen 9 random battle ladder. the hard part is choosing a move before you know what your opponent picked or even who’s on their team.",
    details: [
      "i sample eight plausible opponent teams from revealed moves, turn order and usage data.",
      "a python process pool runs monte carlo tree search in parallel. a rust engine simulates both players’ moves for each team.",
      "laplace averages each move’s share of search visits. a pytorch value network uses 368 battle-state features to estimate win probability and rerank close calls.",
      "i traced decisions across 800+ ladder games and tested changes in 60+ self-play games per comparison.",
    ],
    links: [["Laplace site", "https://www.trylaplaceai.com/"], ["Search code", "https://github.com/influxtion/Laplace-Pokemon-Showdown-AI/blob/main/src/laplace/agent/engine_search.py"], ["GitHub", "https://github.com/influxtion/Laplace-Pokemon-Showdown-AI"]],
  },
  {
    slug: "cataloggraph",
    name: "CatalogGraph",
    summary: "product search & deduplication",
    stack: "PyTorch, FAISS, ONNX",
    description: "i built cataloggraph to spot duplicate products across stores, even when sellers use different titles. merchants can import a shopify catalog, review suggested groups and export the corrected listings.",
    details: [
      "i trained a minilm encoder and combined faiss vector search with bm25 keyword rankings across 200,000 offers.",
      {
        result: "49% fewer missed matches.",
        detail: "hybrid search found 413 of 446 held-out matches in the top 20, up from 381 with bm25 alone. recall@20 rose from 85.43% to 92.60%.",
      },
      {
        result: "73.45 f1 vs. 57.87 for boosted trees.",
        detail: "i fine-tuned a 125m-parameter roberta cross-encoder on 19,835 listing pairs and evaluated it on 4,500 pairs of unseen products.",
      },
      {
        result: "8.30× faster cpu inference.",
        detail: "int8 quantization in onnx runtime and a learned filter for easy pairs cut processing time from 68.01s with pytorch fp32 to 8.19s on 512 pairs.",
      },
    ],
    links: [["Open workspace", "https://influxtion.github.io/cataloggraph/review.html"], ["Benchmarks", "https://influxtion.github.io/cataloggraph/evidence.html"], ["GitHub", "https://github.com/influxtion/cataloggraph"]],
  },
  {
    slug: "calmpost",
    name: "Calmpost",
    summary: "hack the valley winner",
    stack: "FastAPI, TimescaleDB, Flutter",
    description: "we built a smart compost bin and a mobile app that tells you what to add, what to keep out and when the pile needs water. we won hack the valley.",
    details: [
      "i helped build the fastapi backend that collects moisture, temperature and co₂ readings from an arduino every second.",
      "postgres upserts merge partial readings by bin and timestamp, so retries don’t double-count samples.",
      "timescaledb continuous aggregates power 15-minute and daily trends in the flutter app.",
      "opencv detects each drop and gemini identifies the item. a separate rules engine keeps giving sensor-based advice when gemini is offline.",
    ],
    links: [["View on GitHub", "https://github.com/henryc08/Calmpost"]],
  },
  {
    slug: "scaler",
    name: "Progressive Difficulty Scaler",
    summary: "minecraft mod · 7,500+ downloads",
    stack: "Java, Fabric",
    description: "we built a minecraft mod to keep late-game fights challenging without making a fresh world harder. the server scores each player from 0 to 100 based on gear, enchantments, mining, exploration and boss kills.",
    details: [
      "when a mob spawns, we run the average score of all online players through a normalized logistic curve.",
      "each species has its own health and damage caps, so a zombie can scale more aggressively than an enderman.",
      "we tag each mob after scaling it so reloading the same mob won’t stack bonuses.",
      "server admins can tune the curve and reload the config without restarting the server.",
      { result: "we’ve reached over 7,500 downloads.", detail: "" },
    ],
    links: [["View on GitHub", "https://github.com/influxtion/Progressive-Difficulty-Scaler"]],
  },
] as const;
