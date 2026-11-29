
'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { pythonTopics } from '@/lib/data/python';
import { cTopics } from '@/lib/data/c';
import { javaTopics } from '@/lib/data/java';

export default function TheoryRedirect() {
  const router = useRouter();
  const params = useParams();
  const lang = params.lang as string;

  useEffect(() => {
    let firstId = '';
    if (lang === 'python') firstId = pythonTopics[0].id;
    if (lang === 'c') firstId = cTopics[0].id;
    if (lang === 'java') firstId = javaTopics[0].id;

    if (firstId) {
      router.replace(`/courses/${lang}/theory/${firstId}`);
    }
  }, [lang, router]);

  return <div className="h-screen w-screen flex items-center justify-center bg-background">Loading course...</div>;
}
