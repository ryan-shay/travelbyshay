export const EMAIL = "info@shaytravel.com";
export const SITE = "shaytravel.com";

export default function Footer() {
  return (
    <footer className="footer">
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <p className="footer-credentials">
        <span>Virtuoso Member</span>
      </p>
      <p>© {new Date().getFullYear()} Shay Travel LLC</p>
    </footer>
  );
}
