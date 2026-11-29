
'use client';

import { useParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Target, Puzzle, Code, ChevronLeft } from 'lucide-react';

const modes = [
  {
    id: 'logic',
    name: 'Logic First Builder',
    desc: 'Focus on the algorithm and problem-solving steps before writing code.',
    icon: Target,
    color: 'bg-amber-500/10 text-amber-600'
  },
  {
    id: 'parsons',
    name: 'Parsons Problem',
    desc: 'Arrange code blocks or fill in the blanks to learn syntax and structure.',
    icon: Puzzle,
    color: 'bg-blue-500/10 text-blue-600'
  },
  {
    id: 'code',
    name: 'Code Practice',
    desc: 'Write and execute real code in our integrated development environment.',
    icon: Code,
    color: 'bg-emerald-500/10 text-emerald-600'
  }
];

export default function PracticeModeSelection() {
  const params = useParams();
  const lang = params.lang as string;

  return (
    <div className="min-h-screen pt-16 bg-muted/10">
      <Navbar />
      <main className="container mx-auto px-6 py-12">
        <header className="mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h1 className="text-4xl font-headline font-bold capitalize">Choose Mode - {lang}</h1>
            <p className="text-muted-foreground">Select how you want to approach learning {lang}.</p>
          </div>
          <Link href="/practice">
            <Button variant="outline" className="flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> Change Language
            </Button>
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {modes.map((mode) => (
            <Card key={mode.id} className="hover:shadow-xl transition-all duration-300 border-2 hover:border-primary group">
              <CardHeader className="text-center pt-8">
                <div className={`w-20 h-20 rounded-2xl ${mode.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  <mode.icon className="w-10 h-10" />
                </div>
                <CardTitle className="text-2xl mb-2">{mode.name}</CardTitle>
                <CardDescription className="text-base">{mode.desc}</CardDescription>
              </CardHeader>
              <CardContent className="pb-8">
                <Link href={`/practice/${lang}/${mode.id}`} className="w-full block">
                  <Button className="w-full h-12 rounded-xl" variant="secondary">
                    Select Mode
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
