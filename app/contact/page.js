import Masthead from "../masthead";
import { EMAIL } from "../footer";

export const metadata = {
  title: "Contact · SHAY",
  description: `Reach SHAY at ${EMAIL}. Available 7 days a week, 24/7.`,
};

export default function Contact() {
  return (
    <main className="page page-contact">
      <Masthead current="contact" />

      <section className="contact">
        <h1 className="visually-hidden">Contact</h1>
        <a className="contact-email rise" style={{ "--d": "0.5s" }} href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <p className="contact-fine rise" style={{ "--d": "0.65s" }}>
          Available 7 days a week, 24/7
        </p>
      </section>
    </main>
  );
}
