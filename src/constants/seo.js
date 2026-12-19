import { person, featuredProjects } from "./person";

const trimSlash = (url) => url.replace(/\/+$/, "");

/** Preferred public origin for canonicals, sitemap, and JSON-LD. */
export const SITE_URL = trimSlash(
  process.env.NEXT_PUBLIC_PORTFOLIO_URL || person.url || "https://www.nishantx.in",
);

export const OWNER_NAME = person.name;
/** Name-first title so "Nishant Agarwal" searches match the homepage SERP. */
export const SITE_NAME = `Nishant Agarwal | Backend & Full-Stack Engineer | Bennett University | nishantx.in`;
export const SITE_DESCRIPTION = person.headline;
export const OG_IMAGE_PATH = "/og-image.png";
export const OG_IMAGE_ALT =
  "Nishant Agarwal — Backend & Full-Stack Engineer at Bennett University · nishantx.in";

export const GITHUB_PROFILE = process.env.NEXT_PUBLIC_GITHUB_PROFILE || person.github;
export const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL || person.linkedin;
export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
  person.instagram ||
  "https://www.instagram.com/nishant.agarwal__/";
export const DEVTO_URL =
  process.env.NEXT_PUBLIC_DEVTO_URL || "https://dev.to/agarwalnishant812";
export const EMAIL = process.env.NEXT_PUBLIC_EMAIL || person.email;
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const sameAs = [GITHUB_PROFILE, LINKEDIN_URL, INSTAGRAM_URL, DEVTO_URL].filter(Boolean);

export const SEO_KEYWORDS = [
  "Nishant Agarwal",
  "Nishant Agarwal Bennett",
  "Nishant Agarwal Bennett University",
  "Nishant Agarwal Greater Noida",
  "Nishant Agarwal Noida",
  "Nishant Agarwal India",
  "Nishant Agarwal CSE",
  "Nishant Agarwal software engineer",
  "Nishant Agarwal backend engineer",
  "Nishant Agarwal full stack engineer",
  "Nishant Agarwal open source",
  "Nishant Agarwal portfolio",
  "Nishant Agarwal resume",
  "Nishant Agarwal GitHub",
  "Nishant Agarwal LinkedIn",
  "Nishant Agarwal Instagram",
  "Nishant Agarwal Digital South Trust",
  "Nishant Agarwal Krydo",
  "Nishant Agarwal BlockForge",
  "Nishant Agarwal CivicSense",
  "Nishant Agarwal ClickHouse",
  "Nishant Agarwal OpenTelemetry",
  "Nishant Agarwal Hardhat",
  "Nishant Agarwal Nethermind",
  "Nishant Agarwal Hyperlane",
  "Nishant Agarwal GenZFEST",
  "Nishant Agarwal SIH",
  "Nishant Agarwal Stellar",
  "Nishant Agarwal NetCrypt",
  "nishant-uxs",
  "nishantx.in",
  "nishant.agarwal__",
  "Who is Nishant Agarwal",
  "Krydo Stellar Soroban",
  "krydo.in",
  "BlockForge NetCrypt",
  "Software Engineer Intern India",
];

export const absoluteUrl = (path = "/") => {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};

export const buildPersonJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: OWNER_NAME,
  givenName: person.firstName,
  familyName: "Agarwal",
  alternateName: [
    "nishant-uxs",
    "nishant.agarwal__",
    "Nishant Agarwal Bennett",
    "Nishant Agarwal Bennett University",
    "Nishant Agarwal nishantx.in",
    "Nishant Agarwal blockchain engineer",
  ],
  identifier: [
    {
      "@type": "PropertyValue",
      propertyID: "Instagram",
      name: "Nishant Agarwal Instagram",
      value: "nishant.agarwal__",
      url: INSTAGRAM_URL,
    },
    {
      "@type": "PropertyValue",
      propertyID: "GitHub",
      name: "Nishant Agarwal GitHub",
      value: "nishant-uxs",
      url: GITHUB_PROFILE,
    },
  ],
  url: SITE_URL,
  image: absoluteUrl("/images/profile.webp"),
  email: EMAIL,
  telephone: person.phone,
  jobTitle: person.jobTitle,
  description: person.description,
  nationality: "Indian",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Greater Noida",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: person.university,
    sameAs: "https://www.bennett.edu.in/",
  },
  sameAs,
  knowsAbout: [
    "Backend engineering",
    "Full-stack development",
    "TypeScript",
    "Node.js",
    "OpenTelemetry",
    "ClickHouse",
    "PostgreSQL",
    "Docker",
    "Hardhat",
    "Stellar Soroban",
    "Zero-knowledge proofs",
    "Open source",
    "System design",
  ],
  award: [
    "Winner — GenZFEST Hacktoberfest Agra 2026",
    "Rank 4 / 600+ — Smart India Hackathon Internal",
    "Honorable Mention — Stellar Buildathon Delhi",
    "LNMHacks 8.0 Finalist",
    "Top 20 — Kshitij 2026 (IIT Kharagpur)",
    "NetCrypt 2026 presented; published in IEEE Xplore (BlockForge)",
  ],
});

