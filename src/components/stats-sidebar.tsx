'use client';

import type { KeyStat } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

interface StatsSidebarProps {
  marketSentiment: string;
  keyStats: KeyStat[];
}

const TrendIcon = ({ trend }: { trend: string }) => {
    switch (trend.toLowerCase()) {
        case 'up':
            return <ArrowUp className="h-4 w-4 text-emerald-500" />;
        case 'down':
            return <ArrowDown className="h-4 w-4 text-rose-500" />;
        default:
            return <Minus className="h-4 w-4 text-slate-500" />;
    }
}

export default function StatsSidebar({ marketSentiment, keyStats }: StatsSidebarProps) {
  return (
    <aside className="w-full max-w-xs xl:max-w-sm hidden lg:block">
      <div className="sticky top-20 space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-lg">Market Sentiment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{marketSentiment}</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-lg">Key Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {keyStats.map((stat, index) => (
                <li key={index}>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{stat.value}</span>
                      <TrendIcon trend={stat.trend} />
                    </div>
                  </div>
                  {index < keyStats.length - 1 && <Separator className="mt-4"/>}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </aside>
  );
}
