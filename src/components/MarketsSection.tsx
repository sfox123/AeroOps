import "server-only";
import data from "@/content/map-dots.json";
import { MAP } from "@/content/map";
import MarketsMap from "./MarketsMap";

const landPath = (data.dots as number[][])
  .map(([lon, lat]) => `M${MAP.px(lon).toFixed(1)} ${MAP.py(lat).toFixed(1)}h0`)
  .join("");

export default function MarketsSection() {
  return <MarketsMap landPath={landPath} />;
}
