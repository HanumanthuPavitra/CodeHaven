
'use client';

import { useState, useEffect } from 'react';
import { PracticeQuestion } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { logicGuidedProblemSolving } from '@/ai/flows/logic-guided-problem-solving';
import { CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { useProgress } from '@/lib/store';
import { useParams } from 'next/navigation';

export function LogicBuilder({ question }: { question: PracticeQuestion }) {
  const params = useParams();
  const lang = params.lang as string;
  const [logic, setLogic] = useState('');
  const [status, setStatus] = useState<'idle' | 'checking' | 'correct' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const { completePractice, attemptPractice } = useProgress();

  useEffect(() => {
    setLogic('');
    setStatus('idle');
    setFeedback('');
  }, [question]);

  const handleCheck = async () => {
    if (!logic.trim()) return;
    setStatus('checking');
    try {
      const result = await logicGuidedProblemSolving({
        problemStatement: question.description,
        userLogic: logic
      });

      if (result.isCorrect) {
        setStatus('correct');
        await completePractice(question.id, lang);
      } else {
        setStatus('error');
        await attemptPractice(question.id, lang);
      }
      setFeedback(result.feedback);
    } catch (e) {
      console.error('Logic evaluation failed:', e);
      setStatus('error');
      setFeedback("Sorry, I couldn't evaluate that right now. Please try again.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1200px] mx-auto">
      {/* Left Side: Problem Statement */}
      <Card className="border-2 shadow-sm h-fit">
        <CardHeader>
          <div className="flex items-center gap-2 text-primary mb-2">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Logic Challenge</span>
          </div>
          <CardTitle className="text-2xl">{question.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-muted-foreground p-6 bg-slate-50 rounded-2xl border border-slate-100 leading-relaxed text-lg">
            {question.description}
          </div>
        </CardContent>
      </Card>

      {/* Right Side: Workspace */}
      <div className="space-y-6">
        <Card className="border-2 shadow-lg overflow-hidden">
          <CardHeader className="bg-slate-50 border-b">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">Your Logical Steps</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Textarea 
              placeholder="Explain how you would solve this step-by-step. No code is needed, just clear logic..."
              className="min-h-[300px] text-lg p-8 font-body border-none focus-visible:ring-0 resize-none leading-relaxed"
              value={logic}
              onChange={(e) => setLogic(e.target.value)}
              disabled={status === 'checking'}
            />
          </CardContent>
          <CardFooter className="p-6 bg-slate-50 border-t flex flex-col items-stretch gap-4">
            <Button 
              className="h-14 text-lg font-bold rounded-2xl shadow-md transition-all hover:shadow-lg active:scale-95" 
              onClick={handleCheck}
              disabled={status === 'checking' || !logic.trim()}
            >
              {status === 'checking' ? <><Loader2 className="mr-2 animate-spin" /> Evaluating Logic...</> : 'Check My Logic'}
            </Button>

            {status === 'correct' && (
              <div className="p-6 bg-emerald-50 border-2 border-emerald-200 rounded-2xl space-y-3 animate-in fade-in zoom-in-95 duration-500 shadow-sm">
                <div className="flex items-center gap-3 text-emerald-700 font-bold text-2xl">
                  <CheckCircle2 className="w-8 h-8" /> Logic is Correct!
                </div>
                <p className="text-emerald-800 leading-relaxed text-lg">{feedback}</p>
              </div>
            )}

            {status === 'error' && (
              <div className="p-6 bg-amber-50 border-2 border-amber-200 rounded-2xl space-y-3 animate-in fade-in zoom-in-95 duration-500 shadow-sm">
                <div className="flex items-center gap-3 text-amber-700 font-bold text-2xl">
                  <AlertCircle className="w-8 h-8" /> Let's Refine Your Logic
                </div>
                <p className="text-amber-800 leading-relaxed text-lg">{feedback}</p>
              </div>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
