
'use client';

import { useState, useEffect } from 'react';
import { PracticeQuestion } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { intelligentErrorAssistance } from '@/ai/flows/intelligent-error-assistance';
import { executeCode } from '@/ai/flows/code-execution';
import { validateProblem } from '@/ai/flows/problem-validation';
import { Play, Send, Eye, Info, HelpCircle, Loader2, CheckCircle, XCircle, Terminal } from 'lucide-react';
import { Visualizer } from './Visualizer';
import { useProgress } from '@/lib/store';

export function IDE({ question, lang }: { question: PracticeQuestion, lang: string }) {
  const [code, setCode] = useState(question.initialCode || '');
  const [userInput, setUserInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [moreHelp, setMoreHelp] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showVisualizer, setShowVisualizer] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [executionSteps, setExecutionSteps] = useState<any[]>([]);
  const [validationResults, setValidationResults] = useState<any>(null);
  
  const { completePractice, attemptPractice } = useProgress();

  useEffect(() => {
    setCode(question.initialCode || '');
    setUserInput('');
    setOutput('');
    setError(null);
    setHint(null);
    setMoreHelp(null);
    setIsSubmitted(false);
    setExecutionSteps([]);
    setValidationResults(null);
  }, [question]);

  const handleRun = async () => {
    setLoading(true);
    setError(null);
    setOutput('');
    setHint(null);
    setMoreHelp(null);
    
    try {
      const result = await executeCode({
        language: (lang.charAt(0).toUpperCase() + lang.slice(1)) as any,
        code,
        userInput
      });
      
      setOutput(result.output);
      setError(result.error);
      setExecutionSteps(result.executionSteps);
      
      if (result.error) {
        setShowVisualizer(false);
      }
    } catch (e) {
      console.error('Code execution failed:', e);
      setError("System Error: Failed to execute code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setValidationResults(null);
    
    try {
      const cases = question.testCases || [];
      const result = await validateProblem({
        language: (lang.charAt(0).toUpperCase() + lang.slice(1)) as any,
        code,
        testCases: cases.map(c => ({ input: c.input, expectedOutput: c.output }))
      });
      
      setValidationResults(result);
      if (result.passed) {
        await completePractice(question.id, lang);
        setIsSubmitted(true);
      } else {
        await attemptPractice(question.id, lang);
      }
    } catch (e) {
      console.error('Solution validation failed:', e);
      setError("Validation Error: Failed to check solution.");
    } finally {
      setLoading(false);
    }
  };

  const fetchHint = async () => {
    if (!error) return;
    setLoading(true);
    try {
      const assistance = await intelligentErrorAssistance({
        language: (lang.charAt(0).toUpperCase() + lang.slice(1)) as any,
        userCode: code,
        errorMessage: error
      });
      setHint(assistance.beginnerExplanation);
      setMoreHelp(assistance.deeperGuidance);
    } catch (e) {
      console.error('Error assistance failed:', e);
      setHint("I'm having trouble analyzing this specific error. Check your syntax!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1600px] mx-auto">
      {/* Left: Problem */}
      <div className="space-y-6">
        <Card className="border-2 h-fit">
          <CardHeader>
            <CardTitle className="text-2xl">{question.title}</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-slate">
            <p className="text-lg leading-relaxed">{question.description}</p>
          </CardContent>
        </Card>

        {showVisualizer && executionSteps.length > 0 && (
          <Visualizer steps={executionSteps} />
        )}

        {validationResults && (
          <Card className={`border-2 ${validationResults.passed ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'}`}>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                {validationResults.passed ? (
                  <CheckCircle className="w-8 h-8 text-emerald-500" />
                ) : (
                  <XCircle className="w-8 h-8 text-rose-500" />
                )}
                <div>
                  <h3 className={`font-bold ${validationResults.passed ? 'text-emerald-900' : 'text-rose-900'}`}>
                    {validationResults.passed ? 'All Test Cases Passed!' : 'Some Test Cases Failed'}
                  </h3>
                  <p className={`${validationResults.passed ? 'text-emerald-700' : 'text-rose-700'} text-sm`}>
                    {validationResults.feedback}
                  </p>
                </div>
              </div>
              
              {!validationResults.passed && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-widest text-rose-400">Test Details</p>
                  {validationResults.results.map((res: any, i: number) => (
                    <div key={i} className="text-xs bg-white/50 p-2 rounded border border-rose-100 flex justify-between">
                      <span>Input: {res.input || 'None'}</span>
                      <span className={res.passed ? 'text-emerald-600' : 'text-rose-600'}>
                        {res.passed ? '✓' : '✗'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Right: Editor */}
      <div className="space-y-4">
        <Card className="border-2 overflow-hidden bg-[#1E1E1E] shadow-2xl">
          <div className="bg-[#2D2D2D] px-4 py-2 border-b border-white/10 flex justify-between items-center">
            <span className="text-xs font-bold text-white/50 uppercase tracking-widest">{lang} real environment</span>
            <div className="flex gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
          </div>
          <CardContent className="p-0">
            <Textarea 
              className="min-h-[400px] bg-transparent text-slate-100 font-code p-6 border-none focus-visible:ring-0 text-lg leading-relaxed resize-none"
              spellCheck={false}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Write your ${lang} code here...`}
            />
          </CardContent>
          
          <div className="p-4 bg-[#2D2D2D] border-t border-white/10 space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Program Input (stdin)</Label>
              <Input 
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="bg-white/5 border-white/10 text-white h-9 rounded-lg"
                placeholder="Enter values to be read by your program..."
              />
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Button onClick={handleRun} disabled={loading} className="bg-emerald-600 hover:bg-emerald-700 h-11 px-6 rounded-xl font-bold">
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Play className="w-4 h-4 mr-2" />} Run
              </Button>
              <Button onClick={handleSubmit} disabled={loading} variant="secondary" className="h-11 px-6 rounded-xl font-bold">
                <Send className="w-4 h-4 mr-2" /> Submit Solution
              </Button>
              <Button 
                onClick={() => setShowVisualizer(!showVisualizer)} 
                variant="outline" 
                disabled={executionSteps.length === 0}
                className="bg-transparent text-white border-white/20 hover:bg-white/10 h-11 px-6 rounded-xl font-bold"
              >
                <Eye className="w-4 h-4 mr-2" /> {showVisualizer ? 'Hide Visualizer' : 'Visualization'}
              </Button>
            </div>
          </div>
        </Card>

        {/* Output Area */}
        <Card className="border-2 min-h-[150px] bg-slate-900 text-slate-100 font-code overflow-hidden shadow-lg">
          <div className="bg-slate-800 px-4 py-1.5 flex items-center justify-between border-b border-white/5">
             <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
               <Terminal className="w-3 h-3" /> Console Output
             </div>
             {loading && <Loader2 className="w-3 h-3 animate-spin text-slate-500" />}
          </div>
          <CardContent className="p-4 whitespace-pre-wrap font-code">
            {output && <div className="text-emerald-400 animate-in fade-in duration-300">{output}</div>}
            {error && <div className="text-rose-400 font-bold animate-in slide-in-from-left-2 duration-300">{error}</div>}
            {!output && !error && !loading && <div className="text-slate-500 italic">No output. Run code to execute.</div>}
            {loading && !output && <div className="text-slate-500 animate-pulse italic">Executing program...</div>}
          </CardContent>
        </Card>

        {/* Error Assistant */}
        {error && (
          <div className="space-y-4 animate-in slide-in-from-bottom-4 fade-in duration-500">
            {!hint && (
              <Button onClick={fetchHint} disabled={loading} className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 font-bold shadow-lg">
                <Info className="w-4 h-4 mr-2" /> Explain This Error (AI Tutor)
              </Button>
            )}

            {hint && (
              <Card className="border-2 border-primary/20 bg-primary/5 shadow-inner">
                <CardHeader className="flex flex-row items-center gap-2 pb-2">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <HelpCircle className="w-5 h-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Tutor Assistance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="prose prose-slate">
                    <p className="font-medium text-slate-700 whitespace-pre-line leading-relaxed">{hint}</p>
                  </div>
                  {moreHelp && (
                    <div className="pt-4 border-t border-primary/10">
                      <h4 className="font-bold text-xs uppercase text-primary/60 mb-3 tracking-widest">Deeper Guidance</h4>
                      <p className="text-slate-600 whitespace-pre-line text-sm leading-relaxed">{moreHelp}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
