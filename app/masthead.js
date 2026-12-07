// The wordmark and navigation, set in the top left of the landing screen.
// Anything passed as children sits between the tagline and the links.
// The links scroll down to sections further along the same page.
export default function Masthead({ children }) {
  return (
    <header className="masthead masthead-hero">
      <h1 className="masthead-name rise" style={{ "--d": "0.1s" }}>
        <a href="#top">SHAY</a>
      </h1>
      <p className="masthead-tag rise" style={{ "--d": "0.25s" }}>
        Luxury Travel Concierge
      </p>
      {children}
      <nav className="masthead-nav rise" style={{ "--d": "0.4s" }} aria-label="Main">
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
