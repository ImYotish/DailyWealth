'use server';

import { z } from 'zod';
import { generateDailyNewsBriefing } from '@/ai/flows/generate-daily-news-briefing';
import { answerQuestionsAboutFinancialNews } from '@/ai/flows/answer-questions-about-financial-news';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp, Timestamp } from 'firebase/firestore';
import { DailyBriefing, ChatMessage } from './types';
import { format } from 'date-fns';

const briefingSchema = z.object({
  date: z.instanceof(Date),
});

export async function getBriefingAction(date: Date): Promise<{ data: DailyBriefing | null, error: string | null }> {
  try {
    const validatedDate = briefingSchema.parse({ date }).date;
    const dateStr = format(validatedDate, 'yyyy-MM-dd');
    const docRef = doc(db, 'daily_briefings', dateStr);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      // Firestore timestamps need to be converted
      const content = {
        ...data.content,
      };
      return { data: content as DailyBriefing, error: null };
    } else {
      return { data: null, error: null };
    }
  } catch (err) {
    console.error("Error fetching briefing:", err);
    return { data: null, error: 'Failed to fetch briefing from the database.' };
  }
}

export async function generateBriefingAction(date: Date): Promise<{ data: DailyBriefing | null, error: string | null }> {
  try {
    const validatedDate = briefingSchema.parse({ date }).date;
    const dateStr = format(validatedDate, 'yyyy-MM-dd');

    const existingBriefing = await getBriefingAction(validatedDate);
    if(existingBriefing.data) {
        return { data: existingBriefing.data, error: null };
    }

    const newBriefing = await generateDailyNewsBriefing({ date: dateStr });

    if (newBriefing) {
      const docRef = doc(db, 'daily_briefings', dateStr);
      await setDoc(docRef, {
        date: Timestamp.fromDate(validatedDate),
        content: newBriefing,
        createdAt: serverTimestamp(),
      });
      return { data: newBriefing, error: null };
    } else {
      throw new Error("AI generation returned no result.");
    }
  } catch (err) {
    console.error("Error generating briefing:", err);
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during generation.';
    return { data: null, error: `Failed to generate briefing: ${errorMessage}` };
  }
}


export async function getChatResponseAction(messages: ChatMessage[], context: string): Promise<{ data: string | null, error: string | null }> {
    const lastUserMessage = messages.findLast((m) => m.role === 'user');
    if (!lastUserMessage) {
        return { data: null, error: "No user message found." };
    }

    try {
        const response = await answerQuestionsAboutFinancialNews({
            message: lastUserMessage.content,
            context: context,
        });
        return { data: response.answer, error: null };
    } catch (err) {
        console.error("Error in chat action:", err);
        return { data: null, error: "The assistant could not respond. Please try again." };
    }
}
