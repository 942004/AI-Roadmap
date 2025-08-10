'use server';

/**
 * @fileOverview Generates a detailed description for a learning topic.
 *
 * - getLearningResource - A function that generates the description.
 * - GetLearningResourceInput - The input type for the getLearningResource function.
 * - GetLearningResourceOutput - The return type for the getLearningResource function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetLearningResourceInputSchema = z.object({
  topic: z.string().describe('The learning topic to get a description for.'),
});

export type GetLearningResourceInput = z.infer<typeof GetLearningResourceInputSchema>;

const GetLearningResourceOutputSchema = z.object({
  description: z.string().describe('A detailed description of the learning topic.'),
});

export type GetLearningResourceOutput = z.infer<typeof GetLearningResourceOutputSchema>;

export async function getLearningResource(input: GetLearningResourceInput): Promise<GetLearningResourceOutput> {
  return getLearningResourceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getLearningResourcePrompt',
  input: {schema: GetLearningResourceInputSchema},
  output: {schema: GetLearningResourceOutputSchema},
  prompt: `You are an expert educator and career coach. Your goal is to provide a clear, concise, and helpful description for a given learning topic to help someone on their career path.

Provide a detailed description for learning the following topic: {{{topic}}}.

Explain the core concepts, why it's important for their career, and a brief overview of what they should focus on. Keep it to 2-3 paragraphs.`,
});

const getLearningResourceFlow = ai.defineFlow(
  {
    name: 'getLearningResourceFlow',
    inputSchema: GetLearningResourceInputSchema,
    outputSchema: GetLearningResourceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
