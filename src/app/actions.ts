'use server';

import { generateRoadmap, GenerateRoadmapInput, GenerateRoadmapOutput } from '@/ai/flows/generate-roadmap';
import { getMentorGuidance, MentorGuidanceInput, MentorGuidanceOutput } from '@/ai/flows/mentor-guidance';
import { getLearningResource, GetLearningResourceInput, GetLearningResourceOutput } from '@/ai/flows/get-learning-resource';

export async function generateRoadmapAction(input: GenerateRoadmapInput): Promise<GenerateRoadmapOutput> {
  return await generateRoadmap(input);
}

export async function getMentorGuidanceAction(input: MentorGuidanceInput): Promise<MentorGuidanceOutput> {
  return await getMentorGuidance(input);
}

export async function getLearningResourceAction(input: GetLearningResourceInput): Promise<GetLearningResourceOutput> {
    return await getLearningResource(input);
}
