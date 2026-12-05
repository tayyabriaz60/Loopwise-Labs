import Link from "next/link";
import Logo from "./Logo";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link href="/" className="logo-link" aria-label="Loopwise Labs home">
          <Logo />
        </Link>
        <nav className="nav-links" aria-label="Main">
          <Link href="/#approach">Approach</Link>
          <Link href="/#services">Services</Link>
          <Link href="/case-studies">Case studies</Link>
          <Link href="/contact" className="btn btn-primary btn-sm">
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
