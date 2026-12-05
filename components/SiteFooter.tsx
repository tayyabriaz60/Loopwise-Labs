import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <span>© 2026 Loopwise Labs. All rights reserved.</span>
        <div className="foot-links">
          <Link href="/case-studies">Case studies</Link>
          <Link href="/contact">Contact</Link>
          <span className="tagline">Close the loop.</span>
        </div>
      </div>
    </footer>
  );
}
