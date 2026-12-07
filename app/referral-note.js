"use client";

import { useEffect, useRef, useState } from "react";

// A small "i" in the corner of the landing screen. Tapping it slides out the
// referral note; tapping again, tapping elsewhere or pressing Escape closes it.
export default function ReferralNote() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="hero-note rise" style={{ "--d": "0.7s" }} data-open={open || undefined}>
      <button
        type="button"
        className="hero-note-button"
        aria-expanded={open}
        aria-controls="referral-note"
        aria-label="About new clients"
        onClick={() => setOpen((o) => !o)}
      >
        i
      </button>
      <p id="referral-note" className="hero-note-text" aria-hidden={!open}>
        New clients by referral only
      </p>
    </div>
  );
}
