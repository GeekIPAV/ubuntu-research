import { memo, useMemo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Countries where Ubuntu is present (ISO 3166-1 numeric codes)
const UBUNTU_COUNTRIES = new Set([
  "620", // Portugal
  "076", // Brazil
  "024", // Angola
  "508", // Mozambique
  "132", // Cabo Verde
  "626", // Timor-Leste
  "678", // São Tomé e Príncipe
  "624", // Guinea-Bissau
  "724", // Spain
  "380", // Italy
  "250", // France
  "276", // Germany
  "826", // United Kingdom
  "056", // Belgium
  "528", // Netherlands
  "756", // Switzerland
  "040", // Austria
  "348", // Hungary
  "616", // Poland
  "203", // Czech Republic
  "642", // Romania
  "300", // Greece
  "792", // Turkey
  "840", // USA
  "124", // Canada
  "484", // Mexico
  "170", // Colombia
  "032", // Argentina
  "152", // Chile
  "604", // Peru
  "218", // Ecuador
  "710", // South Africa
  "404", // Kenya
  "834", // Tanzania
  "800", // Uganda
  "288", // Ghana
  "566", // Nigeria
  "686", // Senegal
  "356", // India
  "156", // China
  "392", // Japan
  "410", // South Korea
  "036", // Australia
  "554", // New Zealand
]);

// Key hub cities for markers
const hubMarkers = [
  { name: "Lisboa", coords: [-9.14, 38.74] as [number, number] },
  { name: "São Paulo", coords: [-46.63, -23.55] as [number, number] },
  { name: "Luanda", coords: [13.23, -8.84] as [number, number] },
  { name: "Maputo", coords: [32.57, -25.97] as [number, number] },
  { name: "Nairobi", coords: [36.82, -1.29] as [number, number] },
  { name: "Bruxelas", coords: [4.35, 50.85] as [number, number] },
];

function WorldMapComponent() {
  const markerElements = useMemo(
    () =>
      hubMarkers.map((m) => (
        <Marker key={m.name} coordinates={m.coords}>
          <circle r={4} className="fill-primary stroke-background" strokeWidth={1.5} />
          <text
            textAnchor="middle"
            y={-10}
            className="fill-foreground text-[8px] font-medium"
          >
            {m.name}
          </text>
        </Marker>
      )),
    []
  );

  return (
    <div className="w-full">
      <ComposableMap
        projectionConfig={{ scale: 147, center: [10, 10] }}
        className="w-full h-auto"
        style={{ maxHeight: 420 }}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const isPresent = UBUNTU_COUNTRIES.has(geo.id);
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  className={
                    isPresent
                      ? "fill-primary/60 stroke-background/80 hover:fill-primary transition-colors"
                      : "fill-muted/40 stroke-background/60"
                  }
                  style={{
                    default: { outline: "none", strokeWidth: 0.5 },
                    hover: { outline: "none", strokeWidth: 0.5 },
                    pressed: { outline: "none" },
                  }}
                />
              );
            })
          }
        </Geographies>
        {markerElements}
      </ComposableMap>
    </div>
  );
}

export const WorldMap = memo(WorldMapComponent);
