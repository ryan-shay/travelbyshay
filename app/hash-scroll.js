"use client";

import { useEffect } from "react";

// When the page opens with #about or #contact (including old /about and
// /contact links, which redirect there), make sure it lands on that section.
// The browser's own jump can fire before the photos above have laid out.
export default function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    const t = setTimeout(() => el.scrollIntoView({ behavior: "instant", block: "start" }), 50);
    return () => clearTimeout(t);
  }, []);
  return null;
}
