import Image from "next/image";
import Reveal from "../reveal";
import Footer from "../footer";
import Masthead from "../masthead";

export const metadata = {
  title: "About · SHAY",
  description: "SHAY is a full-service luxury travel concierge. Every trip is planned from scratch.",
};

export default function About() {
  return (
    <main className="page">
      <Masthead current="about" />

      <article className="about">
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
            <h1 className="about-name">Troy Shay</h1>
            <p className="about-role">Founder, SHAY</p>
          </div>
        </Reveal>
        <Reveal as="blockquote" className="about-quote">
          <p>
            “Time is one of life’s most valuable gifts, and my goal is to give
            it back to you.”
          </p>
        </Reveal>
        <Reveal as="h2" className="about-heading">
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
      </article>

      <Footer />
    </main>
  );
}
