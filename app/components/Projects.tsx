import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";
import { Arrow, OutLink } from "./Links";
import SectionHeading from "./SectionHeading";
import MobInspector from "./MobInspector";
import LaplaceArchitecture from "./LaplaceArchitecture";
import CatalogArchitecture from "./CatalogArchitecture";

export default function Projects({ selected }: { selected?: string }) {
  const project = projects.find(item => item.slug === selected) ?? projects[0];

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="projects-heading">
        <SectionHeading id="projects-heading">things i’ve built</SectionHeading>
        <OutLink href="https://github.com/influxtion?tab=repositories">All repositories</OutLink>
      </div>
      <div className="projects">
        <nav aria-label="Choose a project" className="project-list">
          {projects.map(item => (
            <Link key={item.slug} href={`/?p=${item.slug}#projects`}
              aria-current={item.slug === project.slug ? "true" : undefined}>
              <strong>{item.slug === "scaler"
                ? <><span className="full-name">Progressive </span>Difficulty Scaler</>
                : item.name}</strong>
              <span>{item.summary}</span>
              {item.slug === project.slug && <Arrow />}
            </Link>
          ))}
        </nav>
        <article key={project.slug} aria-labelledby="project-title">
          <div className="project-title">
            <h3 id="project-title">{project.name}</h3>
            <span>{project.stack}</span>
          </div>
          <p>{project.description}</p>
          <ul className="project-details">
            {project.details.map(item => (
              typeof item === "string"
                ? <li key={item}>{item}</li>
                : <li key={item.result}><strong>{item.result}</strong> {item.detail}</li>
            ))}
          </ul>
          {project.slug === "scaler" && <MobInspector />}
          {project.slug === "laplace" && <LaplaceArchitecture />}
          {project.slug === "cataloggraph" && <CatalogArchitecture />}
          {project.slug === "calmpost" && (
            <Image className="project-shot" src="/calmpost-app.webp"
              alt="Calmpost sensor readings, recommendations and compost history" width={800} height={500} />
          )}
          <div className="project-links">
            {project.links.map(([label, url]) => <OutLink key={url} href={url}>{label}</OutLink>)}
          </div>
          <a className="back-to-projects" href="#projects"><Arrow angle={-90} /> Back to projects</a>
        </article>
      </div>
    </section>
  );
}
