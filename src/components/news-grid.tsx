'use client';

import type { Article } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface NewsGridProps {
  articles: Article[];
}

const sentimentColorClass = (score: number) => {
    if (score > 0.3) return 'border-emerald-500';
    if (score < -0.3) return 'border-rose-500';
    return 'border-slate-300';
}

const categoryVariant = (category: string) => {
    switch(category.toLowerCase()) {
        case 'macro': return 'default';
        case 'crypto': return 'secondary';
        case 'immo': return 'outline';
        case 'taux': return 'destructive';
        default: return 'default';
    }
}

export default function NewsGrid({ articles }: NewsGridProps) {
  if (!articles || articles.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">No articles to display.</p>
      </div>
    );
  }

  return (
    <main className="flex-1">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {articles.map((article, index) => (
          <Card key={index} className={cn("flex flex-col transition-all hover:shadow-lg border-l-4", sentimentColorClass(article.sentiment_score))}>
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <CardTitle className="font-headline text-lg leading-tight">{article.title}</CardTitle>
                <Badge variant={categoryVariant(article.category)}>{article.category}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{article.summary}</CardDescription>
            </CardContent>
            <CardFooter>
              <p className="text-xs text-muted-foreground italic">
                <span className="font-semibold">Portfolio Impact:</span> {article.impact_on_portfolio}
              </p>
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
}
