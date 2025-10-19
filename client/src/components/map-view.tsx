import { useState, useRef, useEffect } from "react";
import { MapPin, Navigation, ZoomIn, ZoomOut } from "lucide-react";
import { Location } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface MapViewProps {
  locations: Location[];
  center: { lat: number; lng: number };
  onLocationClick?: (location: Location) => void;
}

// Web Mercator projection utilities
const latToY = (lat: number, zoom: number) => {
  const latRad = (lat * Math.PI) / 180;
  const n = Math.pow(2, zoom);
  return ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n * 256;
};

const lngToX = (lng: number, zoom: number) => {
  const n = Math.pow(2, zoom);
  return ((lng + 180) / 360) * n * 256;
};

export function MapView({ locations, center, onLocationClick }: MapViewProps) {
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);
  const [zoom, setZoom] = useState(14);
  const [dimensions, setDimensions] = useState({ width: 1000, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Measure container dimensions
  useEffect(() => {
    if (!containerRef.current) return;

    const updateDimensions = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(updateDimensions);
    resizeObserver.observe(containerRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  const getMarkerColor = (category: string) => {
    switch (category) {
      case "restaurant":
        return "#14b8a6";
      case "grocery":
        return "#a855f7";
      case "hotel":
        return "#f97316";
      default:
        return "#14b8a6";
    }
  };

  // Calculate tile coordinates for OpenStreetMap
  const getTileCoords = (lat: number, lng: number, zoom: number) => {
    const latRad = (lat * Math.PI) / 180;
    const n = Math.pow(2, zoom);
    const xtile = Math.floor(((lng + 180) / 360) * n);
    const ytile = Math.floor(
      ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
    );
    return { x: xtile, y: ytile };
  };

  const centerTile = getTileCoords(center.lat, center.lng, zoom);
  
  // Calculate fractional pixel offset within the center tile
  const centerPixelX = lngToX(center.lng, zoom);
  const centerPixelY = latToY(center.lat, zoom);
  const centerTilePixelX = centerTile.x * 256;
  const centerTilePixelY = centerTile.y * 256;
  const fractionalOffsetX = centerPixelX - centerTilePixelX;
  const fractionalOffsetY = centerPixelY - centerTilePixelY;

  // Calculate pixel position relative to center using actual container dimensions
  const getPixelPosition = (location: Location) => {
    const markerX = lngToX(location.lng, zoom);
    const markerY = latToY(location.lat, zoom);

    const pixelX = (markerX - centerPixelX) + dimensions.width / 2;
    const pixelY = (markerY - centerPixelY) + dimensions.height / 2;

    return { x: pixelX, y: pixelY };
  };

  return (
    <div ref={containerRef} className="relative w-full h-[400px] lg:h-[600px] rounded-xl overflow-hidden border" data-testid="map-view">
      {/* OpenStreetMap tiles */}
      <div className="absolute inset-0 bg-muted">
        <div className="relative w-full h-full overflow-hidden">
          {/* Render OSM tiles in a 3x3 grid centered on the location with fractional offset */}
          {[-1, 0, 1].map((dy) =>
            [-1, 0, 1].map((dx) => {
              const tileX = centerTile.x + dx;
              const tileY = centerTile.y + dy;
              // Position tiles so that centerPixelX/Y appears at viewport center (50%)
              const left = `calc(50% + ${dx * 256 - fractionalOffsetX}px)`;
              const top = `calc(50% + ${dy * 256 - fractionalOffsetY}px)`;
              return (
                <img
                  key={`${tileX}-${tileY}`}
                  src={`https://tile.openstreetmap.org/${zoom}/${tileX}/${tileY}.png`}
                  alt="Map tile"
                  className="absolute"
                  style={{
                    left,
                    top,
                    width: '256px',
                    height: '256px',
                  }}
                  loading="lazy"
                />
              );
            })
          )}
        </div>
      </div>

      {/* Location markers overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {locations.map((location) => {
          const pos = getPixelPosition(location);
          const isHovered = hoveredLocation === location.id;
          const isVisible = pos.x >= -50 && pos.x <= dimensions.width + 50 && pos.y >= -50 && pos.y <= dimensions.height + 50;

          if (!isVisible) return null;

          return (
            <g
              key={location.id}
              className="pointer-events-auto cursor-pointer"
              onClick={() => onLocationClick?.(location)}
              onMouseEnter={() => setHoveredLocation(location.id)}
              onMouseLeave={() => setHoveredLocation(null)}
            >
              {/* Pin shadow */}
              <ellipse
                cx={pos.x}
                cy={pos.y + 25}
                rx="8"
                ry="3"
                fill="black"
                opacity="0.2"
              />

              {/* Pin body */}
              <path
                d={`M ${pos.x},${pos.y - 20} C ${pos.x - 8},${pos.y - 20} ${pos.x - 15},${pos.y - 13} ${pos.x - 15},${pos.y - 5} C ${pos.x - 15},${pos.y + 3} ${pos.x},${pos.y + 20} ${pos.x},${pos.y + 20} C ${pos.x},${pos.y + 20} ${pos.x + 15},${pos.y + 3} ${pos.x + 15},${pos.y - 5} C ${pos.x + 15},${pos.y - 13} ${pos.x + 8},${pos.y - 20} ${pos.x},${pos.y - 20} Z`}
                fill={getMarkerColor(location.category)}
                stroke="white"
                strokeWidth="2"
                className="drop-shadow-lg transition-transform hover:scale-125"
                style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
              />

              {/* Inner circle */}
              <circle
                cx={pos.x}
                cy={pos.y - 5}
                r="5"
                fill="white"
                opacity="0.9"
              />

              {/* Tooltip on hover */}
              {isHovered && (
                <g>
                  <rect
                    x={pos.x - 80}
                    y={pos.y - 60}
                    width="160"
                    height="40"
                    rx="6"
                    fill="hsl(var(--card))"
                    stroke="hsl(var(--border))"
                    strokeWidth="1"
                    className="drop-shadow-xl"
                  />
                  <text
                    x={pos.x}
                    y={pos.y - 45}
                    textAnchor="middle"
                    className="text-xs font-semibold"
                    style={{ fill: 'hsl(var(--card-foreground))' }}
                  >
                    {location.name.substring(0, 22)}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y - 30}
                    textAnchor="middle"
                    className="text-xs"
                    style={{ fill: 'hsl(var(--muted-foreground))' }}
                  >
                    {location.distance.toFixed(1)}km • {location.rating}★
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* OSM Attribution */}
      <div className="absolute bottom-2 right-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-xs text-muted-foreground">
        © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="hover:underline">OpenStreetMap</a>
      </div>

      {/* Zoom controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button
          variant="secondary"
          size="icon"
          className="h-10 w-10 shadow-lg"
          onClick={() => setZoom(Math.min(18, zoom + 1))}
          data-testid="button-zoom-in"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          className="h-10 w-10 shadow-lg"
          onClick={() => setZoom(Math.max(10, zoom - 1))}
          data-testid="button-zoom-out"
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-md rounded-lg p-3 shadow-lg border text-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#14b8a6' }}></div>
            <span className="text-xs">Nhà hàng</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#a855f7' }}></div>
            <span className="text-xs">Tạp hóa</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#f97316' }}></div>
            <span className="text-xs">Khách sạn</span>
          </div>
        </div>
      </div>

      {/* Locations list overlay */}
      {locations.length > 0 && (
        <div className="absolute top-4 left-4 bg-card/95 backdrop-blur-md rounded-xl p-4 shadow-lg max-w-xs border z-10" data-testid="map-locations-panel">
          <div className="flex items-center gap-2 mb-3">
            <Navigation className="h-5 w-5 text-primary" />
            <h3 className="font-semibold font-heading">Gần bạn</h3>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto">
            {locations.slice(0, 8).map((location) => (
              <button
                key={location.id}
                onClick={() => onLocationClick?.(location)}
                onMouseEnter={() => setHoveredLocation(location.id)}
                onMouseLeave={() => setHoveredLocation(null)}
                className={`w-full text-left p-2 rounded-lg hover-elevate active-elevate-2 transition-all ${
                  hoveredLocation === location.id ? 'bg-primary/10 border-primary/30' : ''
                } border border-transparent`}
                data-testid={`map-location-${location.id}`}
              >
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5" style={{ color: getMarkerColor(location.category) }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{location.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {location.distance.toFixed(1)} km • {location.rating}★
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
