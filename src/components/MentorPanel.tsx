"use client";

import { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from './ui/sheet';
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { getMentorGuidanceAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from './ui/card';

export function MentorPanel() {
  const { toast } = useToast();
  const [challenges, setChallenges] = useState('');
  const [guidance, setGuidance] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetGuidance = async () => {
    setIsLoading(true);
    setGuidance('');
    try {
      const roadmapDataStr = localStorage.getItem('roadmapData');
      const userProgressStr = localStorage.getItem('userProgress');

      if (!roadmapDataStr || !userProgressStr) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not find roadmap data. Please generate a roadmap first.',
        });
        return;
      }

      const roadmapData = JSON.parse(roadmapDataStr);
      const userProgress = JSON.parse(userProgressStr);
      const completedTasks = Object.keys(userProgress).filter(k => userProgress[k]).length;
      
      const input = {
        userProgress: `User has completed ${completedTasks} tasks on their roadmap.`,
        learningGoals: `The user's goal is to become a ${roadmapData.careerPath}.`,
        challenges: challenges,
      };

      const result = await getMentorGuidanceAction(input);
      setGuidance(result.guidance);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem getting guidance. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="lg" className="rounded-full h-16 w-16 shadow-lg animate-pulse">
            <Bot className="h-8 w-8" />
            <span className="sr-only">Open AI Mentor</span>
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>AI Mentor</SheetTitle>
            <SheetDescription>
              Stuck on your journey? Describe your challenges and get personalized guidance from your AI mentor.
            </SheetDescription>
          </SheetHeader>
          <div className="py-4 space-y-4 h-[calc(100%-150px)] flex flex-col">
            <Textarea 
              placeholder="e.g., I'm having trouble understanding asynchronous JavaScript..."
              value={challenges}
              onChange={(e) => setChallenges(e.target.value)}
              rows={5}
              className="flex-grow"
            />
            {guidance && (
              <Card className="bg-secondary overflow-y-auto">
                <CardContent className="p-4 space-y-2">
                  <p className="font-semibold flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" />Mentor's Advice:</p>
                  <p className="text-sm text-secondary-foreground whitespace-pre-wrap">{guidance}</p>
                </CardContent>
              </Card>
            )}
            {isLoading && (
              <div className="flex items-center justify-center p-4">
                 <Loader2 className="mr-2 h-6 w-6 animate-spin text-primary" />
                 <span className="text-muted-foreground">Thinking...</span>
              </div>
            )}
          </div>
          <SheetFooter>
             <Button onClick={handleGetGuidance} disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get Guidance
                </>
              )}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
