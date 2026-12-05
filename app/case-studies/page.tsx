import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: "Case studies",
  description: "How Loopwise Labs closes the loop with forecasting, AI automation and deployment pipelines.",
};

export default function CaseStudiesPage() {
  return (
    <section style={{ borderTop: 0 }}>
      <div className="wrap page-hero">
        <p className="eyebrow">Case studies</p>
        <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>Work that closes the loop.</h1>
        <p className="lead">
          Real problems, the approach we took, and the results we measured.
        </p>
        <p className="sample-note">
          Sample content: client names and metrics are placeholders marked [X]. Replace them with approved client stories before publishing.
        </p>

        <div className="case-grid">
          {caseStudies.map((c) => (
            <Link href={`/case-studies/${c.slug}`} className="case-item" key={c.slug}>
              <div>
                <span className="tag">{c.category}</span>
                <h2>{c.title}</h2>
                <p>{c.summary}</p>
                <p className="client">{c.client}</p>
              </div>
              <div className="metrics">
                {c.metrics.map((m) => (
                  <div className="metric" key={m.label}>
                    <div className="value">{m.value}</div>
                    <div className="label">{m.label}</div>
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
