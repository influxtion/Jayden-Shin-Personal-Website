import Intro from "./components/Intro";
import Projects from "./components/Projects";
import { jobs, leadership } from "@/lib/data";

function Experience({ entries }: { entries: typeof jobs }) {
  return entries.map(entry => (
    <details key={entry.company}>
      <summary>
        <strong>{entry.company}</strong>
        <span>{entry.role}</span>
        <span className="date">{entry.dates}</span>
        <span className="toggle" aria-hidden="true" />
      </summary>
      <p>{entry.description}</p>
    </details>
  ));
}

export default async function Home({ searchParams }: {
  searchParams: Promise<{ p?: string }>;
}) {
  const { p } = await searchParams;
  return (
    <>
      <h1 className="sr">About Jayden Shin</h1>
      <Intro />
      <section className="work" id="work">
        <h2>where i’ve worked</h2>
        <Experience entries={jobs} />
      </section>
      <section className="work" id="leadership">
        <h2>leadership</h2>
        <Experience entries={leadership} />
      </section>
      <Projects selected={p} />
    </>
  );
}
