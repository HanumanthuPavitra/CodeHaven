
'use client';

import { TheoryTopic } from '@/lib/types';
import { cn } from '@/lib/utils';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

interface TheorySidebarProps {
  language: string;
  topics: TheoryTopic[];
  activeTopicId: string;
  completedTopicIds: string[];
}

export function TheorySidebar({ language, topics, activeTopicId, completedTopicIds }: TheorySidebarProps) {
  return (
    <div className="w-80 h-[calc(100vh-64px)] fixed left-0 top-16 bg-white border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{language} Knowledge Base</h2>
      </div>
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
        <div className="space-y-1">
          {topics.map((topic, index) => {
            const isActive = topic.id === activeTopicId;
            const isCompleted = completedTopicIds.includes(topic.id);
            
            return (
              <Link
                key={topic.id}
                href={`/courses/${language}/theory/${topic.id}`}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium group",
                  isActive 
                    ? "bg-primary text-white shadow-md" 
                    : "text-foreground hover:bg-muted"
                )}
              >
                <span className={cn(
                  "flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px]",
                  isActive ? "bg-white/20" : "bg-muted group-hover:bg-white"
                )}>
                  {index + 1}
                </span>
                <span className="flex-1 truncate">{topic.title}</span>
                {isCompleted && (
                  <CheckCircle2 className={cn("w-4 h-4", isActive ? "text-white" : "text-emerald-500")} />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
