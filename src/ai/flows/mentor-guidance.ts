'use server';

/**
 * @fileOverview An AI mentor that provides guidance and motivational suggestions.
 *
 * - getMentorGuidance - A function that generates personalized guidance based on user progress and learning goals.
 * - MentorGuidanceInput - The input type for the getMentorGuidance function.
 * - MentorGuidanceOutput - The return type for the getMentorGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MentorGuidanceInputSchema = z.object({
  userProgress: z
    .string()
    .describe('Description of the user\'s current progress in their roadmap.'),
  learningGoals: z
    .string()
    .describe('The user\'s learning goals and desired career path.'),
  challenges: z
    .string()
    .optional()
    .describe('Any specific challenges or obstacles the user is facing.'),
});
export type MentorGuidanceInput = z.infer<typeof MentorGuidanceInputSchema>;

const MentorGuidanceOutputSchema = z.object({
  guidance: z.string().describe('Personalized guidance and motivational suggestions from the AI mentor.'),
});
export type MentorGuidanceOutput = z.infer<typeof MentorGuidanceOutputSchema>;

export async function getMentorGuidance(input: MentorGuidanceInput): Promise<MentorGuidanceOutput> {
  return mentorGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mentorGuidancePrompt',
  input: {schema: MentorGuidanceInputSchema},
  output: {schema: MentorGuidanceOutputSchema},
  prompt: `You are an AI mentor providing personalized guidance and motivational suggestions to users based on their progress and learning goals.

  Consider the user's current progress, learning goals, and any challenges they are facing to provide relevant and helpful advice.

  User Progress: {{{userProgress}}}
  Learning Goals: {{{learningGoals}}}
  Challenges: {{{challenges}}}

  Guidance:`,
});

const mentorGuidanceFlow = ai.defineFlow(
  {
    name: 'mentorGuidanceFlow',
    inputSchema: MentorGuidanceInputSchema,
    outputSchema: MentorGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
