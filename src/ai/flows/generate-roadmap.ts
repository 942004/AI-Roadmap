// Use server directive is required when using Genkit flows in Next.js
'use server';

/**
 * @fileOverview Generates a personalized roadmap based on user input.
 *
 * - generateRoadmap - A function that generates the roadmap.
 * - GenerateRoadmapInput - The input type for the generateRoadmap function.
 * - GenerateRoadmapOutput - The return type for the generateRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRoadmapInputSchema = z.object({
  careerPath: z.string().describe('The desired career path of the user.'),
  currentSkills: z.string().describe('The current skills of the user.'),
  goals: z.string().describe('The goals of the user.'),
});

export type GenerateRoadmapInput = z.infer<typeof GenerateRoadmapInputSchema>;

const GenerateRoadmapOutputSchema = z.object({
  roadmap: z.string().describe('The generated roadmap with skill recommendations.'),
});

export type GenerateRoadmapOutput = z.infer<typeof GenerateRoadmapOutputSchema>;

export async function generateRoadmap(input: GenerateRoadmapInput): Promise<GenerateRoadmapOutput> {
  return generateRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRoadmapPrompt',
  input: {schema: GenerateRoadmapInputSchema},
  output: {schema: GenerateRoadmapOutputSchema},
  prompt: `You are a career coach that specializes in creating personalized roadmaps.

  Based on the user's desired career path, current skills, and goals, generate a roadmap with specific skill recommendations.

  Desired Career Path: {{{careerPath}}}
Current Skills: {{{currentSkills}}}
Goals: {{{goals}}}

Roadmap:`,
});

const generateRoadmapFlow = ai.defineFlow(
  {
    name: 'generateRoadmapFlow',
    inputSchema: GenerateRoadmapInputSchema,
    outputSchema: GenerateRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
