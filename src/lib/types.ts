import type { GenerateDailyNewsBriefingOutput } from '@/ai/flows/generate-daily-news-briefing';

export type DailyBriefing = GenerateDailyNewsBriefingOutput;

export type Article = DailyBriefing['articles'][0];

export type KeyStat = DailyBriefing['key_stats'][0];

export type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  id: string;
};
