import { memo, useMemo, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Category colors matching the reference design
const CAT_COLORS = {
  lusophone: "#E8792B",   // orange — lusophone core
  europe: "#F5B731",      // gold — European partners  
  africa: "#3B8ECF",      // blue — African presence
  americas: "#E8792B",    // orange — Americas
  asia_pacific: "#4CAF50",// green — Asia-Pacific
  uk: "#E53935",          // red — UK
} as const;

type Category = keyof typeof CAT_COLORS;

// ISO 3166-1 numeric → { name, category }
const UBUNTU_COUNTRIES: Record<string, { name: string; cat: Category }> = {
  // Lusophone core
  "620": { name: "Portugal", cat: "lusophone" },
  "076": { name: "Brasil", cat: "americas" },
  "024": { name: "Angola", cat: "africa" },
  "508": { name: "Moçambique", cat: "africa" },
  "132": { name: "Cabo Verde", cat: "africa" },
  "626": { name: "Timor-Leste", cat: "asia_pacific" },
  "678": { name: "São Tomé e Príncipe", cat: "africa" },
  "624": { name: "Guiné-Bissau", cat: "africa" },
  // Europe
  "724": { name: "Espanha", cat: "europe" },
  "380": { name: "Itália", cat: "europe" },
  "250": { name: "França", cat: "europe" },
  "276": { name: "Alemanha", cat: "europe" },
  "826": { name: "Reino Unido", cat: "uk" },
  "056": { name: "Bélgica", cat: "europe" },
  "528": { name: "Países Baixos", cat: "europe" },
  "756": { name: "Suíça", cat: "europe" },
  "040": { name: "Áustria", cat: "europe" },
  "348": { name: "Hungria", cat: "europe" },
  "616": { name: "Polónia", cat: "europe" },
  "203": { name: "Chéquia", cat: "europe" },
  "642": { name: "Roménia", cat: "europe" },
  "300": { name: "Grécia", cat: "europe" },
  "792": { name: "Turquia", cat: "europe" },
  // Americas
  "840": { name: "EUA", cat: "americas" },
  "124": { name: "Canadá", cat: "americas" },
  "484": { name: "México", cat: "americas" },
  "170": { name: "Colômbia", cat: "americas" },
  "032": { name: "Argentina", cat: "americas" },
  "152": { name: "Chile", cat: "americas" },
  "604": { name: "Peru", cat: "americas" },
  "218": { name: "Equador", cat: "americas" },
  // Africa
  "710": { name: "África do Sul", cat: "africa" },
  "404": { name: "Quénia", cat: "africa" },
  "834": { name: "Tanzânia", cat: "africa" },
  "800": { name: "Uganda", cat: "africa" },
  "288": { name: "Gana", cat: "africa" },
  "566": { name: "Nigéria", cat: "africa" },
  "686": { name: "Senegal", cat: "africa" },
  // Asia-Pacific
  "356": { name: "Índia", cat: "asia_pacific" },
  "156": { name: "China", cat: "asia_pacific" },
  "392": { name: "Japão", cat: "asia_pacific" },
  "410": { name: "Coreia do Sul", cat: "asia_pacific" },
  "036": { name: "Austrália", cat: "asia_pacific" },
  "554": { name: "Nova Zelândia", cat: "asia_pacific" },
};

const hubMarkers = [
  { name: "Lisboa", coords: [-9.14, 38.74] as [number, number] },
  { name: "São Paulo", coords: [-46.63, -23.55] as [number, number] },
  { name: "Luanda", coords: [13.23, -8.84] as [number, number] },
  { name: "Maputo", coords: [32.57, -25.97] as [number, number] },
  { name: "Nairobi", coords: [36.82, -1.29] as [number, number] },
  { name: "Bruxelas", coords: [4.35, 50.85] as [number, number] },
];

const LEGEND_ITEMS = [
  { label: "Lusófonos / Américas", color: CAT_COLORS.lusophone },
  { label: "Europa", color: CAT_COLORS.europe },
  { label: "África", color: CAT_COLORS.africa },
  { label: "Ásia-Pacífico", color: CAT_COLORS.asia_pacific },
  { label: "Reino Unido", color: CAT_COLORS.uk },
];

function WorldMapComponent() {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const markerElements = useMemo(
    () =>
      hubMarkers.map((m) => (
        <Marker key={m.name} coordinates={m.coords}>
          {/* Pulse ring */}
          <circle r={8} fill="none" stroke="#E8792B" strokeWidth={1.5} opacity={0.4}>
            <animate attributeName="r" from="5" to="12" dur="2.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" from="0.5" to="0" dur="2.5s" repeatCount="indefinite" />
          </circle>
          {/* Dot */}
          <circle r={4} fill="#E8792B" stroke="#fff" strokeWidth={1.5} />
          {/* Label */}
          <text
            textAnchor="middle"
            y={-10}
            fill="#1a1a1a"
            fontSize={8}
            fontWeight={700}
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.03em", textTransform: "uppercase" }}
          >
            {m.name}
          </text>
        </Marker>
      )),
    []
  );

  return (
    <div className="w-full relative">
      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-4 text-[11px]">
        {LEGEND_ITEMS.map((item) => (
          <span key={item.label} className="flex items-center gap-1.5 text-muted-foreground">
            <span
              className="inline-block w-3 h-3 rounded-sm border border-black/10"
              style={{ backgroundColor: item.color }}
            />
            {item.label}
          </span>
        ))}
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <span className="inline-block w-2.5 h-2.5 rounded-full border-2 border-white" style={{ backgroundColor: "#E8792B" }} />
          Hubs principais
        </span>
      </div>

      {/* Hovered tooltip */}
      {hoveredCountry && (
        <div className="absolute top-12 right-3 z-10 px-3 py-1.5 rounded-lg bg-foreground text-background shadow-lg text-xs font-semibold">
          {hoveredCountry}
        </div>
      )}

      {/* Map container with ocean background */}
      <div className="rounded-xl overflow-hidden" style={{ backgroundColor: "#d4eef7" }}>
        <ComposableMap
          projectionConfig={{ scale: 150, center: [10, 8] }}
          className="w-full h-auto"
          style={{ maxHeight: 460 }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const country = UBUNTU_COUNTRIES[geo.id];
                const isPresent = !!country;
                const fillColor = country ? CAT_COLORS[country.cat] : "#e8e8e8";

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={() => {
                      if (country) setHoveredCountry(country.name);
                    }}
                    onMouseLeave={() => setHoveredCountry(null)}
                    fill={fillColor}
                    stroke="#fff"
                    style={{
                      default: {
                        outline: "none",
                        strokeWidth: 0.6,
                        transition: "fill 0.2s ease, stroke-width 0.2s ease",
                      },
                      hover: {
                        outline: "none",
                        strokeWidth: isPresent ? 1.5 : 0.6,
                        fill: isPresent ? `${fillColor}cc` : "#e0e0e0",
                        cursor: isPresent ? "pointer" : "default",
                        filter: isPresent ? "brightness(0.9)" : "none",
                      },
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

      {/* Country count */}
      <div className="mt-4 text-center">
        <span className="text-3xl font-display font-bold text-foreground">
          {Object.keys(UBUNTU_COUNTRIES).length}
        </span>
        <span className="text-sm text-muted-foreground ml-2">países em 5 continentes</span>
      </div>
    </div>
  );
}

export const WorldMap = memo(WorldMapComponent);
