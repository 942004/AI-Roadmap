"use client";

import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { getLearningResourceAction } from '@/app/actions';
import type { GetLearningResourceOutput } from '@/ai/flows/get-learning-resource';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { BookOpen, AlertTriangle, Link as LinkIcon, Star, Heart, FileText, Video, Rss, Award } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Resource = GetLearningResourceOutput['freeResources'][0];

const ResourceIcon = ({ type }: { type: string }) => {
  const normalizedType = type.toLowerCase();
  if (normalizedType.includes('video')) return <Video className="h-4 w-4" />;
  if (normalizedType.includes('official')) return <FileText className="h-4 w-4" />;
  if (normalizedType.includes('feed')) return <Rss className="h-4 w-4" />;
  if (normalizedType.includes('course')) return <BookOpen className="h-4 w-4" />;
  if (normalizedType.includes('certification')) return <Award className="h-4 w-4" />;
  return <LinkIcon className="h-4 w-4" />;
};

const ResourceLink = ({ resource }: { resource: Resource }) => (
  <div className="flex items-center gap-4 py-3">
     <div className="flex items-center gap-2 w-32">
        <ResourceIcon type={resource.type} />
        <Badge variant="secondary">{resource.type}</Badge>
      </div>
    <a href={resource.url} target="_blank" rel="noopener noreferrer" className="flex-grow font-medium text-primary hover:underline underline-offset-4">
      {resource.title}
    </a>
    {resource.discount && <Badge variant="destructive">{resource.discount}</Badge>}
  </div>
);


export default function LearnTopicPage() {
  const params = useParams();
  const { toast } = useToast();
  const [topic, setTopic] = useState('');
  const [data, setData] = useState<GetLearningResourceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const stableToast = useCallback(toast, []);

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
          setData(result);
        } catch (err) {
          console.error(err);
          setError('Failed to load learning resource.');
          stableToast({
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
  }, [params.topic, stableToast]);
  
  const renderContent = () => {
    if (isLoading) {
      return (
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-5/6 mb-8" />
            <Skeleton className="h-8 w-48 mb-4" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      );
    }

    if (error) {
       return (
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
       );
    }
    
    if (!data) return null;

    return (
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl md:text-4xl font-bold font-headline text-primary flex items-center gap-3">
            <BookOpen className="h-8 w-8" />
            {topic}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-lg max-w-none text-foreground mb-8 whitespace-pre-wrap">
            {data.description}
          </div>
          
          {data.freeResources?.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-6 w-6 text-green-500" />
                <h3 className="text-xl font-bold text-foreground">Free Resources</h3>
              </div>
              <Separator />
              <div className="divide-y divide-border">
                {data.freeResources.map(res => <ResourceLink key={res.url} resource={res} />)}
              </div>
            </div>
          )}

           {data.premiumResources?.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center gap-2 mb-4">
                <Star className="h-6 w-6 text-yellow-500" />
                <h3 className="text-xl font-bold text-foreground">Premium Resources</h3>
              </div>
              <Separator />
              <div className="divide-y divide-border">
                {data.premiumResources.map(res => <ResourceLink key={res.url} resource={res} />)}
              </div>
              <p className="text-xs text-muted-foreground mt-4 italic">Note: Premium resources may require a subscription or purchase. Discounts are subject to change.</p>
            </div>
          )}

          {data.certifications?.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-6 w-6 text-blue-500" />
                <h3 className="text-xl font-bold text-foreground">Certifications</h3>
              </div>
              <Separator />
              <div className="divide-y divide-border">
                {data.certifications.map(res => <ResourceLink key={res.url} resource={res} />)}
              </div>
            </div>
          )}

        </CardContent>
      </Card>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
}
