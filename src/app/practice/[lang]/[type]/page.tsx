
'use client';

import { useParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ChevronLeft, Target, Puzzle, Code, CheckCircle2, Clock } from 'lucide-react';
import { pythonPractice } from '@/lib/data/python';
import { cPractice } from '@/lib/data/c';
import { javaPractice } from '@/lib/data/java';
import { useProgress } from '@/lib/store';
import { useMemo } from 'react';

export default function QuestionListPage() {
  const params = useParams();
  const lang = params.lang as string;
  const type = params.type as string;
  const { progress } = useProgress();

  const allQuestions = useMemo(() => {
    switch(lang) {
      case 'python': return pythonPractice;
      case 'c': return cPractice;
      case 'java': return javaPractice;
      default: return [];
    }
  }, [lang]);

  const sortedQuestions = useMemo(() => {
    const difficultyMap = { easy: 1, moderate: 2, hard: 3 };
    return allQuestions
      .filter(q => q.type === type)
      .sort((a, b) => difficultyMap[a.difficulty as keyof typeof difficultyMap] - difficultyMap[b.difficulty as keyof typeof difficultyMap]);
  }, [allQuestions, type]);

  const getTypeName = (t: string) => {
    switch(t) {
      case 'logic': return 'Logic First Builder';
      case 'parsons': return 'Parsons Problem';
      case 'code': return 'Code Practice';
      default: return '';
    }
  };

  const getTypeIcon = (t: string) => {
    switch(t) {
      case 'logic': return <Target className="w-5 h-5" />;
      case 'parsons': return <Puzzle className="w-5 h-5" />;
      case 'code': return <Code className="w-5 h-5" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen pt-16 bg-muted/10">
      <Navbar />
      <main className="container mx-auto px-6 py-12">
        <header className="mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h1 className="text-4xl font-headline font-bold capitalize">Select Question</h1>
            <div className="flex items-center gap-2 text-muted-foreground justify-center md:justify-start">
              <span className="capitalize">{lang}</span>
              <span>/</span>
              <span>{getTypeName(type)}</span>
            </div>
          </div>
          <Link href={`/practice/${lang}`}>
            <Button variant="outline" className="flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> Change Mode
            </Button>
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedQuestions.length > 0 ? (
            sortedQuestions.map((q) => {
              const isCompleted = (progress?.completedPractice || []).includes(q.id);
              const isAttempted = (progress?.attemptedPractice || []).includes(q.id) && !isCompleted;

              return (
                <Card key={q.id} className={`group hover:shadow-lg transition-all border-2 ${isCompleted ? 'border-emerald-200 bg-emerald-50/20' : isAttempted ? 'border-amber-200 bg-amber-50/20' : ''}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-primary">
                        {getTypeIcon(type)}
                      </div>
                      {isCompleted ? (
                        <Badge className="bg-emerald-500 hover:bg-emerald-600 gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Completed
                        </Badge>
                      ) : isAttempted ? (
                        <Badge variant="outline" className="border-amber-500 text-amber-600 gap-1">
                          <Clock className="w-3 h-3" /> Attempted
                        </Badge>
                      ) : null}
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{q.title}</CardTitle>
                    <CardDescription className="line-clamp-2 mt-2">{q.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={`/practice/${lang}/${type}/${q.id}`}>
                      <Button className="w-full rounded-xl" variant={isCompleted ? 'outline' : 'default'}>
                        {isCompleted ? 'Solve Again' : 'Solve Challenge'}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <div className="col-span-full py-20 text-center space-y-4">
              <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Puzzle className="w-8 h-8 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-bold">No questions available</h2>
              <p className="text-muted-foreground">We are working on adding more challenges to this section!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
