
import React from "react";
import brazilMap from "@/assets/brazil-map.png";

export type GlobeMarker = {
  lat: number;
  lng: number;
  label: string;
  src: string;
};

interface Globe3DProps {
  className?: string;
  markers?: GlobeMarker[];
  config?: Record<string, unknown>;
  onMarkerClick?: (marker: GlobeMarker) => void;
  onMarkerHover?: (marker: GlobeMarker | null) => void;
}

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

function projectToBrazilMap(lat: number, lng: number) {
  const latMin = -34.0;
  const latMax = 5.0;
  const lngMin = -74.0;
  const lngMax = -34.0;

  const x = (lng - lngMin) / (lngMax - lngMin);
  const y = (latMax - lat) / (latMax - latMin);

  return { x: clamp01(x), y: clamp01(y) };
}

export const Globe3D: React.FC<Globe3DProps> = ({
  className,
  markers = [],
  onMarkerClick,
  onMarkerHover,
}) => {
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden" }}>
      <img
        src={brazilMap}
        alt="Mapa do Brasil"
        className="absolute inset-0 h-full w-full object-contain"
        loading="eager"
        decoding="async"
      />

      <div className="absolute inset-0">
        {markers.map((marker) => {
          const { x, y } = projectToBrazilMap(marker.lat, marker.lng);

          return (
            <button
              key={marker.label}
              type="button"
              aria-label={`Ponto de envio: ${marker.label}`}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${x * 100}%`,
                top: `${y * 100}%`,
              }}
              onMouseEnter={() => onMarkerHover?.(marker)}
              onMouseLeave={() => onMarkerHover?.(null)}
              onFocus={() => onMarkerHover?.(marker)}
              onBlur={() => onMarkerHover?.(null)}
              onClick={() => onMarkerClick?.(marker)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onMarkerClick?.(marker);
              }}
            >
              <span className="relative block">
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-primary/30 opacity-80 animate-ping" />
                <img
                  src={marker.src}
                  alt={marker.label}
                  className="relative h-7 w-7 rounded-full bg-white/10 p-0.5 shadow-[0_0_0_1px_rgba(255,255,255,0.15),0_10px_30px_rgba(255,138,0,0.20)]"
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Globe3D;
