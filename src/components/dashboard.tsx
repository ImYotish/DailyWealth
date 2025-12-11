'use client';

import React, { useState, useEffect, useCallback, useTransition } from 'react';
import { format } from 'date-fns';
import { getBriefingAction, generateBriefingAction } from '@/lib/actions';
import type { DailyBriefing } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

import AppHeader from '@/components/header';
import NewsGrid from '@/components/news-grid';
import StatsSidebar from '@/components/stats-sidebar';
import ChatWidget from '@/components/chat-widget';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { AlertCircle, FileText } from 'lucide-react';

function DashboardSkeleton() {
    return (
        <div className="flex flex-1 gap-8 p-4 md:p-8">
            <div className="flex-1 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="flex flex-col space-y-3">
                            <Skeleton className="h-[125px] w-full rounded-xl" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-[250px]" />
                                <Skeleton className="h-4 w-[200px]" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <aside className="w-full max-w-xs xl:max-w-sm hidden lg:block space-y-6">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
            </aside>
        </div>
    )
}

export default function Dashboard() {
  const [date, setDate] = useState<Date>(new Date());
  const [briefing, setBriefing] = useState<DailyBriefing | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleFetch = useCallback((fetchDate: Date) => {
    startTransition(async () => {
      setError(null);
      setBriefing(null);
      const { data, error: fetchError } = await getBriefingAction(fetchDate);
      if (fetchError) {
        setError(fetchError);
        toast({
          variant: "destructive",
          title: "Error",
          description: fetchError,
        });
      } else {
        setBriefing(data);
      }
    });
  }, [toast]);

  useEffect(() => {
    handleFetch(date);
  }, [date, handleFetch]);

  const handleGenerate = () => {
    startTransition(async () => {
      setError(null);
      setBriefing(null);
      toast({
        title: "Generating Briefing...",
        description: `Creating the daily briefing for ${format(date, 'PPP')}. This may take a moment.`,
      });
      const { data, error: genError } = await generateBriefingAction(date);
      if (genError) {
        setError(genError);
        toast({
          variant: "destructive",
          title: "Generation Failed",
          description: genError,
        });
      } else {
        setBriefing(data);
        toast({
          title: "Success!",
          description: `Briefing for ${format(date, 'PPP')} has been generated.`,
        });
      }
    });
  };

  const briefingContext = briefing ? JSON.stringify(briefing) : '';

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader
        date={date}
        onDateChange={setDate}
        onGenerate={handleGenerate}
        isPending={isPending}
      />
      <div className="flex flex-1">
        <div className="flex-1 flex flex-col">
            <div className="flex-grow p-4 md:p-8">
                {isPending && <DashboardSkeleton />}
                {!isPending && error && (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                        <AlertCircle className="w-16 h-16 text-destructive mb-4" />
                        <h2 className="text-2xl font-bold font-headline mb-2">An Error Occurred</h2>
                        <p className="text-muted-foreground mb-6">{error}</p>
                        <Button onClick={() => handleFetch(date)}>Try Again</Button>
                    </div>
                )}
                {!isPending && !error && briefing && (
                    <div className="flex flex-1 gap-8">
                        <NewsGrid articles={briefing.articles} />
                        <StatsSidebar marketSentiment={briefing.market_sentiment} keyStats={briefing.key_stats} />
                    </div>
                )}
                {!isPending && !error && !briefing && (
                    <div className="flex flex-col items-center justify-center h-full text-center rounded-2xl border border-dashed p-12">
                         <FileText className="w-16 h-16 text-muted-foreground mb-4" />
                        <h2 className="text-2xl font-bold font-headline mb-2">No Briefing Found</h2>
                        <p className="text-muted-foreground mb-6">There is no news briefing available for {format(date, 'PPP')}.</p>
                        <Button onClick={handleGenerate} disabled={isPending}>
                            {isPending ? 'Generating...' : 'Generate Today\'s Briefing'}
                        </Button>
                    </div>
                )}
            </div>
        </div>
      </div>
      <ChatWidget context={briefingContext} />
    </div>
  );
}
