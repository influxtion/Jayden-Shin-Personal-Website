export function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg className="arrow" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <path transform={`rotate(${angle} 10 10)`} d="M2 10h16m-6.5-6.5L18 10l-6.5 6.5"
        fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="external" href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
      {children}<Arrow angle={-45} />
    </a>
  );
}

export function Navigation() {
  return (
    <nav aria-label="Main">
      <a href="#top">About</a>
      <a href="#projects">Projects</a>
      <OutLink href="/resume.pdf">Résumé</OutLink>
    </nav>
  );
}
