"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { zoos, getTotalElephants, Zoo } from "@/lib/zoo-data";
import Header from "@/components/header";
import ZooSidebar from "@/components/zoo-sidebar";

const ElephantMap = dynamic(() => import("@/components/elephant-map"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-secondary/50">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-pulse rounded-full bg-primary/20" />
        <p className="text-muted-foreground">マップを読み込み中...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  const [selectedZoo, setSelectedZoo] = useState<Zoo | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const totalElephants = getTotalElephants();

  return (
    <div className="flex h-screen flex-col">
      <Header
        totalZoos={zoos.length}
        totalElephants={totalElephants}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />
      <div className="relative flex flex-1 overflow-hidden">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`absolute inset-y-0 left-0 z-50 w-80 transform transition-transform duration-300 md:relative md:z-auto md:transform-none ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          <ZooSidebar
            zoos={zoos}
            selectedZoo={selectedZoo}
            onSelectZoo={(zoo) => {
              setSelectedZoo(zoo);
              setSidebarOpen(false);
            }}
          />
        </aside>

        {/* Map */}
        <main className="flex-1">
          <ElephantMap
            zoos={zoos}
            selectedZoo={selectedZoo}
            onSelectZoo={setSelectedZoo}
          />
        </main>
      </div>
    </div>
  );
}
