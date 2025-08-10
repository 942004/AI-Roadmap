"use client";

import { useState, useEffect } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, CheckCircle2, Circle, ArrowRight, BookOpen, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { getLearningResourceAction } from '@/app/actions';


interface RoadmapItem {
  id: string;
  text: string;
  level: number;
  children: RoadmapItem[];
}

const parseRoadmapText = (text: string): RoadmapItem[] => {
  const lines = text.split('\n').filter(line => line.trim() !== '');
  const root: RoadmapItem = { id: 'root', text: 'root', level: -1, children: [] };
  const parentStack: RoadmapItem[] = [root];

  lines.forEach((line, index) => {
    const trimmedLine = line.trim();
    let level = 0;

    if (/^#\s/.test(trimmedLine)) level = 0;
    else if (/^##\s/.test(trimmedLine)) level = 1;
    else if (/^###\s/.test(trimmedLine)) level = 2;
    else if (/^####\s/.test(trimmedLine)) level = 3;
    else if (/^-\s/.test(trimmedLine)) level = 4;
    else level = (line.match(/^\s*/) || [''])[0].length / 2 + 4;

    const text = trimmedLine.replace(/^(#+\s*|-\s*)/, '');
    const newItem: RoadmapItem = { id: `item-${index}`, text, level, children: [] };

    while (parentStack.length > 1 && level <= parentStack[parentStack.length - 1].level) {
      parentStack.pop();
    }
    
    parentStack[parentStack.length - 1].children.push(newItem);
    parentStack.push(newItem);
  });

  return root.children;
};

const LearningResourceDialog = ({ topic }: { topic: string }) => {
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const fetchDescription = async () => {
    if (description) return; // Don't fetch if we already have it
    setIsLoading(true);
    try {
      const result = await getLearningResourceAction({ topic });
      setDescription(result.description);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'Could not load the learning resource. Please try again.',
      });
      setIsOpen(false); // Close dialog on error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => fetchDescription()}>
            <BookOpen className="h-4 w-4" />
            <span className="sr-only">Learn more about {topic}</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{topic}</DialogTitle>
          <DialogDescription>
            A detailed guide to help you master this skill.
          </DialogDescription>
        </DialogHeader>
        {isLoading ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="prose prose-sm max-h-[60vh] overflow-y-auto whitespace-pre-wrap">
            {description}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};


const RoadmapNode = ({ item, progress, onToggle, isLast }: { item: RoadmapItem; progress: Record<string, boolean>; onToggle: (id: string, text: string) => void; isLast: boolean }) => {
  const isCompleted = progress[item.id];
  const isLeaf = item.children.length === 0;

  const cardContent = (
    <CardContent className="p-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        {isLeaf ? (
          <Checkbox
            id={item.id}
            checked={isCompleted}
            onCheckedChange={() => onToggle(item.id, item.text)}
            className="h-5 w-5"
            aria-label={`Mark ${item.text} as complete`}
          />
        ) : (
          isCompleted ? <CheckCircle2 className="h-5 w-5 text-primary" /> : <Circle className="h-5 w-5 text-muted-foreground" />
        )}
        <label htmlFor={item.id} className={cn("font-medium", isCompleted ? "line-through text-muted-foreground" : "text-card-foreground")}>
          {item.text}
        </label>
      </div>
      <div className="flex items-center gap-2">
        {isLeaf && <LearningResourceDialog topic={item.text} />}
        <a 
          href={`https://www.google.com/search?q=learn+${encodeURIComponent(item.text)}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-muted-foreground hover:text-primary transition-colors"
          aria-label={`Search for ${item.text} on Google`}
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </CardContent>
  );

  return (
    <div className="relative pl-10 sm:pl-16">
      {!isLast && <div className="absolute left-4 top-5 h-full w-0.5 bg-primary/20"></div>}
      <div className="relative flex items-center">
         <div className="absolute left-4 top-1/2 -translate-y-1/2 -translate-x-1/2">
          { isLeaf ? 
            <div className={cn(
              "w-3 h-3 rounded-full",
              isCompleted ? "bg-primary" : "bg-border",
            )}></div> :
            <div className={cn(
              "w-5 h-5 flex items-center justify-center rounded-full",
               isCompleted ? "bg-primary" : "bg-border",
            )}>
              <ArrowRight className={cn("h-3 w-3", isCompleted ? "text-primary-foreground" : "text-muted-foreground")} />
            </div>
          }
         </div>
        
        <Card className={cn(
          "w-full my-2 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl",
          isCompleted ? "bg-primary/5 border-primary/30" : "bg-card"
        )}>
          {cardContent}
        </Card>
      </div>

      {item.children.length > 0 && (
        <div className="mt-2 mb-4">
          {item.children.map((child, idx) => (
            <RoadmapNode key={child.id} item={child} progress={progress} onToggle={onToggle} isLast={idx === item.children.length-1} />
          ))}
        </div>
      )}
    </div>
  );
};

export default function RoadmapDisplay({ roadmapText }: { roadmapText: string }) {
  const [parsedRoadmap, setParsedRoadmap] = useState<RoadmapItem[]>([]);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const { toast } = useToast();

  useEffect(() => {
    setParsedRoadmap(parseRoadmapText(roadmapText));
    const storedProgress = localStorage.getItem('userProgress');
    if (storedProgress) {
      setProgress(JSON.parse(storedProgress));
    }
  }, [roadmapText]);

  const handleToggle = (id: string, text: string) => {
    const newProgress = { ...progress, [id]: !progress[id] };
    setProgress(newProgress);
    localStorage.setItem('userProgress', JSON.stringify(newProgress));

    if (!progress[id]) {
      const xpGain = 10;
      const currentXP = parseInt(localStorage.getItem('userXP') || '0', 10);
      const newXP = currentXP + xpGain;
      localStorage.setItem('userXP', newXP.toString());
      window.dispatchEvent(new Event('storage'));

      toast({
          title: `+${xpGain} XP!`,
          description: `You've completed: ${text}`,
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-0.5 bg-primary/20"></div>
        {parsedRoadmap.map((item, idx) => (
          <RoadmapNode key={item.id} item={item} progress={progress} onToggle={handleToggle} isLast={idx === parsedRoadmap.length-1} />
        ))}
      </div>
    </div>
  );
}
