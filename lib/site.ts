export const siteUrl = "https://www.jaydenshin.com/";
export const siteName = "Jayden Shin";
export const description = "Jayden Shin, software engineering student at the University of Waterloo. Explore machine learning and game development projects including Laplace and CatalogGraph.";
export const portrait = new URL("headshot_2_optimized_1000.jpg", siteUrl).href;
export const github = "https://github.com/influxtion";
export const linkedin = "https://www.linkedin.com/in/jayden-shin/";

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteUrl + "#website",
      name: siteName,
      url: siteUrl,
    },
    {
      "@type": "ProfilePage",
      "@id": siteUrl + "#profile",
      name: siteName,
      url: siteUrl,
      description,
      isPartOf: { "@id": siteUrl + "#website" },
      mainEntity: {
        "@type": "Person",
        "@id": siteUrl + "#jayden-shin",
        name: siteName,
        url: siteUrl,
        image: portrait,
        sameAs: [github, linkedin],
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "University of Waterloo",
          url: "https://uwaterloo.ca/",
        },
        knowsAbout: ["Software engineering", "Machine learning", "Game development"],
      },
    },
  ],
};
