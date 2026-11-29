
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, Target, Cpu, Terminal, ArrowRight, Code2, Braces, Binary } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen pt-16">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0 opacity-10">
          <Image 
            src="https://picsum.photos/seed/codecompanion-editor/1200/600"
            alt="Programming Environment"
            fill
            className="object-cover"
            data-ai-hint="code editor"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold animate-bounce">
              <Binary className="w-4 h-4" /> 
              <span>Modern Programming Education</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-extrabold leading-tight">
              Master Code <br />
              <span className="text-primary">Without Stress</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl">
              The intelligent coding tutor for early semester students. Build your logic first, then master Python, C, and Java with real-time visualization.
            </p>
            <div className="flex gap-4">
              <Link href="/courses">
                <Button size="lg" className="rounded-full px-8 h-14 text-lg">
                  Start Learning <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <Link href="/practice">
                <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg">
                  Practice Zone
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex-1 hidden md:block">
             <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <Card className="relative border-2 border-primary/20 shadow-2xl overflow-hidden rounded-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="bg-[#1E1E2E] p-8 flex flex-col gap-6">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500" />
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                    <div className="space-y-4 font-code text-sm">
                      <p className="text-slate-500">// Logical Step: Iterate and Calculate</p>
                      <p className="text-blue-400">for <span className="text-pink-400">i</span> in <span className="text-pink-400">range</span>(10):</p>
                      <p className="pl-4 text-emerald-400">result = i * 2</p>
                      <p className="pl-4 text-emerald-400">print(f"Current value: &#123;result&#125;")</p>
                    </div>
                  </div>
                </Card>
             </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-headline font-bold">Intelligent Learning Tools</h2>
            <p className="text-muted-foreground text-lg">We've built specialized tools to help you cross the bridge from logic to implementation.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Structured Theory", desc: "Language-specific paths for Python, C, and Java that never mix.", icon: BookOpen },
              { title: "Logic First", desc: "Validate your algorithms in plain language before writing syntax.", icon: Target },
              { title: "Visual Execution", desc: "Real-time memory visualization to understand pointers and variables.", icon: Cpu },
              { title: "Code Console", desc: "A robust IDE with real compiler execution and error assistance.", icon: Terminal },
            ].map((f, i) => (
              <Card key={i} className="border-2 shadow-none hover:shadow-xl hover:border-primary/20 transition-all group">
                <CardContent className="pt-8 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <f.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold">{f.title}</h3>
                  <p className="text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
