/** Projection shared by the server-built land layer and the client overlay. */
export const MAP_BOUNDS = { lonMin: 40, lonMax: 112, latMin: -8, latMax: 36 };
const W = 1000;
const H = Math.round((W * (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) / (MAP_BOUNDS.lonMax - MAP_BOUNDS.lonMin));
export const MAP = {
  W,
  H,
  px: (lon: number) => ((lon - MAP_BOUNDS.lonMin) / (MAP_BOUNDS.lonMax - MAP_BOUNDS.lonMin)) * W,
  py: (lat: number) => ((MAP_BOUNDS.latMax - lat) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) * H,
};
