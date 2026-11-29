
'use client';

import { useParams, useRouter } from 'next/navigation';
import { pythonTopics } from '@/lib/data/python';
import { cTopics } from '@/lib/data/c';
import { javaTopics } from '@/lib/data/java';
import { pythonPractice } from '@/lib/data/python';
import { cPractice } from '@/lib/data/c';
import { javaPractice } from '@/lib/data/java';
import { TheorySidebar } from '@/components/TheorySidebar';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, PlayCircle } from 'lucide-react';
import { useProgress } from '@/lib/store';
import { useMemo } from 'react';
import Link from 'next/link';

export default function TheoryTopicPage() {
  const params = useParams();
  const router = useRouter();
  const { progress, completeTopic } = useProgress();
  
  const lang = params.lang as string;
  const topicId = params.topicId as string;

  const topics = useMemo(() => {
    switch (lang.toLowerCase()) {
      case 'python': return pythonTopics;
      case 'c': return cTopics;
      case 'java': return javaTopics;
      default: return [];
    }
  }, [lang]);

  const allPractice = useMemo(() => {
    switch (lang.toLowerCase()) {
      case 'python': return pythonPractice;
      case 'c': return cPractice;
      case 'java': return javaPractice;
      default: return [];
    }
  }, [lang]);

  const currentIndex = topics.findIndex(t => t.id === topicId);
  const topic = topics[currentIndex];

  const relatedPractice = useMemo(() => {
    if (!topic?.practiceId) return null;
    return allPractice.find(p => p.id === topic.practiceId);
  }, [topic, allPractice]);

  if (!topic) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F3F1F6]">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold">Topic not found</h1>
        <Link href="/courses">
          <Button>Back to Courses</Button>
        </Link>
      </div>
    </div>
  );

  const handleNext = () => {
    completeTopic(topic.id);
    if (currentIndex < topics.length - 1) {
      router.push(`/courses/${lang}/theory/${topics[currentIndex + 1].id}`);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      router.push(`/courses/${lang}/theory/${topics[currentIndex - 1].id}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F1F6]">
      <Navbar />
      <TheorySidebar 
        language={lang.toUpperCase()} 
        topics={topics} 
        activeTopicId={topicId}
        completedTopicIds={progress.completedTopics}
      />
      
      <main className="ml-80 pt-16 p-12">
        <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <header className="space-y-4">
            <h1 className="text-4xl font-headline font-bold text-primary">{topic.title}</h1>
            <div className="h-1 w-20 bg-accent rounded-full" />
          </header>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
               Introduction
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {topic.introduction}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Key Concepts</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topic.keyConcepts.map((concept, i) => (
                <li key={i} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-border shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-foreground font-medium">{concept}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Syntax</h2>
            <div className="bg-slate-900 rounded-xl p-6 font-code text-white border border-slate-800 shadow-inner overflow-x-auto">
              <pre><code>{topic.syntax}</code></pre>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Example Code</h2>
              {relatedPractice && (
                <Link href={`/practice/${lang}/${relatedPractice.type}/${relatedPractice.id}`} className="flex items-center gap-2 text-primary font-medium hover:underline">
                  <PlayCircle className="w-5 h-5" />
                  Try Related Practice
                </Link>
              )}
            </div>
            <div className="bg-[#1E1E2E] rounded-xl p-6 font-code text-[#CDD6F4] border border-[#313244] shadow-2xl overflow-x-auto">
              <pre><code>{topic.exampleCode}</code></pre>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Code Explanation</h2>
            <div className="bg-white rounded-xl p-8 border border-border shadow-sm space-y-4">
              {topic.codeExplanation.map((line, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{line}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Navigation Buttons */}
          <footer className="pt-12 flex items-center justify-between border-t border-border">
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="rounded-full px-8 h-12 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </Button>
            
            {relatedPractice ? (
              <Link href={`/practice/${lang}/${relatedPractice.type}/${relatedPractice.id}`}>
                <Button variant="secondary" size="lg" className="rounded-full px-8 h-12">
                  Solve Practice Problem
                </Button>
              </Link>
            ) : (
              <Link href={`/practice/${lang}`}>
                <Button variant="secondary" size="lg" className="rounded-full px-8 h-12">
                  View Practice Zone
                </Button>
              </Link>
            )}

            <Button 
              variant="default" 
              size="lg" 
              onClick={handleNext}
              disabled={currentIndex === topics.length - 1}
              className="rounded-full px-8 h-12 flex items-center gap-2"
            >
              Next <ArrowRight className="w-4 h-4" />
            </Button>
          </footer>
        </div>
      </main>
    </div>
  );
}
