"use client";

import { Zoo } from "@/lib/zoo-data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, MapPin, Search, X } from "lucide-react";
import { useState, useMemo } from "react";

interface ZooSidebarProps {
  zoos: Zoo[];
  selectedZoo: Zoo | null;
  onSelectZoo: (zoo: Zoo | null) => void;
}

export default function ZooSidebar({
  zoos,
  selectedZoo,
  onSelectZoo,
}: ZooSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPrefecture, setSelectedPrefecture] = useState<string | null>(
    null
  );

  const prefectures = useMemo(() => {
    const prefs = [...new Set(zoos.map((zoo) => zoo.prefecture))];
    return prefs.sort();
  }, [zoos]);

  const filteredZoos = useMemo(() => {
    return zoos.filter((zoo) => {
      const matchesSearch =
        zoo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        zoo.prefecture.toLowerCase().includes(searchQuery.toLowerCase()) ||
        zoo.elephantSpecies.some((s) =>
          s.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesPrefecture =
        !selectedPrefecture || zoo.prefecture === selectedPrefecture;
      return matchesSearch && matchesPrefecture;
    });
  }, [zoos, searchQuery, selectedPrefecture]);

  return (
    <div className="flex h-full flex-col bg-card">
      <div className="border-b p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="動物園名・都道府県で検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Badge
            variant={selectedPrefecture === null ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setSelectedPrefecture(null)}
          >
            すべて
          </Badge>
          {prefectures.map((pref) => (
            <Badge
              key={pref}
              variant={selectedPrefecture === pref ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() =>
                setSelectedPrefecture(selectedPrefecture === pref ? null : pref)
              }
            >
              {pref}
            </Badge>
          ))}
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-2 p-4">
          {filteredZoos.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">
              該当する動物園が見つかりません
            </p>
          ) : (
            filteredZoos.map((zoo) => (
              <Card
                key={zoo.id}
                className={`cursor-pointer p-3 transition-all hover:bg-accent/50 ${
                  selectedZoo?.id === zoo.id
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : ""
                }`}
                onClick={() =>
                  onSelectZoo(selectedZoo?.id === zoo.id ? null : zoo)
                }
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold leading-tight">{zoo.name}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {zoo.prefecture}
                    </p>
                  </div>
                  <Badge variant="secondary" className="ml-2 shrink-0">
                    {zoo.elephantCount}頭
                  </Badge>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {zoo.elephantSpecies.map((species) => (
                    <span
                      key={species}
                      className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary"
                    >
                      {species}
                    </span>
                  ))}
                </div>
                {selectedZoo?.id === zoo.id && (
                  <div className="mt-3 space-y-2 border-t pt-3">
                    <div className="flex items-start gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                      <span>{zoo.address}</span>
                    </div>
                    {zoo.website && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        asChild
                      >
                        <a
                          href={zoo.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          公式サイトを開く
                          <ExternalLink className="ml-1 h-3 w-3" />
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </Card>
            ))
          )}
        </div>
      </ScrollArea>

      <div className="border-t bg-muted/30 p-4">
        <p className="text-center text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">
            {filteredZoos.length}
          </span>{" "}
          件の動物園 /{" "}
          <span className="font-semibold text-foreground">
            {filteredZoos.reduce((sum, z) => sum + z.elephantCount, 0)}
          </span>{" "}
          頭の象
        </p>
      </div>
    </div>
  );
}
