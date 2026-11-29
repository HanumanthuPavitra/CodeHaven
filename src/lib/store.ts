
'use client';

import { useState, useEffect } from 'react';
import { UserProgress } from './types';
import { useUser, useFirestore } from '@/firebase';
import { 
  doc, 
  updateDoc, 
  increment, 
  arrayUnion, 
  collection, 
  addDoc, 
  serverTimestamp, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  limit,
  getDoc,
  setDoc
} from 'firebase/firestore';

const STORAGE_KEY = 'codecompanion_progress';

const initialProgress: UserProgress = {
  completedTopics: [],
  completedPractice: [],
  attemptedPractice: [],
  confidenceScore: 0,
  improvementScore: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(initialProgress);
  const { user } = useUser();
  const db = useFirestore();

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProgress({
          ...initialProgress,
          ...parsed,
        });
      } catch (e) {
        console.error('Failed to load progress:', e);
      }
    }
  }, []);

  const saveToLocal = (newProgress: UserProgress) => {
    setProgress(newProgress);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
    } catch (e) {
      console.error('Failed to save progress to localStorage:', e);
    }
  };

  const completeTopic = (topicId: string) => {
    if (progress.completedTopics.includes(topicId)) return;
    const newProgress = {
      ...progress,
      completedTopics: [...progress.completedTopics, topicId]
    };
    saveToLocal(newProgress);
    
    // Theory reading NO longer affects metrics per requirements.
    if (user) {
      const userRef = doc(db, 'users', user.uid);
      updateDoc(userRef, {
        completedTopics: arrayUnion(topicId)
      }).catch(console.error);
    }
  };

  const recordPracticeActivity = async (practiceId: string, languageId: string, status: 'completed' | 'attempted', isCorrect: boolean) => {
    if (!user) {
      // For guest users, still update local state for UI consistency
      if (status === 'completed' && !progress.completedPractice.includes(practiceId)) {
        saveToLocal({
          ...progress,
          completedPractice: [...progress.completedPractice, practiceId]
        });
      } else if (status === 'attempted' && !progress.attemptedPractice.includes(practiceId)) {
        saveToLocal({
          ...progress,
          attemptedPractice: [...progress.attemptedPractice, practiceId]
        });
      }
      return;
    }

    try {
      const solutionsRef = collection(db, 'users', user.uid, 'practiceSolutions');
      const userRef = doc(db, 'users', user.uid);

      // 1. Record the individual solution
      await addDoc(solutionsRef, {
        userId: user.uid,
        practiceProblemId: practiceId,
        languageId: languageId,
        status: status,
        correct: isCorrect,
        timestamp: new Date().toISOString(),
        createdAt: serverTimestamp()
      });

      // 2. Fetch all history to recalculate analytics
      const allSolutionsSnapshot = await getDocs(solutionsRef);
      const solutions = allSolutionsSnapshot.docs.map(d => d.data());
      const totalAttempts = solutions.length;
      const totalSolvedUnique = new Set(solutions.filter(s => s.status === 'completed').map(s => s.practiceProblemId)).size;
      
      // Confidence = (Solved / Attempts) * 100
      const confidence = Math.round((totalSolvedUnique / totalAttempts) * 100);

      // Improvement = Compare recent 5 vs previous 5
      const sortedSolutions = [...solutions].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      const recent = sortedSolutions.slice(0, 5);
      const previous = sortedSolutions.slice(5, 10);
      
      let improvement = 0;
      if (previous.length > 0) {
        const recentAccuracy = (recent.filter(s => s.status === 'completed').length / recent.length) * 100;
        const previousAccuracy = (previous.filter(s => s.status === 'completed').length / previous.length) * 100;
        improvement = Math.round(recentAccuracy - previousAccuracy);
      }

      // Streak Logic
      const userDoc = await getDoc(userRef);
      const userData = userDoc.data();
      let currentStreak = userData?.currentStreak || 0;
      let longestStreak = userData?.longestStreak || 0;
      const lastSolvedStr = userData?.lastSolvedDate;
      
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayStr = today.toISOString().split('T')[0];

      if (status === 'completed') {
        if (!lastSolvedStr) {
          currentStreak = 1;
        } else {
          const lastDate = new Date(lastSolvedStr);
          lastDate.setHours(0, 0, 0, 0);
          const diffDays = Math.round((today.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));

          if (diffDays === 1) {
            currentStreak += 1;
          } else if (diffDays > 1) {
            currentStreak = 1;
          }
          // if diffDays === 0, streak stays same
        }
        longestStreak = Math.max(longestStreak, currentStreak);
      }

      // 3. Update User Profile with dynamic values
      const updateData: any = {
        confidenceMeterScore: confidence,
        improvementMeterScore: improvement,
        totalAttempts: totalAttempts,
        totalSolved: totalSolvedUnique,
        currentStreak: currentStreak,
        longestStreak: longestStreak,
      };

      if (status === 'completed') {
        updateData.lastSolvedDate = todayStr;
        updateData.completedPractice = arrayUnion(practiceId);
      } else {
        updateData.attemptedPractice = arrayUnion(practiceId);
      }

      await updateDoc(userRef, updateData);

      // Sync local state for immediate UI feedback
      saveToLocal({
        ...progress,
        completedPractice: status === 'completed' ? Array.from(new Set([...progress.completedPractice, practiceId])) : progress.completedPractice,
        attemptedPractice: status === 'attempted' ? Array.from(new Set([...progress.attemptedPractice, practiceId])) : progress.attemptedPractice,
        confidenceScore: confidence,
        improvementScore: improvement
      });
    } catch (error) {
      console.error('Failed to record practice activity:', error);
      throw error;
    }
  };

  const attemptPractice = (practiceId: string, lang: string) => {
    return recordPracticeActivity(practiceId, lang, 'attempted', false);
  };

  const completePractice = (practiceId: string, lang: string) => {
    return recordPracticeActivity(practiceId, lang, 'completed', true);
  };

  return { progress, completeTopic, completePractice, attemptPractice };
}
