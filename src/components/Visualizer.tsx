'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, SkipForward, RotateCcw, Box, ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Variable {
  name: string;
  value: string | number | boolean;
  address: string;
}

interface Step {
  code: string;
  line: number;
  variables: Variable[];
}

export function Visualizer({ steps }: { steps: Step[] }) {
  const [currentStep, setCurrentStep] = useState(0);

  // Reset when new steps arrive
  useEffect(() => {
    setCurrentStep(0);
  }, [steps]);

  if (!steps || steps.length === 0) return null;

  const step = steps[currentStep];

  return (
    <Card className="border-2 shadow-xl bg-slate-50 overflow-hidden animate-in fade-in zoom-in-95 duration-500">
      <CardHeader className="bg-white border-b flex flex-row items-center justify-between px-6 py-4">
        <CardTitle className="text-xl flex items-center gap-2">
          <Box className="w-5 h-5 text-primary" /> Execution Flow
        </CardTitle>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setCurrentStep(0)}
            disabled={currentStep === 0}
            className="h-8 w-8 p-0"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
            disabled={currentStep === 0}
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button 
            variant="default" 
            size="sm"
            onClick={() => setCurrentStep(prev => Math.min(steps.length - 1, prev + 1))}
            disabled={currentStep === steps.length - 1}
            className="h-8 px-3 flex items-center gap-2"
          >
            Next <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0 flex flex-col md:flex-row h-[400px]">
        {/* Code Highlight Area */}
        <div className="flex-1 bg-slate-900 text-slate-100 p-6 font-code overflow-y-auto">
          {steps.map((s, i) => (
            <div 
              key={i} 
              className={cn(
                "px-2 py-1 rounded transition-all flex gap-4 border-l-4",
                i === currentStep 
                  ? "bg-primary/30 border-primary scale-[1.02]" 
                  : "opacity-40 border-transparent"
              )}
            >
              <span className="text-slate-500 w-4 text-right text-xs">{s.line || i + 1}</span>
              <code className="text-sm">{s.code}</code>
            </div>
          ))}
        </div>

        {/* Memory Blocks */}
        <div className="w-full md:w-80 bg-white p-6 border-l border-border overflow-y-auto">
          <h3 className="text-[10px] font-bold text-muted-foreground uppercase mb-6 tracking-widest">Memory & Variables</h3>
          <div className="space-y-4">
            {step.variables.length === 0 && (
              <p className="text-sm text-muted-foreground italic text-center py-8">No variables in scope yet...</p>
            )}
            {step.variables.map((v, i) => (
              <div 
                key={`${v.name}-${v.address}`} 
                className="group animate-in slide-in-from-right-4 fade-in duration-300"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-mono text-slate-400 bg-slate-50 px-1 rounded">{v.address}</span>
                  <span className="text-xs font-bold text-primary">{v.name}</span>
                </div>
                <div className="bg-primary/5 border-2 border-primary/20 rounded-lg p-3 flex items-center justify-center text-lg font-bold text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                  {String(v.value)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
      <div className="bg-white px-6 py-2 border-t text-[10px] text-muted-foreground flex justify-between items-center font-bold uppercase tracking-widest">
        <span>Step {currentStep + 1} of {steps.length}</span>
        <div className="h-1 w-24 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300" 
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }} 
          />
        </div>
      </div>
    </Card>
  );
}
