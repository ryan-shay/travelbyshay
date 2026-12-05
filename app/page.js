import Image from "next/image";
import Reveal from "./reveal";
import Footer from "./footer";
import Masthead from "./masthead";
import Globe from "./globe";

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
    <main>
      <section className="hero" aria-label="SHAY">
        <Masthead hero>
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

      <Footer />
    </main>
  );
}
