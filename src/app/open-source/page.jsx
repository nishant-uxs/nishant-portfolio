import { person } from "../../constants/person";
import {
  defaultOpenGraph,
  defaultTwitter,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildPersonJsonLd,
} from "../../constants/seo";
import { SeoDocShell } from "../_components/SeoDocShell";

const contributions = [
  {
    repo: "ClickHouse/ClickHouse",
    pr: "#114003",
    url: "https://github.com/ClickHouse/ClickHouse/pull/114003",
    merged: "Aug 2026",
    blurb: "Keeper writeAt across log segments no longer reports CORRUPTED_DATA after a crash.",
  },
  {
    repo: "open-telemetry/opentelemetry-collector-contrib",
    pr: "#53100",
    url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/53100",
    merged: "Dec 2026",
    blurb: "BMC Helix rate counters protected from races and out-of-order samples.",
  },
  {
    repo: "open-telemetry/opentelemetry-collector",
    pr: "#16144",
    url: "https://github.com/open-telemetry/opentelemetry-collector/pull/16144",
    merged: "Oct 2026",
    blurb: "Literal env provider defaults redacted from the unexpanded config snapshot.",
  },
  {
    repo: "mastra-ai/mastra",
    pr: "#20487 · #20518",
    url: "https://github.com/mastra-ai/mastra/pull/20487",
    merged: "Jul–Aug 2026",
    blurb: "Declined tools never execute; terminal nested snapshots reused on parallel restart.",
  },
  {
    repo: "NethermindEth/nethermind",
    pr: "#12739",
    url: "https://github.com/NethermindEth/nethermind/pull/12739",
    merged: "Sep 2026",
    blurb: "eth_syncing includes the beacon tip during consensus-layer catch-up.",
  },
  {
    repo: "NomicFoundation/hardhat",
    pr: "#8464",
    url: "https://github.com/NomicFoundation/hardhat/pull/8464",
    merged: "Jul 2026",
    blurb: "Configuration variables prefer process.env before plugin hooks.",
  },
  {
    repo: "hyperlane-xyz/hyperlane-monorepo",
    pr: "#9181",
    url: "https://github.com/hyperlane-xyz/hyperlane-monorepo/pull/9181",
    merged: "Aug 2026",
    blurb: "Indexer no longer panics in HyperlaneMessage::from on malformed payloads.",
  },
  {
    repo: "FilOzone/pdp · filecoin-services",
    pr: "#287 · #566",
    url: "https://github.com/FilOzone/pdp/pull/287",
    merged: "Aug 2026",
    blurb: "PiecesScheduledForRemoval event and matching PDPVerifier ABI.",
  },
  {
    repo: "wevm/viem",
    pr: "#4903",
    url: "https://github.com/wevm/viem/pull/4903",
    merged: "Jul 2026",
    blurb: "Restored type: module in emitted types for NodeNext ESM.",
  },
  {
    repo: "WalletConnect/walletconnect-monorepo",
    pr: "#7302",
    url: "https://github.com/WalletConnect/walletconnect-monorepo/pull/7302",
    merged: "Jul 2026",
    blurb: "EventEmitter fields annotated for modern @types/node.",
  },
  {
    repo: "mozarkai/optics-framework",
    pr: "#1213",
    url: "https://github.com/mozarkai/optics-framework/pull/1213",
    merged: "Dec 2026",
    blurb: "Live mode refuses module names that sanitizing would silently change.",
  },
];

export const metadata = {
  title: "Nishant Agarwal Open Source — ClickHouse, OpenTelemetry, Hardhat",
  description:
    "Merged open-source contributions by Nishant Agarwal (nishant-uxs): ClickHouse, OpenTelemetry, Mastra, Nethermind, Hardhat, Hyperlane, FilOzone, and viem.",
  keywords: [
    "Nishant Agarwal open source",
    "Nishant Agarwal ClickHouse",
    "Nishant Agarwal OpenTelemetry",
    "Nishant Agarwal Hardhat",
    "Nishant Agarwal Nethermind",
    "nishant-uxs pull requests",
  ],
  alternates: { canonical: "/open-source" },
  openGraph: {
    ...defaultOpenGraph,
    url: absoluteUrl("/open-source"),
    title: "Nishant Agarwal — Open Source Contributions",
    description:
      "Upstream PRs by Nishant Agarwal across ClickHouse, OpenTelemetry, Hardhat, and more.",
  },
  twitter: {
    ...defaultTwitter,
    title: "Nishant Agarwal — Open Source",
  },
};

const jsonLd = [
  buildPersonJsonLd(),
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Nishant Agarwal", path: "/nishant-agarwal" },
    { name: "Open Source", path: "/open-source" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Open-source contributions by Nishant Agarwal",
    itemListElement: contributions.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: entry.url,
      name: `${entry.repo} ${entry.pr}`,
      description: entry.blurb,
    })),
  },
];

export default function OpenSourcePage() {
  return (
    <SeoDocShell title="Open Source — Nishant Agarwal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article>
        <p className="seo-doc-kicker">nishantx.in · GitHub nishant-uxs</p>
        <h1>Open source by Nishant Agarwal</h1>
        <p className="seo-doc-lead">
          Merged upstream pull requests from <strong>Nishant Agarwal</strong> across databases,
          observability, and developer tooling.
        </p>
        <p>
          Every entry below is merged upstream; open PRs are not listed. Full profile:{" "}
          <a href="/nishant-agarwal">Nishant Agarwal</a>.
        </p>

        <section>
          <h2>Merged pull requests</h2>
          <ul className="seo-doc-list">
            {contributions.map((entry) => (
              <li key={entry.url}>
                <a href={entry.url}>
                  {entry.repo} {entry.pr}
                </a>{" "}
                <span className="seo-doc-muted">(merged {entry.merged})</span> — {entry.blurb}
              </li>
            ))}
          </ul>
        </section>

        <div className="seo-doc-footer-links">
          <a href="/nishant-agarwal">Nishant Agarwal profile</a>
          <a href="/projects">Projects</a>
          <a href={person.github}>GitHub</a>
          <a href={person.resumePath}>Resume</a>
        </div>
      </article>
    </SeoDocShell>
  );
}
