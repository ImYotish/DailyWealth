'use server';
/**
 * @fileOverview Generates a daily news briefing from multiple financial news sources and stores it in Firestore.
 *
 * - generateDailyNewsBriefing - A function that generates the daily news briefing.
 * - GenerateDailyNewsBriefingInput - The input type for the generateDailyNewsBriefing function.
 * - GenerateDailyNewsBriefingOutput - The return type for the generateDailyNewsBriefing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDailyNewsBriefingInputSchema = z.object({
  date: z.string().describe('The date for which to generate the news briefing in YYYY-MM-DD format.'),
});
export type GenerateDailyNewsBriefingInput = z.infer<typeof GenerateDailyNewsBriefingInputSchema>;

const KeyStatsSchema = z.object({
  label: z.string().describe('The label for the key statistic.'),
  value: z.string().describe('The value of the key statistic.'),
  trend: z.string().describe('The trend of the key statistic (e.g., up, down, stable).'),
});

const ArticleSchema = z.object({
  category: z.string().describe('The category of the article (e.g., Macro, Crypto, Immo, Taux).'),
  title: z.string().describe('The title of the article.'),
  summary: z.string().describe('A brief summary of the article.'),
  impact_on_portfolio: z.string().describe('The potential impact of the article on a wealth management portfolio.'),
  sentiment_score: z.number().describe('A numerical score representing the sentiment of the article (e.g., -1 to 1).'),
});

const GenerateDailyNewsBriefingOutputSchema = z.object({
  market_sentiment: z.string().describe('Overall sentiment of the market.'),
  key_stats: z.array(KeyStatsSchema).describe('Key market statistics.'),
  articles: z.array(ArticleSchema).describe('Array of news articles.'),
});
export type GenerateDailyNewsBriefingOutput = z.infer<typeof GenerateDailyNewsBriefingOutputSchema>;

export async function generateDailyNewsBriefing(input: GenerateDailyNewsBriefingInput): Promise<GenerateDailyNewsBriefingOutput> {
  return generateDailyNewsBriefingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDailyNewsBriefingPrompt',
  input: {schema: GenerateDailyNewsBriefingInputSchema},
  output: {schema: GenerateDailyNewsBriefingOutputSchema},
  prompt: `Tu es un analyste senior. Analyse ces flux RSS. Génère un JSON structuré contenant: 
- market_sentiment (string),
- key_stats (array d\'objets {label, value, trend}),
- articles (array avec: category, title, summary, impact_on_portfolio, sentiment_score).
Sois précis, factuel et orienté gestion de fortune. Date: {{{date}}}`,
});

const generateDailyNewsBriefingFlow = ai.defineFlow(
  {
    name: 'generateDailyNewsBriefingFlow',
    inputSchema: GenerateDailyNewsBriefingInputSchema,
    outputSchema: GenerateDailyNewsBriefingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
