"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Info } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface HeaderProps {
  totalZoos: number;
  totalElephants: number;
  onToggleSidebar?: () => void;
  sidebarOpen?: boolean;
}

export default function Header({
  totalZoos,
  totalElephants,
  onToggleSidebar,
  sidebarOpen,
}: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 shadow-sm">
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onToggleSidebar}
          >
            {sidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        )}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
            >
              <path d="M5 10c0-1.5.5-3 2-4s3.5-1.5 5-1.5 3.5.5 5 1.5 2 2.5 2 4c0 2-2 4-4 5v3c0 .5-.5 1-1 1h-4c-.5 0-1-.5-1-1v-3c-2-1-4-3-4-5z" />
              <circle cx="8.5" cy="9" r="1" />
              <circle cx="15.5" cy="9" r="1" />
              <path d="M9 14h6" />
              <path d="M5 10c-1.5 0-3-.5-3-2s1.5-2 3-2" />
              <path d="M19 10c1.5 0 3-.5 3-2s-1.5-2-3-2" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight text-foreground">
              象の日マップ
            </h1>
            <p className="text-xs text-muted-foreground">
              全国の象に会える動物園
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-4 sm:flex">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{totalZoos}</p>
            <p className="text-xs text-muted-foreground">動物園</p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">{totalElephants}</p>
            <p className="text-xs text-muted-foreground">頭の象</p>
          </div>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="icon">
              <Info className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>象の日について</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 text-sm text-muted-foreground">
              <p>
                <span className="font-semibold text-foreground">象の日</span>
                は毎年4月28日に制定されています。
              </p>
              <p>
                1729年（享保14年）のこの日、ベトナムからの献上品として象が日本に初めて渡来し、
                当時の天皇・中御門天皇の御前で披露されたことに由来します。
              </p>
              <p>
                このアプリでは、現在日本全国で象を飼育・展示している動物園を
                マップで確認できます。お近くの動物園で、象に会いに行きましょう！
              </p>
              <div className="rounded-lg bg-muted p-3">
                <p className="font-medium text-foreground">統計情報</p>
                <ul className="mt-2 space-y-1">
                  <li>象を飼育している動物園: {totalZoos}園</li>
                  <li>飼育されている象の総数: {totalElephants}頭</li>
                </ul>
              </div>
              <p className="text-xs">
                ※ データは2024年時点の情報を基にしています。最新の情報は各動物園の公式サイトをご確認ください。
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
