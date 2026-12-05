import Link from "next/link";

// The wordmark and navigation, set in the top left of every page.
// Anything passed as children sits between the tagline and the links.
export default function Masthead({ hero = false, current, children }) {
  const Name = hero ? "h1" : "p";
  return (
    <header className={`masthead ${hero ? "masthead-hero" : ""}`.trim()}>
      <Name className="masthead-name rise" style={{ "--d": "0.1s" }}>
        <Link href="/">SHAY</Link>
      </Name>
      <p className="masthead-tag rise" style={{ "--d": "0.25s" }}>
        Luxury Travel Concierge
      </p>
      {children}
      <nav className="masthead-nav rise" style={{ "--d": "0.4s" }} aria-label="Main">
        <Link href="/about" aria-current={current === "about" ? "page" : undefined}>
          About
        </Link>
        <Link href="/contact" aria-current={current === "contact" ? "page" : undefined}>
          Contact
        </Link>
      </nav>
    </header>
  );
}
