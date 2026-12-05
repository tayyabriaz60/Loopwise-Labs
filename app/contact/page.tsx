import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Loopwise Labs about your data and the decisions you want to automate.",
};

// Set NEXT_PUBLIC_CONTACT_EMAIL in your environment before deploying.
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "loopwiselabs13@gmail.com";

export default function ContactPage() {
  return (
    <section style={{ borderTop: 0 }} className="contact-page">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)" }}>Let&apos;s close your loop.</h1>
        <p className="lead">
          Tell us about your data, the decisions you want to automate, and where things get stuck. We&apos;ll reply with where a loop would pay off first.
        </p>
        <div className="cta-row" style={{ marginTop: 40 }}>
          <a
            className="btn btn-primary"
            href={`mailto:${email}?subject=${encodeURIComponent("Project inquiry")}`}
          >
            Email us at {email}
          </a>
        </div>
      </div>
    </section>
  );
}
