'use server';
/**
 * @fileOverview A financial news chatbot that answers questions based on the current daily briefing.
 *
 * - answerQuestionsAboutFinancialNews - A function that handles the chatbot interaction.
 * - AnswerQuestionsAboutFinancialNewsInput - The input type for the answerQuestionsAboutFinancialNews function.
 * - AnswerQuestionsAboutFinancialNewsOutput - The return type for the answerQuestionsAboutFinancialNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionsAboutFinancialNewsInputSchema = z.object({
  message: z.string().describe('The user message to the chatbot.'),
  context: z.string().describe('The current daily news briefing content.'),
});
export type AnswerQuestionsAboutFinancialNewsInput = z.infer<
  typeof AnswerQuestionsAboutFinancialNewsInputSchema
>;

const AnswerQuestionsAboutFinancialNewsOutputSchema = z.object({
  answer: z.string().describe('The chatbot answer to the user message.'),
});
export type AnswerQuestionsAboutFinancialNewsOutput = z.infer<
  typeof AnswerQuestionsAboutFinancialNewsOutputSchema
>;

export async function answerQuestionsAboutFinancialNews(
  input: AnswerQuestionsAboutFinancialNewsInput
): Promise<AnswerQuestionsAboutFinancialNewsOutput> {
  return answerQuestionsAboutFinancialNewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQuestionsAboutFinancialNewsPrompt',
  input: {schema: AnswerQuestionsAboutFinancialNewsInputSchema},
  output: {schema: AnswerQuestionsAboutFinancialNewsOutputSchema},
  prompt: `You are a concise financial assistant. You have access to the current daily news briefing content below.\n\nContext: {{{context}}}\n\n- If the question is about the current day's news, answer using the provided context.\n- If the question is general (e.g., a definition), answer using your own knowledge.\n- Be professional but conversational. Keep answers short (maximum 3 sentences unless more detail is requested). \n\nUser Message: {{{message}}}`,
});

const answerQuestionsAboutFinancialNewsFlow = ai.defineFlow(
  {
    name: 'answerQuestionsAboutFinancialNewsFlow',
    inputSchema: AnswerQuestionsAboutFinancialNewsInputSchema,
    outputSchema: AnswerQuestionsAboutFinancialNewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
