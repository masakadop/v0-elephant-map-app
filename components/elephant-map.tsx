"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Zoo } from "@/lib/zoo-data";
import { Button } from "@/components/ui/button";
import { ExternalLink, MapPin } from "lucide-react";

// Custom elephant icon
const elephantIcon = new L.DivIcon({
  className: "custom-elephant-icon",
  html: `<div class="elephant-marker">
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.5 9.5c-.5-2.5-2-4.5-4.5-5.5V3c0-.5-.5-1-1-1h-4c-.5 0-1 .5-1 1v1C6.5 5 5 7 4.5 9.5c-.5 2-.5 4 0 6 .5 2.5 2 4.5 4.5 5.5v1c0 .5.5 1 1 1h4c.5 0 1-.5 1-1v-1c2.5-1 4-3 4.5-5.5.5-2 .5-4 0-6zM8 11c-.5 0-1-.5-1-1s.5-1 1-1 1 .5 1 1-.5 1-1 1zm3 7H9v-2h2v2zm2-7c-.5 0-1-.5-1-1s.5-1 1-1 1 .5 1 1-.5 1-1 1zm3 0c-.5 0-1-.5-1-1s.5-1 1-1 1 .5 1 1-.5 1-1 1z"/>
    </svg>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

interface ElephantMapProps {
  zoos: Zoo[];
  selectedZoo: Zoo | null;
  onSelectZoo: (zoo: Zoo | null) => void;
}

function MapController({ selectedZoo }: { selectedZoo: Zoo | null }) {
  const map = useMap();

  useEffect(() => {
    if (selectedZoo) {
      map.flyTo([selectedZoo.lat, selectedZoo.lng], 12, {
        duration: 1,
      });
    }
  }, [selectedZoo, map]);

  return null;
}

export default function ElephantMap({
  zoos,
  selectedZoo,
  onSelectZoo,
}: ElephantMapProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-secondary/50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-pulse rounded-full bg-primary/20" />
          <p className="text-muted-foreground">マップを読み込み中...</p>
        </div>
      </div>
    );
  }

  return (
    <MapContainer
      center={[36.5, 138]}
      zoom={5}
      className="h-full w-full"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapController selectedZoo={selectedZoo} />
      {zoos.map((zoo) => (
        <Marker
          key={zoo.id}
          position={[zoo.lat, zoo.lng]}
          icon={elephantIcon}
          eventHandlers={{
            click: () => onSelectZoo(zoo),
          }}
        >
          <Popup>
            <div className="min-w-[200px] p-1">
              <h3 className="mb-1 font-bold text-foreground">{zoo.name}</h3>
              <p className="mb-2 text-xs text-muted-foreground">
                {zoo.prefecture}
              </p>
              <div className="mb-2 flex flex-wrap gap-1">
                {zoo.elephantSpecies.map((species) => (
                  <span
                    key={species}
                    className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary"
                  >
                    {species}
                  </span>
                ))}
              </div>
              <p className="mb-2 text-sm">
                <span className="font-semibold">{zoo.elephantCount}</span> 頭飼育中
              </p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span className="line-clamp-2">{zoo.address}</span>
              </div>
              {zoo.website && (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-2 w-full"
                  asChild
                >
                  <a
                    href={zoo.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    公式サイト
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </Button>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
