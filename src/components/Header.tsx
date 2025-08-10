import Link from 'next/link';
import { Briefcase } from 'lucide-react';
import UserProfile from './UserProfile';

export function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center space-x-3">
          <Briefcase className="h-8 w-8 text-primary" />
          <span className="text-3xl font-bold font-headline text-primary">PathWise</span>
        </Link>
        <UserProfile />
      </div>
    </header>
  );
}
