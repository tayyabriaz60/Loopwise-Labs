import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Not found" };
  return { title: study.title, description: study.summary };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <section style={{ borderTop: 0 }} className="case-detail">
      <div className="wrap">
        <Link href="/case-studies" className="back">← All case studies</Link>
        <span className="tag">{study.category}</span>
        <h1>{study.title}</h1>
        <p className="client">{study.client}</p>
        <p className="sample-note" style={{ marginTop: 20 }}>
          Sample content. Replace the client name and [X] metrics with approved details.
        </p>

        <div className="case-body">
          <div>
            <section className="block">
              <h2>The challenge</h2>
              <p>{study.challenge}</p>
            </section>
            <section className="block">
              <h2>What we did</h2>
              <ul>
                {study.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>
            <section className="block">
              <h2>Ready for something similar?</h2>
              <Link href="/contact" className="btn btn-primary">Talk to us</Link>
            </section>
          </div>

          <aside className="metrics">
            <h2 style={{ fontSize: "1.2rem", marginBottom: 4 }}>Results</h2>
            {study.metrics.map((m) => (
              <div className="metric" key={m.label}>
                <div className="value">{m.value}</div>
                <div className="label">{m.label}</div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
