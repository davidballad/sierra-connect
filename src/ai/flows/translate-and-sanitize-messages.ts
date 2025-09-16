'use server';

/**
 * @fileOverview A Genkit flow for translating and sanitizing messages.
 *
 * - translateAndSanitizeMessages - A function that translates messages to a specified language and sanitizes harmful language.
 * - TranslateAndSanitizeMessagesInput - The input type for the translateAndSanitizeMessages function.
 * - TranslateAndSanitizeMessagesOutput - The return type for the translateAndSanitizeMessages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateAndSanitizeMessagesInputSchema = z.object({
  text: z.string().describe('The message to translate and sanitize.'),
  targetLanguage: z.string().describe('The language to translate the message to.'),
});
export type TranslateAndSanitizeMessagesInput = z.infer<typeof TranslateAndSanitizeMessagesInputSchema>;

const TranslateAndSanitizeMessagesOutputSchema = z.object({
  translatedText: z.string().describe('The translated and sanitized message.'),
});
export type TranslateAndSanitizeMessagesOutput = z.infer<typeof TranslateAndSanitizeMessagesOutputSchema>;

export async function translateAndSanitizeMessages(
  input: TranslateAndSanitizeMessagesInput
): Promise<TranslateAndSanitizeMessagesOutput> {
  return translateAndSanitizeMessagesFlow(input);
}

const translateAndSanitizePrompt = ai.definePrompt({
  name: 'translateAndSanitizePrompt',
  input: {schema: TranslateAndSanitizeMessagesInputSchema},
  output: {schema: TranslateAndSanitizeMessagesOutputSchema},
  prompt: `Translate the following message to {{targetLanguage}} and sanitize any harmful language:

Message: {{{text}}} `,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const translateAndSanitizeMessagesFlow = ai.defineFlow(
  {
    name: 'translateAndSanitizeMessagesFlow',
    inputSchema: TranslateAndSanitizeMessagesInputSchema,
    outputSchema: TranslateAndSanitizeMessagesOutputSchema,
  },
  async input => {
    const {output} = await translateAndSanitizePrompt(input);
    return output!;
  }
);
