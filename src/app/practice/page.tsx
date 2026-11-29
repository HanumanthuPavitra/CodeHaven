
'use client';

import { Navbar } from '@/components/Navbar';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Code2, Braces, Terminal } from 'lucide-react';

const langs = [
  { 
    id: 'python', 
    name: 'Python', 
    icon: Code2, 
    desc: 'The best language for beginners to start their journey.' 
  },
  { 
    id: 'c', 
    name: 'C Language', 
    icon: Braces, 
    desc: 'Master fundamentals of memory and low-level logic.' 
  },
  { 
    id: 'java', 
    name: 'Java', 
    icon: Terminal, 
    desc: 'Build robust, object-oriented applications.' 
  },
];

export default function PracticeLanding() {
  return (
    <div className="min-h-screen pt-16 bg-muted/10">
      <Navbar />
      <main className="container mx-auto px-6 py-12">
        <header className="mb-16 text-center space-y-4">
          <h1 className="text-4xl font-headline font-bold">Select Language</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the language you want to practice. This will load specific challenges and the appropriate coding environment.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {langs.map((lang) => (
            <Card key={lang.id} className="hover:shadow-xl transition-all duration-300 border-2 hover:border-primary group">
              <CardHeader className="text-center pt-8">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300 group-hover:rotate-3">
                  <lang.icon className="w-10 h-10" />
                </div>
                <CardTitle className="text-2xl mb-2">{lang.name}</CardTitle>
                <CardDescription className="text-base">{lang.desc}</CardDescription>
              </CardHeader>
              <CardContent className="pb-8">
                <Link href={`/practice/${lang.id}`} className="w-full block">
                  <Button className="w-full h-12 rounded-xl" variant="default">
                    Start {lang.name} Practice
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