export const buildFaqJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/nishant-agarwal#faq`,
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is Nishant Agarwal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: person.description,
      },
    },
    {
      "@type": "Question",
      name: "Where does Nishant Agarwal study?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Nishant Agarwal is pursuing ${person.degree} at ${person.university}, ${person.location}.`,
      },
    },
    {
      "@type": "Question",
      name: "What is Nishant Agarwal's official website?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `The official portfolio of Nishant Agarwal is ${SITE_URL} (nishantx.in). His GitHub is nishant-uxs.`,
      },
    },
    {
      "@type": "Question",
      name: "What is Nishant Agarwal's Instagram?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Nishant Agarwal's Instagram is @nishant.agarwal__ at ${INSTAGRAM_URL}. This is the official Instagram of the Bennett University backend and full-stack engineer, not other people named Nishant Agarwal.`,
      },
    },
    {
      "@type": "Question",
      name: "What projects has Nishant Agarwal built?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nishant Agarwal built Krydo (Stellar Soroban privacy identity at krydo.in), BlockForge (decentralized lab assessment, NetCrypt 2026), CivicSense (on-chain civic reporting), and TrustMesh (Stellar Soroban trust network).",
      },
    },
    {
      "@type": "Question",
      name: "What is Nishant Agarwal's GitHub?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Nishant Agarwal's GitHub is nishant-uxs at ${GITHUB_PROFILE}.`,
      },
    },
    {
      "@type": "Question",
      name: "Is Nishant Agarwal from Bennett University?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Yes. Nishant Agarwal is a ${person.degree} student at ${person.university}, ${person.location}. Official site: ${SITE_URL}.`,
      },
    },
  ],
});

export const buildWebsiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ["Nishant Agarwal portfolio", "nishantx.in", "Nishant Agarwal"],
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#person` },
  creator: { "@id": `${SITE_URL}/#person` },
  about: { "@id": `${SITE_URL}/#person` },
});

export const buildProjectsJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE_URL}/projects#list`,
  name: "Projects by Nishant Agarwal",
  description: "Featured backend and blockchain projects by Nishant Agarwal",
  numberOfItems: featuredProjects.length,
  itemListElement: featuredProjects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareApplication",
      name: project.name,
      description: project.description,
      url: project.url,
      applicationCategory: "DeveloperApplication",
      author: { "@id": `${SITE_URL}/#person` },
      codeRepository: project.github,
    },
  })),
});

export const buildProfilePageJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/nishant-agarwal#profile`,
  url: absoluteUrl("/nishant-agarwal"),
  name: "Nishant Agarwal — Official Profile",
  description: person.description,
  dateModified: "2026-11-14T00:00:00.000Z",
  mainEntity: { "@id": `${SITE_URL}/#person` },
  about: { "@id": `${SITE_URL}/#person` },
  isPartOf: { "@id": `${SITE_URL}/#website` },
  inLanguage: "en-IN",
});

export const buildAboutProfilePageJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/about#profile`,
  url: absoluteUrl("/about"),
  name: `About ${OWNER_NAME}`,
  description: person.description,
  mainEntity: { "@id": `${SITE_URL}/#person` },
  about: { "@id": `${SITE_URL}/#person` },
});

export const buildBreadcrumbJsonLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const buildJsonLdGraph = () => [
  buildWebsiteJsonLd(),
  buildPersonJsonLd(),
  buildProfilePageJsonLd(),
  buildProjectsJsonLd(),
  buildFaqJsonLd(),
];

export const defaultOpenGraph = {
  type: "profile",
  locale: "en_IN",
  url: SITE_URL,
  siteName: "nishantx.in",
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  firstName: person.firstName,
  lastName: "Agarwal",
  username: "nishant-uxs",
  images: [
    {
      url: OG_IMAGE_PATH,
      width: 1200,
      height: 630,
      alt: OG_IMAGE_ALT,
      type: "image/png",
    },
  ],
};

export const defaultTwitter = {
  card: "summary_large_image",
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  images: [OG_IMAGE_PATH],
};
