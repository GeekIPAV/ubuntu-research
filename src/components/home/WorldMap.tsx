import { memo, useMemo, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Countries where Ubuntu is present — ISO 3166-1 numeric
const UBUNTU_COUNTRIES: Record<string, string> = {
  "620": "Portugal", "076": "Brasil", "024": "Angola",
  "508": "Moçambique", "132": "Cabo Verde", "626": "Timor-Leste",
  "678": "São Tomé e Príncipe", "624": "Guiné-Bissau",
  "724": "Espanha", "380": "Itália", "250": "França",
  "276": "Alemanha", "826": "Reino Unido", "056": "Bélgica",
  "528": "Países Baixos", "756": "Suíça", "040": "Áustria",
  "348": "Hungria", "616": "Polónia", "203": "Chéquia",
  "642": "Roménia", "300": "Grécia", "792": "Turquia",
  "840": "EUA", "124": "Canadá", "484": "México",
  "170": "Colômbia", "032": "Argentina", "152": "Chile",
  "604": "Peru", "218": "Equador", "710": "África do Sul",
  "404": "Quénia", "834": "Tanzânia", "800": "Uganda",
  "288": "Gana", "566": "Nigéria", "686": "Senegal",
  "356": "Índia", "156": "China", "392": "Japão",
  "410": "Coreia do Sul", "036": "Austrália", "554": "Nova Zelândia",
};

const hubMarkers = [
  { name: "Lisboa", coords: [-9.14, 38.74] as [number, number] },
  { name: "São Paulo", coords: [-46.63, -23.55] as [number, number] },
  { name: "Luanda", coords: [13.23, -8.84] as [number, number] },
  { name: "Maputo", coords: [32.57, -25.97] as [number, number] },
  { name: "Nairobi", coords: [36.82, -1.29] as [number, number] },
  { name: "Bruxelas", coords: [4.35, 50.85] as [number, number] },
];

function WorldMapComponent() {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const markerElements = useMemo(
    () =>
      hubMarkers.map((m) => (
        <Marker key={m.name} coordinates={m.coords}>
          <circle r={5} fill="hsl(var(--primary))" stroke="hsl(var(--background))" strokeWidth={2} opacity={0.9} />
          <circle r={10} fill="hsl(var(--primary))" opacity={0.15}>
            <animate attributeName="r" from="6" to="14" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" from="0.25" to="0" dur="2s" repeatCount="indefinite" />
          </circle>
          <text
            textAnchor="middle"
            y={-14}
            fill="hsl(var(--foreground))"
            fontSize={9}
            fontWeight={600}
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em" }}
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
      <div className="flex items-center gap-4 mb-3 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-primary/60" />
          Países com presença Ubuntu
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-primary/20" />
          Hubs principais
        </span>
      </div>

      {/* Hovered country name */}
      {hoveredCountry && (
        <div className="absolute top-2 right-3 z-10 px-3 py-1.5 rounded-lg bg-card border border-border shadow-sm text-xs font-medium text-foreground">
          {hoveredCountry}
        </div>
      )}

      <ComposableMap
        projectionConfig={{ scale: 150, center: [10, 8] }}
        className="w-full h-auto"
        style={{ maxHeight: 440 }}
      >
        {/* Gradient defs */}
        <defs>
          <linearGradient id="ubuntuGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
          </linearGradient>
          <linearGradient id="inactiveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--muted))" stopOpacity={0.25} />
            <stop offset="100%" stopColor="hsl(var(--muted))" stopOpacity={0.4} />
          </linearGradient>
        </defs>

        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const countryName = UBUNTU_COUNTRIES[geo.id];
              const isPresent = !!countryName;
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onMouseEnter={() => {
                    if (countryName) setHoveredCountry(countryName);
                  }}
                  onMouseLeave={() => setHoveredCountry(null)}
                  fill={isPresent ? "url(#ubuntuGrad)" : "url(#inactiveGrad)"}
                  stroke="hsl(var(--background))"
                  style={{
                    default: {
                      outline: "none",
                      strokeWidth: 0.5,
                      transition: "fill 0.2s ease",
                    },
                    hover: {
                      outline: "none",
                      strokeWidth: isPresent ? 1.2 : 0.5,
                      fill: isPresent ? "hsl(var(--primary))" : undefined,
                      cursor: isPresent ? "pointer" : "default",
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

      {/* Country count */}
      <div className="mt-3 text-center">
        <span className="text-2xl font-display font-semibold text-foreground">
          {Object.keys(UBUNTU_COUNTRIES).length}
        </span>
        <span className="text-sm text-muted-foreground ml-1.5">países</span>
      </div>
    </div>
  );
}

export const WorldMap = memo(WorldMapComponent);
