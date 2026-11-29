'use client';

import { Navbar } from '@/components/Navbar';
import { useProgress } from '@/lib/store';
import { useUser, useDoc, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection, query, orderBy, limit } from 'firebase/firestore';
import { Progress } from '@/components/ui/progress';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Trophy, Target, Zap, BookOpen, CheckCircle, Loader2, LogIn, History, TrendingUp, TrendingDown, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useMemo } from 'react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const { progress } = useProgress();
  
  const profileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(db, 'users', user.uid);
  }, [user, db]);
  
  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

  const historyQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(db, 'users', user.uid, 'practiceSolutions'),
      orderBy('timestamp', 'desc'),
      limit(10)
    );
  }, [user, db]);

  const { data: history, isLoading: isHistoryLoading } = useCollection(historyQuery);

  const firstName = useMemo(() => {
    const name = profile?.username || user?.displayName || 'Student';
    return name.split(' ')[0];
  }, [profile, user]);

  if (isUserLoading || (user && isProfileLoading)) {
    return (
      <div className="min-h-screen pt-16 bg-[#F3F1F6] flex items-center justify-center">
        <Navbar />
        <Loader2 className="animate-spin h-8 w-8 text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen pt-16 bg-[#F3F1F6]">
        <Navbar />
        <main className="container mx-auto px-6 py-24 text-center">
          <Card className="max-w-md mx-auto p-12 space-y-6 rounded-3xl border-2">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
              <LogIn className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-3xl font-headline font-bold">Sign In Required</h1>
            <p className="text-muted-foreground">Log in to track your performance, calculate your real-time analytics, and build your practice streak.</p>
            <Link href="/login" className="block">
              <Button size="lg" className="w-full rounded-xl h-12">Login to CodeHaven</Button>
            </Link>
          </Card>
        </main>
      </div>
    );
  }

  const confidenceScore = profile?.confidenceMeterScore ?? 0;
  const improvementScore = profile?.improvementMeterScore ?? 0;
  const currentStreak = profile?.currentStreak ?? 0;
  const longestStreak = profile?.longestStreak ?? 0;
  const totalAttempts = profile?.totalAttempts ?? 0;
  const totalSolved = profile?.totalSolved ?? 0;

  return (
    <div className="min-h-screen pt-16 bg-[#F3F1F6]">
      <Navbar />
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <header className="flex flex-col md:flex-row items-center gap-8 bg-white p-8 rounded-3xl border shadow-sm">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-5xl font-bold border-4 border-white shadow-lg relative">
              {firstName.charAt(0)}
              <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-md flex items-center gap-1 border">
                <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                <span className="text-sm font-bold">{currentStreak}</span>
              </div>
            </div>
            <div className="text-center md:text-left space-y-2 flex-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-headline font-bold">Hello, {firstName}!</h1>
                  <p className="text-muted-foreground text-lg">{user.email}</p>
                </div>
                <div className="flex gap-4">
                  <div className="bg-orange-50 px-4 py-2 rounded-xl border border-orange-100 text-center">
                    <div className="text-xs font-bold text-orange-600 uppercase">Streak</div>
                    <div className="text-2xl font-bold text-orange-700">{currentStreak} Days</div>
                  </div>
                  <div className="bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 text-center">
                    <div className="text-xs font-bold text-emerald-600 uppercase">Solved</div>
                    <div className="text-2xl font-bold text-emerald-700">{totalSolved}</div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Analytics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Confidence Meter */}
            <Card className="border-2 rounded-3xl overflow-hidden hover:shadow-lg transition-shadow bg-white">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500" /> Confidence Meter
                </CardTitle>
                <CardDescription>Accuracy based on {totalAttempts} total attempts</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <span className="text-5xl font-bold text-primary">{confidenceScore}%</span>
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Solving Consistency</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-muted-foreground uppercase">Target</div>
                    <div className="text-lg font-bold">100%</div>
                  </div>
                </div>
                <Progress value={confidenceScore} className="h-4" />
                <div className="flex justify-between text-xs font-medium text-slate-500">
                  <span>Attempts: {totalAttempts}</span>
                  <span>Correct: {totalSolved}</span>
                </div>
              </CardContent>
            </Card>

            {/* Improvement Meter */}
            <Card className="border-2 rounded-3xl overflow-hidden hover:shadow-lg transition-shadow bg-white">
              <CardHeader className="bg-accent/5">
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-accent" /> Improvement Meter
                </CardTitle>
                <CardDescription>Recent performance vs. historical average</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "text-5xl font-bold",
                        improvementScore >= 0 ? "text-emerald-600" : "text-rose-600"
                      )}>
                        {improvementScore > 0 ? `+${improvementScore}` : improvementScore}%
                      </span>
                      {improvementScore >= 0 ? (
                        <TrendingUp className="w-8 h-8 text-emerald-500" />
                      ) : (
                        <TrendingDown className="w-8 h-8 text-rose-500" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Growth Indicator</p>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-sm text-slate-600">
                  {improvementScore > 0 
                    ? "Your recent accuracy is trending upwards! You are mastering concepts more quickly." 
                    : improvementScore < 0 
                    ? "Recent performance is slightly lower. Consider revisiting some theory topics."
                    : "Stable performance. Keep solving more problems to see growth metrics."}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Practice History & Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="rounded-3xl border shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <History className="w-5 h-5 text-primary" /> Practice History
                    </CardTitle>
                    <CardDescription>Your last 10 activities</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-widest border-b">
                          <th className="px-6 py-4 text-left">Date</th>
                          <th className="px-6 py-4 text-left">Problem ID</th>
                          <th className="px-6 py-4 text-left">Language</th>
                          <th className="px-6 py-4 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {isHistoryLoading ? (
                          <tr><td colSpan={4} className="p-12 text-center"><Loader2 className="animate-spin inline-block mr-2" /> Loading history...</td></tr>
                        ) : history && history.length > 0 ? (
                          history.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                              <td className="px-6 py-4 text-slate-500">
                                {format(new Date(item.timestamp), 'MMM dd, HH:mm')}
                              </td>
                              <td className="px-6 py-4 font-bold text-slate-700">{item.practiceProblemId}</td>
                              <td className="px-6 py-4">
                                <span className="capitalize px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-600 border">
                                  {item.languageId}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                {item.status === 'completed' ? (
                                  <span className="text-emerald-600 font-bold flex items-center justify-end gap-1">
                                    <CheckCircle className="w-4 h-4" /> Correct
                                  </span>
                                ) : (
                                  <span className="text-amber-600 font-bold">Attempted</span>
                                )}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr><td colSpan={4} className="p-12 text-center text-muted-foreground">No practice history yet. Start solving problems!</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="rounded-3xl border shadow-sm bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-5 h-5" /> Best Streak
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center pb-8">
                  <div className="text-6xl font-black mb-2">{longestStreak}</div>
                  <p className="text-primary-foreground/80 font-bold uppercase text-xs">Consecutive Days</p>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border shadow-sm">
                <CardHeader>
                  <CardTitle>Language Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {['python', 'c', 'java'].map((lang) => {
                    const langSolved = history?.filter(h => h.languageId === lang && h.status === 'completed').length || 0;
                    const langTotal = history?.filter(h => h.languageId === lang).length || 0;
                    const score = langTotal > 0 ? Math.round((langSolved / langTotal) * 100) : 0;
                    
                    return (
                      <div key={lang} className="space-y-2">
                        <div className="flex justify-between text-sm font-bold">
                          <span className="capitalize">{lang}</span>
                          <span>{score}%</span>
                        </div>
                        <Progress value={score} className="h-2" />
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
