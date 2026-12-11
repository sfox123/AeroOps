/**
 * Photography register. Brief 5.5: real, licensed aviation photography only
 * (founder's own with permissions, or licensed stock with the licence recorded).
 * No airline liveries or readable registrations without permission, no 3D renders.
 *
 * To add a photo: put the file in /public/images (WebP/AVIF, ≥2400px for heroes,
 * <250 KB at desktop size) and set `src` below, e.g. "/images/seaplane-floating-dock.webp".
 */
export const images = {
  heroHome: { src: "", alt: "Seaplane moored at a floating dock in a lagoon at first light", licence: "" },
  seaplaneBand: { src: "", alt: "Amphibious aircraft taxiing towards a floating pontoon", licence: "" },
  about: { src: "", alt: "Flight operations manual open on a dispatch desk", licence: "" },
  operations: { src: "", alt: "Turboprop aircraft on the ramp during turnaround", licence: "" },
  training: { src: "", alt: "Instructor briefing a small group with technical diagrams", licence: "" },
  seaplane: { src: "", alt: "Seaplane on approach over a coastal lagoon", licence: "" },
  seaplaneMid: { src: "", alt: "Water aerodrome operating area with a floating dock", licence: "" },
} satisfies Record<string, { src: string; alt: string; licence: string }>;

export type ImageKey = keyof typeof images;
