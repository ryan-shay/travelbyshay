export const EMAIL = "info@shaytravel.com";
export const SITE = "shaytravel.com";
export const BRAND = "SHAY";

export default function Footer() {
  return (
    <footer className="footer">
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <p>Virtuoso Member</p>
      <p>© {new Date().getFullYear()} {BRAND}</p>
    </footer>
  );
}
