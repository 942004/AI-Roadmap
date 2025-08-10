"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getLearningResourceAction } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BookOpen, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LearnTopicPage() {
  const params = useParams();
  const { toast } = useToast();
  const [topic, setTopic] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const topicParam = params.topic;
    if (typeof topicParam === 'string') {
      const decodedTopic = decodeURIComponent(topicParam);
      setTopic(decodedTopic);

      const fetchDescription = async () => {
        setIsLoading(true);
        setError(null);
        try {
          const result = await getLearningResourceAction({ topic: decodedTopic });
          setDescription(result.description);
        } catch (err) {
          console.error(err);
          setError('Failed to load learning resource.');
          toast({
            variant: 'destructive',
            title: 'Uh oh! Something went wrong.',
            description: 'Could not load the learning resource. Please try again later.',
          });
        } finally {
          setIsLoading(false);
        }
      };

      fetchDescription();
    }
  }, [params.topic, toast]);

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {isLoading ? (
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-5/6" />
               <Skeleton className="h-6 w-full mt-4" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-3/4" />
            </CardContent>
          </Card>
        ) : error ? (
           <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle />
                Error
              </CardTitle>
              <CardDescription>{error}</CardDescription>
            </CardHeader>
            <CardContent>
              <p>There was a problem fetching the details for this topic. Please check your connection and try again.</p>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-3xl md:text-4xl font-bold font-headline text-primary flex items-center gap-3">
                <BookOpen className="h-8 w-8" />
                {topic}
              </CardTitle>
              <CardDescription>A detailed guide to help you master this skill.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose prose-lg max-w-none text-foreground whitespace-pre-wrap">
                {description}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
