import Link from "next/link";
import { caseStudies } from "@/lib/caseStudies";

const services = [
  {
    tag: "Data science",
    title: "Forecasting & predictive models",
    body: "Models that answer the questions your dashboards can't, built on your real data.",
    items: ["Demand and revenue forecasting", "Anomaly and risk detection", "Model evaluation and monitoring"],
  },
  {
    tag: "AI automation",
    title: "Workflows that remove manual work",
    body: "Automation that takes action on model output, with people in the loop where it matters.",
    items: ["Process and document automation", "Decision triggers and routing", "Integrations with your existing tools"],
  },
  {
    tag: "DevOps",
    title: "Deployment pipelines your team trusts",
    body: "Reliable infrastructure that ships changes safely and keeps them running.",
    items: ["CI/CD and release automation", "Cloud infrastructure and scaling", "Observability and incident readiness"],
  },
];

export default function HomePage() {
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <p className="eyebrow">Data science · AI automation · DevOps</p>
          <h1>
            Close the <span>loop.</span>
          </h1>
          <p className="lead">
            Loopwise Labs turns data into automated, reliable action. We connect predictive models,
            AI automation, and live deployments into one workflow, so insights flow straight into
            decisions and systems.
          </p>
          <div className="cta-row">
            <Link href="/contact" className="btn btn-primary">Start a project</Link>
            <Link href="/case-studies" className="btn btn-ghost">See our work</Link>
          </div>

          <div className="loop" aria-label="Predict, automate, ship loop">
            <div className="stage">
              <div className="num">01 · PREDICT</div>
              <h3>Data science</h3>
              <p>Research-driven models surface what matters in your data.</p>
            </div>
            <div className="arrow" aria-hidden="true">→</div>
            <div className="stage">
              <div className="num">02 · AUTOMATE</div>
              <h3>AI automation</h3>
              <p>Automation acts on those findings, so manual work goes away.</p>
            </div>
            <div className="arrow" aria-hidden="true">→</div>
            <div className="stage">
              <div className="num">03 · SHIP</div>
              <h3>DevOps</h3>
              <p>Infrastructure ships and maintains the result safely at scale.</p>
            </div>
          </div>
          <p className="loop-caption">Each stage feeds the next, which is why we call it a loop.</p>
        </div>
      </div>

      <section id="services">
        <div className="wrap">
          <h2 className="section-title">End-to-end work across the whole loop.</h2>
          <p className="section-sub">
            Start with one piece or bring us the full chain. Every engagement is built to run in production, not just in a slide deck.
          </p>
          <div className="cards">
            {services.map((s) => (
              <article className="card" key={s.title}>
                <span className="tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <ul>
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 className="section-title">Work that moved the numbers.</h2>
              <p className="section-sub">A few examples of how we close the loop for teams like yours.</p>
            </div>
            <Link href="/case-studies" className="text-link">All case studies →</Link>
          </div>
          <div className="cards">
            {caseStudies.map((c) => (
              <Link href={`/case-studies/${c.slug}`} className="card" key={c.slug}>
                <span className="tag">{c.category}</span>
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <span className="read">Read the case study →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="approach">
        <div className="wrap split">
          <div>
            <h2 className="section-title">One team, one connected workflow.</h2>
            <p className="section-sub">
              Our research-driven team does the work end to end, so nothing gets lost between the analysis, the automation, and the system that runs it.
            </p>
            <div className="steps">
              <div className="step">
                <div className="dot">1</div>
                <div>
                  <h4>Research the signal</h4>
                  <p>We find the patterns in your data that actually change decisions.</p>
                </div>
              </div>
              <div className="step">
                <div className="dot">2</div>
                <div>
                  <h4>Automate the response</h4>
                  <p>We design AI automation that acts on those findings.</p>
                </div>
              </div>
              <div className="step">
                <div className="dot">3</div>
                <div>
                  <h4>Ship and maintain it</h4>
                  <p>We run the infrastructure that deploys and supports it at scale.</p>
                </div>
              </div>
            </div>
          </div>
          <blockquote className="quote">
            Most teams have dashboards that tell them what happened. <strong>We build the loop that does something about it.</strong>
            <div className="who">Loopwise Labs</div>
          </blockquote>
        </div>
      </section>

      <section id="clients">
        <div className="wrap">
          <h2 className="section-title">Built for teams that want to move faster.</h2>
          <p className="section-sub">
            We work with startups and growing companies that want speed without operational chaos. Whether you need a forecasting model, a workflow that removes manual work, or a deployment pipeline your team can trust, we build it end to end.
          </p>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <div className="contact-box">
            <h2 className="section-title">Ready to close the loop?</h2>
            <p className="section-sub">
              Tell us about your data and the decisions you want to automate. We&apos;ll tell you where a loop would pay off first.
            </p>
            <Link href="/contact" className="btn btn-primary">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
