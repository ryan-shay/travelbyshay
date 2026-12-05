import Image from "next/image";
import Reveal from "./reveal";
import Footer, { EMAIL } from "./footer";
import Masthead from "./masthead";
import Globe from "./globe";
import HashScroll from "./hash-scroll";

// The whole site is this one page: the globe, the photos, About, then
// Contact. The About and Contact links in the masthead scroll down to them.

// Full-bleed photos, one after another, each with a small caption set to the
// right. On wider screens they pair up two to a row. `pos` sets the crop focus.
const photos = [
  { src: "/ritz-paris.jpg", label: "Paris", alt: "Ritz Paris lobby corridor" },
  { src: "/cabo-beach.jpg", label: "Los Cabos", alt: "Beach at Montage Los Cabos" },
  { src: "/bulgari-tokyo.jpg", label: "Tokyo", pos: "50% 45%", alt: "Tokyo skyline from a guest room at Bulgari Tokyo" },
  { src: "/hotel-dubrovnik.jpg", label: "Dubrovnik", alt: "Terrace table overlooking the sea at Hotel Dubrovnik" },
  { src: "/alpine-trail.jpg", label: "Mountains", pos: "50% 55%", alt: "Alpine trail past stone huts beneath snowy peaks" },
  { src: "/lake-village.jpg", label: "Lakes", alt: "Lakeside village seen from a boat" },
  { src: "/elephant.jpg", label: "Safari", pos: "50% 55%", alt: "Elephant walking across a green meadow" },
  { src: "/spa-pool.jpg", label: "Wellness", alt: "Softly lit indoor pool lined with cabanas" },
  { src: "/bay-terrace.jpg", label: "Coast", pos: "50% 60%", alt: "Terrace overlooking a misty bay at dawn" },
  { src: "/beach-club.jpg", label: "Beach Clubs", pos: "50% 72%", alt: "Beach club with white umbrellas beside a pool" },
];

export default function Home() {
  return (
    <main id="top">
      <section className="hero" aria-label="SHAY">
        <Masthead>
          <p className="masthead-summary rise" style={{ "--d": "0.35s" }}>
            A full-service travel concierge. Every trip is planned from
            scratch around how you like to travel, and someone looks out for
            you from the first idea to the moment you’re home.
          </p>
        </Masthead>
        <div className="hero-globe">
          <Globe />
        </div>
        <p className="hero-note rise" style={{ "--d": "0.7s" }}>
          New clients by referral only
        </p>
      </section>

      <section className="gallery" aria-label="Destinations">
        {photos.map((p) => (
          <Reveal as="figure" key={p.src} className="gallery-item">
            <div className="gallery-frame">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 900px) 50vw, 100vw"
                quality={80}
                style={{ objectPosition: p.pos || "50% 50%" }}
              />
            </div>
            <figcaption>{p.label}</figcaption>
          </Reveal>
        ))}
      </section>

      <section id="about" className="about" aria-labelledby="about-title">
        <Reveal as="h2" id="about-title" className="section-label">
          About
        </Reveal>
        <Reveal className="about-byline">
          <div className="about-portrait">
            <Image
              src="/troy-shay.jpg"
              alt="Portrait of Troy Shay"
              width={1280}
              height={1599}
              sizes="96px"
              quality={85}
            />
          </div>
          <div>
            <p className="about-name">Troy Shay</p>
            <p className="about-role">Founder, SHAY</p>
          </div>
        </Reveal>
        <Reveal as="blockquote" className="about-quote">
          <p>
            “Time is one of life’s most valuable gifts, and my goal is to give
            it back to you.”
          </p>
        </Reveal>
        <Reveal as="h3" className="about-heading">
          Tailored to You
        </Reveal>
        <Reveal as="p" className="about-text">
          SHAY is a full-service travel concierge. Clients travel differently,
          so every trip is planned from scratch, never from a template.
        </Reveal>
        <Reveal as="p" className="about-text">
          Before anything is booked, we learn how you like to travel: the pace,
          the rooms, the dinners worth remembering. Our proposals are detailed,
          with clear recommendations on where to stay and what to do, so the
          trip comes together without the legwork.
        </Reveal>
        <Reveal as="p" className="about-text">
          From the first idea to the moment you’re home, someone is looking out
          for you, and we’re available around the clock while you’re away. We
          also arrange private access and VIP touches, like a meet and greet at
          the airport or a museum after closing.
        </Reveal>
        <Reveal as="p" className="about-text">
          We work with luxury hotels, private villas, yacht charters and private
          jets worldwide, and because we know the people on property, you arrive
          as a guest they’ve been expecting.
        </Reveal>
        <Reveal as="p" className="about-close">
          Tell us where you want to go. We’ll design the rest.
        </Reveal>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <Reveal as="h2" id="contact-title" className="section-label">
          Contact
        </Reveal>
        <Reveal>
          <a className="contact-email" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <p className="contact-fine">Available 7 days a week, 24/7</p>
        </Reveal>
      </section>

      <Footer />
      <HashScroll />
    </main>
  );
}
