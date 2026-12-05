// Everything about the landing-page globe lives here, so the look can be
// tuned without touching the rendering code in globe.js.
//
// Colors are [r, g, b] with each channel from 0 to 1.
// Locations are [latitude, longitude].

export const globeConfig = {
  // Look
  dark: 0, // 0 = light globe, 1 = dark globe
  baseColor: [1, 1, 1], // the sphere
  markerColor: [0.07, 0.07, 0.07], // destination dots
  glowColor: [0.94, 0.94, 0.94], // halo around the edge
  mapBrightness: 2.4, // how dark the land dots read (higher = stronger)
  mapBaseBrightness: 0, // tint for the ocean (0 = blank)
  mapSamples: 20000, // number of land dots (more = finer, slower)
  diffuse: 1.6, // shading across the sphere
  opacity: 0.9,

  // Motion
  theta: 0.28, // tilt toward the viewer, in radians
  startLongitude: 10, // longitude facing the viewer on load (Europe)
  speed: 0.0028, // auto-rotation per frame, in radians (~60fps)
  draggable: true, // drag sideways to spin, with a little inertia

  // Destinations
  markerSize: 0.035,
  markerElevation: 0, // lift dots off the surface (0 keeps them on the land)
  markers: [
    { name: "Paris", location: [48.8566, 2.3522] },
    { name: "Dubrovnik", location: [42.6507, 18.0944] },
    { name: "Lake Como", location: [45.9937, 9.2572] },
    { name: "Tokyo", location: [35.6762, 139.6503] },
    { name: "Los Cabos", location: [22.8905, -109.9167] },
    { name: "Laguna Beach", location: [33.5427, -117.7854] },
    { name: "Aspen", location: [39.1911, -106.8175] },
    { name: "New York", location: [40.7128, -74.006] },
    { name: "Maasai Mara", location: [-1.4061, 35.0081] },
    { name: "Maldives", location: [3.2028, 73.2207] },
  ],
};
