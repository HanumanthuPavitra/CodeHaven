'use client';

import { Navbar } from '@/components/Navbar';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { BookText, Activity, Terminal, Code2, Coffee } from 'lucide-react';

const courses = [
  {
    id: 'python',
    name: 'Python',
    icon: Code2,
    desc: 'The best starting point for modern beginners.',
    color: 'border-blue-500',
  },
  {
    id: 'c',
    name: 'C Programming',
    icon: Terminal,
    desc: 'Master the fundamentals of memory and logic.',
    color: 'border-indigo-500',
  },
  {
    id: 'java',
    name: 'Java Programming',
    icon: Coffee,
    desc: 'Learn robust enterprise-grade object oriented code.',
    color: 'border-red-500',
  },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen pt-16 bg-muted/10">
      <Navbar />
      <main className="container mx-auto px-6 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-headline font-bold mb-4 text-foreground">Select Language</h1>
          <p className="text-muted-foreground text-lg">Choose a dedicated learning path. Each course is completely independent.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <Card key={course.id} className={`overflow-hidden border-t-4 ${course.color} hover:shadow-xl transition-all duration-300`}>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Course Module</span>
                  </div>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    {course.name}
                  </CardTitle>
                  <CardDescription>{course.desc}</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                  <Link href={`/courses/${course.id}/theory`} className="w-full">
                    <Button variant="default" className="w-full flex items-center gap-2 rounded-xl">
                      <BookText className="w-4 h-4" /> Theory
                    </Button>
                  </Link>
                  <Link href={`/practice/${course.id}`} className="w-full">
                    <Button variant="secondary" className="w-full flex items-center gap-2 rounded-xl">
                      <Activity className="w-4 h-4" /> Practice
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
