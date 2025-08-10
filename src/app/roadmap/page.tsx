"use client";

import { useEffect, useState } from 'react';
import RoadmapDisplay from '@/components/RoadmapDisplay';
import { MentorPanel } from '@/components/MentorPanel';
import { Skeleton } from '@/components/ui/skeleton';

export default function RoadmapPage() {
  const [roadmapData, setRoadmapData] = useState<{ careerPath: string; roadmap: string; } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const data = localStorage.getItem('roadmapData');
    if (data) {
      setRoadmapData(JSON.parse(data));
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
       <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="h-10 w-3/4 mx-auto mb-2" />
        <Skeleton className="h-6 w-1/2 mx-auto mb-12" />
        <div className="w-full max-w-4xl mx-auto space-y-4">
          <Skeleton className="h-20 w-full" />
          <div className="pl-14">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full mt-2" />
          </div>
          <Skeleton className="h-20 w-full" />
        </div>
      </div>
    );
  }

  if (!roadmapData) {
    return (
      <div className="flex flex-col justify-center items-center h-[calc(100vh-80px)] text-center">
        <h2 className="text-2xl font-semibold">No Roadmap Found</h2>
        <p className="text-muted-foreground mt-2">Please go back to the homepage to generate one first.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold font-headline text-center mb-2">Your Roadmap to Becoming a {roadmapData.careerPath}</h1>
      <p className="text-muted-foreground text-center mb-12">Check off items as you complete them to track your progress and earn XP.</p>
      
      <div className="relative">
        <RoadmapDisplay roadmapText={roadmapData.roadmap} />
        <MentorPanel />
      </div>
    </div>
  );
}
