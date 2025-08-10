import { GoalForm } from '@/components/GoalForm';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-primary font-headline">
          Unlock Your Potential with PathWise
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          AI-powered roadmaps for your career journey. Chart your course, learn new skills, and achieve your goals faster than ever.
        </p>
      </div>
      <GoalForm />
    </div>
  );
}
