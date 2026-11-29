
'use client';

import { useParams, useRouter } from 'next/navigation';
import { pythonPractice } from '@/lib/data/python';
import { cPractice } from '@/lib/data/c';
import { javaPractice } from '@/lib/data/java';
import { Navbar } from '@/components/Navbar';
import { LogicBuilder } from '@/components/LogicBuilder';
import { IDE } from '@/components/IDE';
import { ParsonsBuilder } from '@/components/ParsonsBuilder';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ListOrdered } from 'lucide-react';
import Link from 'next/link';
import { useMemo } from 'react';

export default function PracticeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const lang = params.lang as string;
  const id = params.id as string;
  const type = params.type as string;

  const allQuestions = useMemo(() => {
    switch(lang) {
      case 'python': return pythonPractice;
      case 'c': return cPractice;
      case 'java': return javaPractice;
      default: return [];
    }
  }, [lang]);

  // Internal sort by difficulty to match the list view
  const sortedQuestionsForMode = useMemo(() => {
    const difficultyMap = { easy: 1, moderate: 2, hard: 3 };
    return allQuestions
      .filter(q => q.type === type)
      .sort((a, b) => difficultyMap[a.difficulty] - difficultyMap[b.difficulty]);
  }, [allQuestions, type]);

  const currentIndex = sortedQuestionsForMode.findIndex(q => q.id === id);
  const question = sortedQuestionsForMode[currentIndex];

  if (!question) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold">Question not found</h1>
        <Link href={`/practice/${lang}/${type}`}>
          <Button>Back to List</Button>
        </Link>
      </div>
    </div>
  );

  const handleNext = () => {
    if (currentIndex < sortedQuestionsForMode.length - 1) {
      router.push(`/practice/${lang}/${type}/${sortedQuestionsForMode[currentIndex + 1].id}`);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      router.push(`/practice/${lang}/${type}/${sortedQuestionsForMode[currentIndex - 1].id}`);
    }
  };

  return (
    <div className="min-h-screen pt-16 bg-[#F8FAFC]">
      <Navbar />
      
      {/* Header Bar */}
      <div className="bg-white border-b border-border fixed top-16 left-0 right-0 z-40">
        <div className="container mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href={`/practice/${lang}/${type}`}>
              <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                <ListOrdered className="w-4 h-4" /> Questions
              </Button>
            </Link>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-primary uppercase tracking-widest">{lang}</span>
              <span className="text-muted-foreground text-xs">•</span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{type}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handlePrev} 
              disabled={currentIndex === 0}
              className="h-8 rounded-lg"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Previous
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleNext} 
              disabled={currentIndex === sortedQuestionsForMode.length - 1}
              className="h-8 rounded-lg"
            >
              Next <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
      
      <main className="container mx-auto px-6 pt-20 pb-20">
        {type === 'logic' && <LogicBuilder question={question} />}
        {type === 'code' && <IDE question={question} lang={lang} />}
        {type === 'parsons' && <ParsonsBuilder question={question} />}
      </main>
    </div>
  );
}
