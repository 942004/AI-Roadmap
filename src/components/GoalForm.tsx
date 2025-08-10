"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateRoadmapAction } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  careerPath: z.string().min(2, { message: 'Career path must be at least 2 characters.' }),
  currentSkills: z.string().min(5, { message: 'Please list some of your current skills.' }),
  goals: z.string().min(5, { message: 'Please describe your goals.' }),
});

export function GoalForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      careerPath: '',
      currentSkills: '',
      goals: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      const result = await generateRoadmapAction(values);
      localStorage.setItem('roadmapData', JSON.stringify({ ...values, roadmap: result.roadmap }));
      localStorage.setItem('userProgress', JSON.stringify({}));
      localStorage.setItem('userXP', '0');

      toast({
        title: "Roadmap Generated!",
        description: "Your personalized career path is ready.",
      });

      router.push('/roadmap');
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem generating your roadmap. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-2xl">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-center">Create Your Path</CardTitle>
        <CardDescription className="text-center">Tell us about your ambitions, and our AI will forge a personalized roadmap for you.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="careerPath"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Desired Career Path</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Full-Stack Web Developer" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentSkills"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Current Skills</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Basic HTML & CSS, some JavaScript knowledge" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="goals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Goals</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Land a junior developer job in 6 months, build a portfolio website" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : 'Generate My Roadmap'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
