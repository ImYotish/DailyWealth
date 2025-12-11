'use client';

import React from 'react';
import { Calendar as CalendarIcon, Loader2 } from "lucide-react"
import { format } from "date-fns"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Logo } from '@/components/icons';

interface AppHeaderProps {
    date: Date;
    onDateChange: (date: Date) => void;
    onGenerate: () => void;
    isPending: boolean;
}

export default function AppHeader({ date, onDateChange, onGenerate, isPending }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
            <div className="mr-4 flex items-center">
                <Logo className="h-8 w-8 mr-3 text-primary" />
                <span className="text-xl font-bold font-headline tracking-tight">WealthWise Intelligence</span>
            </div>
            <div className="flex flex-1 items-center justify-end space-x-4">
                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className={cn(
                        "w-[240px] justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="end">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(d) => d && onDateChange(d)}
                        initialFocus
                        disabled={(d) => d > new Date() || d < new Date("2000-01-01")}
                    />
                    </PopoverContent>
                </Popover>
                <Button onClick={onGenerate} disabled={isPending}>
                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Générer la veille
                </Button>
            </div>
        </div>
    </header>
  );
}
