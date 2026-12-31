import Intro from "./components/Intro";
import Projects from "./components/Projects";
import SectionHeading from "./components/SectionHeading";
import { jobs, leadership } from "@/lib/data";
import { siteUrl } from "@/lib/site";

// The project picker changes a section of the same portfolio.
export const metadata = { alternates: { canonical: siteUrl } };

function Experience({ entries }: { entries: typeof jobs }) {
  return entries.map(entry => (
    <div className="experience" key={entry.company}>
      <h3>{entry.company}</h3>
      <span className="role">{entry.role}</span>
      <span className="date">{entry.dates}</span>
      <p>{entry.description}</p>
    </div>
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
        <SectionHeading>where i’ve worked</SectionHeading>
        <Experience entries={jobs} />
      </section>
      <section className="work" id="leadership">
        <SectionHeading>leadership</SectionHeading>
        <Experience entries={leadership} />
      </section>
      <Projects selected={p} />
    </>
  );
}
