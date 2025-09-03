"use client";

import { useState, useEffect, useCallback } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Award, User } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function UserProfile() {
  const [xp, setXp] = useState<number | null>(null);

  const updateXp = useCallback(() => {
    const storedXp = localStorage.getItem('userXP');
    if (storedXp) {
      setXp(parseInt(storedXp, 10));
    } else {
      setXp(0);
    }
  }, []);

  useEffect(() => {
    updateXp();
    
    const handleStorageChange = () => {
      updateXp();
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [updateXp]);

  return (
    <div className="flex items-center space-x-4">
       <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center space-x-2 bg-secondary py-2 px-4 rounded-full shadow-inner">
              <Award className="h-5 w-5 text-accent" />
              <span className="font-bold text-foreground">{xp !== null ? `${xp} XP` : '0 XP'}</span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Experience Points. Complete tasks to earn more!</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <Avatar className="h-12 w-12">
        <AvatarImage src="https://placehold.co/100x100.png" alt="User" data-ai-hint="person avatar" />
        <AvatarFallback>
          <User className="h-6 w-6" />
        </AvatarFallback>
      </Avatar>
    </div>
  );
}
