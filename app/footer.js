export const EMAIL = "info@shaytravel.com";
export const SITE = "shaytravel.com";
export const BRAND = "SHAY";

export default function Footer() {
  return (
    <footer className="footer">
      <p>Virtuoso Member</p>
      <p>© {new Date().getFullYear()} {BRAND}</p>
    </footer>
  );
}
