// One-off script: extracts Mediterranean-region country geometry from world-atlas's
// 50m topojson, merges modern country borders into our 8 historical regions (so e.g.
// Greece + Albania + Serbia render as one Iliria landmass, no internal borders), plus
// a low-res global landmass outline (as neutral backdrop context, so e.g. the Sahara's
// straight political borders don't read as a broken/deformed coastline), and writes the
// result to src/data/mediterranean.geo.json for the map component to import.
import { merge, feature } from "topojson-client";
import { readFileSync, writeFileSync } from "node:fs";

const topo = JSON.parse(readFileSync("./node_modules/world-atlas/countries-50m.json", "utf-8"));
const landTopo = JSON.parse(readFileSync("./node_modules/world-atlas/land-110m.json", "utf-8"));

const REGION_BY_COUNTRY = {
  "United Kingdom": "britannia",
  France: "galia",
  Belgium: "galia",
  Luxembourg: "galia",
  Switzerland: "galia",
  Spain: "hispania",
  Portugal: "hispania",
  Italy: "italia",
  Malta: "italia",
  Tunisia: "africa",
  Algeria: "africa",
  Libya: "africa",
  Morocco: "africa",
  Greece: "iliria",
  Albania: "iliria",
  Macedonia: "iliria",
  Bulgaria: "iliria",
  Serbia: "iliria",
  Croatia: "iliria",
  "Bosnia and Herz.": "iliria",
  Montenegro: "iliria",
  Kosovo: "iliria",
  Slovenia: "iliria",
  Turkey: "asiaMenor",
  Cyprus: "asiaMenor",
  "N. Cyprus": "asiaMenor",
  Syria: "oriente",
  Lebanon: "oriente",
  Israel: "oriente",
  Palestine: "oriente",
  Jordan: "oriente",
  Egypt: "oriente",
};

function round(coords, digits = 2) {
  if (typeof coords[0] === "number") {
    return coords.map((n) => Math.round(n * 10 ** digits) / 10 ** digits);
  }
  return coords.map((c) => round(c, digits));
}

const geometriesByRegion = {};
for (const geom of topo.objects.countries.geometries) {
  const region = REGION_BY_COUNTRY[geom.properties.name];
  if (!region) continue;
  (geometriesByRegion[region] ??= []).push(geom);
}

const features = Object.entries(geometriesByRegion).map(([region, geoms]) => {
  const merged = merge(topo, geoms);
  return {
    type: "Feature",
    properties: { region },
    geometry: { ...merged, coordinates: round(merged.coordinates) },
  };
});

const landGeometry = feature(landTopo, landTopo.objects.land).features[0].geometry;
landGeometry.coordinates = round(landGeometry.coordinates);

const out = { type: "FeatureCollection", features, land: landGeometry };
writeFileSync("./src/data/mediterranean.geo.json", JSON.stringify(out));
console.log(`Wrote ${features.length} merged regions:`, features.map((f) => f.properties.region));
