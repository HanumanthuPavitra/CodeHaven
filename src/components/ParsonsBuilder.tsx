
'use client';

import { useState, useEffect } from 'react';
import { PracticeQuestion } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle2, AlertCircle, GripVertical, Check, RefreshCcw } from 'lucide-react';
import { useProgress } from '@/lib/store';
import { useParams } from 'next/navigation';

/**
 * Robust Fisher-Yates Shuffle algorithm to ensure unbiased randomization.
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function ParsonsBuilder({ question }: { question: PracticeQuestion }) {
  const params = useParams();
  const lang = params.lang as string;
  const [blocks, setBlocks] = useState<string[]>([]);
  const [randomOptions, setRandomOptions] = useState<string[]>([]);
  const [fillValue, setFillValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'error'>('idle');
  const { completePractice, attemptPractice } = useProgress();

  useEffect(() => {
    // Shuffling on mount or when the question changes
    if (question.parsonsType === 'drag-drop' && question.shuffledBlocks) {
      let shuffled = shuffleArray(question.shuffledBlocks);
      const normalize = (s: string) => s.replace(/\s/g, '');
      const correctStr = question.solution ? normalize(question.solution) : normalize(question.shuffledBlocks.join(''));
      
      let attempts = 0;
      while (normalize(shuffled.join('')) === correctStr && attempts < 5 && shuffled.length > 1) {
        shuffled = shuffleArray(question.shuffledBlocks);
        attempts++;
      }
      setBlocks(shuffled);
    }
    
    if (question.parsonsType === 'fill-blank' && question.options) {
      setRandomOptions(shuffleArray(question.options));
    }

    setFillValue('');
    setStatus('idle');
  }, [question]);

  const handleDragDropCheck = async () => {
    const normalize = (s: string) => s.replace(/\s/g, '');
    const userSolution = normalize(blocks.join(''));
    const correctSolution = question.solution ? normalize(question.solution) : normalize((question.shuffledBlocks || []).join(''));

    try {
      if (userSolution === correctSolution) {
        setStatus('correct');
        await completePractice(question.id, lang);
      } else {
        setStatus('error');
        await attemptPractice(question.id, lang);
      }
    } catch (error) {
      console.error('Failed to record Parsons drag-drop practice activity:', error);
    }
  };

  const handleFillBlankCheck = async () => {
    try {
      if (fillValue === question.solution) {
        setStatus('correct');
        await completePractice(question.id, lang);
      } else {
        setStatus('error');
        await attemptPractice(question.id, lang);
      }
    } catch (error) {
      console.error('Failed to record Parsons fill-blank practice activity:', error);
    }
  };

  const moveBlock = (from: number, to: number) => {
    const newBlocks = [...blocks];
    const [item] = newBlocks.splice(from, 1);
    newBlocks.splice(to, 0, item);
    setBlocks(newBlocks);
  };

  const reset = () => {
    if (question.parsonsType === 'drag-drop' && question.shuffledBlocks) {
      setBlocks(shuffleArray(question.shuffledBlocks));
    }
    if (question.parsonsType === 'fill-blank' && question.options) {
      setRandomOptions(shuffleArray(question.options));
    }
    setStatus('idle');
    setFillValue('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1200px] mx-auto">
      {/* Left: Problem */}
      <Card className="border-2 h-fit">
        <CardHeader>
          <div className="flex justify-between items-start mb-2">
            <Badge variant="secondary" className="uppercase tracking-widest text-[10px]">
              {question.parsonsType === 'fill-blank' ? 'Fill in the Blank' : 'Drag & Drop'}
            </Badge>
          </div>
          <CardTitle className="text-2xl">{question.title}</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-slate">
          <p className="text-lg leading-relaxed">{question.description}</p>
        </CardContent>
      </Card>

      {/* Right: Workspace */}
      <div className="space-y-6">
        <div className="flex justify-end">
            <Button variant="ghost" size="sm" onClick={reset} className="text-muted-foreground hover:text-primary gap-2">
                <RefreshCcw className="w-4 h-4" /> Reset / Reshuffle
            </Button>
        </div>

        {question.parsonsType === 'fill-blank' ? (
          <Card className="border-2 overflow-hidden shadow-lg">
            <CardHeader className="bg-slate-50 border-b">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">Workspace</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="bg-slate-900 rounded-xl p-8 font-code text-xl text-white shadow-inner flex items-center flex-wrap gap-4">
                {question.initialCode?.split('__').map((part, i, arr) => (
                  <div key={i} className="flex items-center gap-4">
                    <span>{part}</span>
                    {i < arr.length - 1 && (
                      <div className="w-32">
                        <Select onValueChange={setFillValue} value={fillValue}>
                          <SelectTrigger className="bg-slate-800 border-slate-700 text-emerald-400 font-bold h-10">
                            <SelectValue placeholder="..." />
                          </SelectTrigger>
                          <SelectContent>
                            {randomOptions.map(opt => (
                              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <Button 
                className="w-full h-14 rounded-2xl text-lg font-bold" 
                onClick={handleFillBlankCheck}
                disabled={!fillValue}
              >
                Check Answer
              </Button>

              {status === 'correct' && (
                <div className="p-6 bg-emerald-50 border-2 border-emerald-200 rounded-2xl flex items-center gap-4 animate-in zoom-in-95 duration-300">
                  <div className="bg-emerald-500 text-white p-2 rounded-full">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-900 text-xl">Excellent!</h4>
                    <p className="text-emerald-700">You've selected the correct option.</p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="p-6 bg-rose-50 border-2 border-rose-200 rounded-2xl flex items-center gap-4 animate-in shake duration-300">
                  <AlertCircle className="w-8 h-8 text-rose-500" />
                  <div>
                    <h4 className="font-bold text-rose-900 text-xl">Oops!</h4>
                    <p className="text-rose-700">That's not quite right. Try another option.</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <Card className="border-2 overflow-hidden shadow-lg">
            <CardHeader className="bg-slate-50 border-b">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">Arrange the Blocks</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-3">
                {blocks.map((block, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-4 p-4 bg-white border-2 border-slate-200 rounded-xl cursor-move hover:border-primary hover:bg-slate-50 transition-all group"
                  >
                    <GripVertical className="w-5 h-5 text-slate-300 group-hover:text-primary" />
                    <code className="text-lg font-bold text-slate-700">{block}</code>
                    <div className="ml-auto flex gap-1">
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => moveBlock(idx, Math.max(0, idx - 1))}>↑</Button>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => moveBlock(idx, Math.min(blocks.length - 1, idx + 1))}>↓</Button>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button className="w-full h-14 rounded-2xl text-lg font-bold" onClick={handleDragDropCheck}>
                Check Arrangement
              </Button>

              {status === 'correct' && (
                <div className="p-6 bg-emerald-50 border-2 border-emerald-200 rounded-2xl flex items-center gap-4 animate-in zoom-in-95 duration-300">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                  <div>
                    <h4 className="font-bold text-emerald-900 text-xl">Correct Order!</h4>
                    <p className="text-emerald-700">Your logic and structure are spot on.</p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="p-6 bg-rose-50 border-2 border-rose-200 rounded-2xl flex items-center gap-4 animate-in shake duration-300">
                  <AlertCircle className="w-8 h-8 text-rose-500" />
                  <div>
                    <h4 className="font-bold text-rose-900 text-xl">Incorrect Order</h4>
                    <p className="text-rose-700">Try rearranging the blocks to fix the logic sequence.</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
