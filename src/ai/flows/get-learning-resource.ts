'use server';

/**
 * @fileOverview Generates a detailed description and a list of resources for a learning topic.
 *
 * - getLearningResource - A function that generates the description and resources.
 * - GetLearningResourceInput - The input type for the getLearningResource function.
 * - GetLearningResourceOutput - The return type for the getLearningResource function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetLearningResourceInputSchema = z.object({
  topic: z.string().describe('The learning topic to get a description for.'),
});

export type GetLearningResourceInput = z.infer<typeof GetLearningResourceInputSchema>;

const ResourceSchema = z.object({
  type: z.string().describe('The type of the resource, e.g., "Official", "Video", "Course", "Feed", "Article", "Certification".'),
  title: z.string().describe('The title of the resource.'),
  url: z.string().describe('The URL for the resource.'),
  discount: z.string().optional().describe('A discount for the resource, if applicable (e.g., "20% Off").'),
});

const GetLearningResourceOutputSchema = z.object({
  description: z.string().describe('A detailed description of the learning topic.'),
  freeResources: z.array(ResourceSchema).describe('A list of free learning resources.'),
  premiumResources: z.array(ResourceSchema).describe('A list of premium learning resources.'),
  certifications: z.array(ResourceSchema).describe('A list of relevant certifications.'),
});

export type GetLearningResourceOutput = z.infer<typeof GetLearningResourceOutputSchema>;

export async function getLearningResource(input: GetLearningResourceInput): Promise<GetLearningResourceOutput> {
  return getLearningResourceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getLearningResourcePrompt',
  input: {schema: GetLearningResourceInputSchema},
  output: {schema: GetLearningResourceOutputSchema},
  prompt: `You are an expert educator and career coach. Your goal is to provide a clear, concise, and helpful description for a given learning topic, along with a curated list of high-quality learning resources.

For the topic "{{{topic}}}":
1.  Provide a detailed description. Explain the core concepts, why it's important for their career, and a brief overview of what they should focus on. Keep it to 2-3 paragraphs.
2.  Find 3-5 high-quality FREE learning resources. These can be official documentation, popular video tutorials, crash courses, top articles/feeds, or descriptive tutorial websites like W3Schools or MDN Web Docs. For each, specify the type, title, and a direct URL. **IMPORTANT**: Prioritize official websites (e.g., react.dev, nodejs.org) and trusted educational resources. If you cannot find a stable, direct URL, construct a Google search query as a fallback: \`https://www.google.com/search?q=learn+<topic>+<resource+title>\`. Do not invent or hallucinate direct URLs.
3.  Find at least 5 high-quality PREMIUM learning resources. These are typically paid courses from reputable platforms like Udemy, Coursera, or Pluralsight. For each, specify the type, title, and a direct URL. As a last resort, if you cannot find a stable, direct URL, construct a Google search query.
4.  Find 2-3 relevant CERTIFICATIONS. These should be recognized industry certifications from platforms like Coursera, Google, Microsoft, or AWS. For each, specify the type as "Certification", its title, and a direct URL.
`,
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
