"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { globeConfig } from "./globe-config";

// A slowly turning dot-matrix globe (cobe, WebGL). Settings live in
// globe-config.js; any of them can also be overridden through props.
// Rendering pauses while the globe is off screen or the tab is hidden.
export default function Globe({ className = "", ...overrides }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cfg = { ...globeConfig, ...overrides };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Longitude L faces the viewer when phi = -L (in radians) minus a quarter turn.
    let phi = -((cfg.startLongitude + 90) * Math.PI) / 180;
    let velocity = 0; // extra spin from dragging
    let dragX = null;
    let lastMoveX = 0;
    let raf = 0;
    let visible = true;
    let size = 0;
    let globe = null;

    function build() {
      size = canvas.offsetWidth;
      if (!size) return;
      globe?.destroy();
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: size * dpr,
        height: size * dpr,
        phi,
        theta: cfg.theta,
        dark: cfg.dark,
        diffuse: cfg.diffuse,
        mapSamples: cfg.mapSamples,
        mapBrightness: cfg.mapBrightness,
        mapBaseBrightness: cfg.mapBaseBrightness,
        baseColor: cfg.baseColor,
        markerColor: cfg.markerColor,
        glowColor: cfg.glowColor,
        opacity: cfg.opacity,
        markerElevation: cfg.markerElevation,
        markers: cfg.markers.map((m) => ({
          location: m.location,
          size: m.size ?? cfg.markerSize,
        })),
      });
    }

    function frame() {
      raf = 0;
      if (!globe || !visible || document.hidden) return;
      if (dragX === null) {
        phi += cfg.speed + velocity;
        velocity *= 0.95;
      }
      globe.update({ phi });
      if (!still || dragX !== null || Math.abs(velocity) > 0.0001) {
        raf = requestAnimationFrame(frame);
      }
    }

    function start() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    build();
    start();
    canvas.style.opacity = "1";

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      if (Math.abs(canvas.offsetWidth - size) < 1) return;
      build();
      start();
    });
    ro.observe(canvas);

    const onVisibility = () => !document.hidden && start();
    document.addEventListener("visibilitychange", onVisibility);

    // Dragging sideways spins the globe; vertical swipes still scroll the
    // page (touch-action: pan-y in CSS).
    const onDown = (e) => {
      if (!cfg.draggable) return;
      dragX = e.clientX;
      lastMoveX = e.clientX;
      velocity = 0;
      canvas.setPointerCapture?.(e.pointerId);
      canvas.dataset.dragging = "";
      start();
    };
    const onMove = (e) => {
      if (dragX === null) return;
      const dx = e.clientX - lastMoveX;
      lastMoveX = e.clientX;
      const step = (dx / size) * Math.PI;
      phi += step;
      velocity = step * 0.6;
    };
    const onUp = () => {
      dragX = null;
      delete canvas.dataset.dragging;
      start();
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      globe?.destroy();
    };
    // Settings are read once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`globe ${className}`.trim()}
      role="img"
      aria-label={`A turning globe marking destinations including ${globeConfig.markers
        .slice(0, 4)
        .map((m) => m.name)
        .join(", ")}`}
    />
  );
}
