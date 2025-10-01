import React, {createContext, useState, useContext, useEffect, ReactNode} from 'react';
import {Quiz, QuizContextType, CategoryStats} from '../types';
import quizzesData from '../data/quizzes.json';

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider = ({children}: {children: ReactNode}) => {
  // Session data (current session only - these are the UUIDs to filter out)
  const [sessionRightAnswered, setSessionRightAnswered] = useState<string[]>([]);
  const [sessionWrongAnswered, setSessionWrongAnswered] = useState<string[]>([]);

  // Overall stats (lifetime totals - just numbers, not UUIDs)
  const [overallTotalRight, setOverallTotalRight] = useState<number>(0);
  const [overallTotalWrong, setOverallTotalWrong] = useState<number>(0);
  const [resetCount, setResetCount] = useState<number>(0);

  const [availableQuizzes, setAvailableQuizzes] = useState<Quiz[]>(quizzesData as Quiz[]);
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    // Extract unique categories from quizzes
    const uniqueCategories = Array.from(
      new Set(quizzesData.map((quiz: Quiz) => quiz.topic))
    ).sort();
    setCategories(uniqueCategories);
  }, []);

  useEffect(() => {
    // Filter out answered questions (only from current session)
    const answeredUuids = [...sessionRightAnswered, ...sessionWrongAnswered];
    const filtered = (quizzesData as Quiz[]).filter(
      quiz => !answeredUuids.includes(quiz.uuid)
    );
    setAvailableQuizzes(filtered);
  }, [sessionRightAnswered, sessionWrongAnswered]);

  const answerQuestion = (uuid: string, isCorrect: boolean) => {
    if (isCorrect) {
      setSessionRightAnswered(prev => [...prev, uuid]);
    } else {
      setSessionWrongAnswered(prev => [...prev, uuid]);
    }
  };

  const getQuizzesByCategory = (category: string): Quiz[] => {
    return availableQuizzes.filter(quiz => quiz.topic === category);
  };

  const calculateCategoryStats = (rightUuids: string[], wrongUuids: string[]): CategoryStats[] => {
    const stats: Record<string, CategoryStats> = {};

    categories.forEach(category => {
      const categoryQuizzes = (quizzesData as Quiz[]).filter(q => q.topic === category);
      const total = categoryQuizzes.length;
      const right = categoryQuizzes.filter(q => rightUuids.includes(q.uuid)).length;
      const wrong = categoryQuizzes.filter(q => wrongUuids.includes(q.uuid)).length;
      const answered = right + wrong;

      stats[category] = {
        category,
        total,
        right,
        wrong,
        percentComplete: total > 0 ? Math.round((answered / total) * 100) : 0,
        percentRight: answered > 0 ? Math.round((right / answered) * 100) : 0,
        percentWrong: answered > 0 ? Math.round((wrong / answered) * 100) : 0,
      };
    });

    return Object.values(stats).filter(s => s.right > 0 || s.wrong > 0);
  };

  const getSessionStatsByCategory = (): CategoryStats[] => {
    return calculateCategoryStats(sessionRightAnswered, sessionWrongAnswered);
  };

  const getOverallStatsByCategory = (): CategoryStats[] => {
    // For overall stats, we only have current session data
    // (since we don't track individual question UUIDs for historical data)
    return calculateCategoryStats(sessionRightAnswered, sessionWrongAnswered);
  };

  const resetSession = () => {
    // Add session totals to overall totals
    setOverallTotalRight(prev => prev + sessionRightAnswered.length);
    setOverallTotalWrong(prev => prev + sessionWrongAnswered.length);
    setResetCount(prev => prev + 1);

    // Clear session - this makes all questions available again
    setSessionRightAnswered([]);
    setSessionWrongAnswered([]);
  };

  const score = sessionRightAnswered.length;

  return (
    <QuizContext.Provider
      value={{
        score,
        rightAnswered: sessionRightAnswered,
        wrongAnswered: sessionWrongAnswered,
        availableQuizzes,
        categories,
        sessionRightAnswered,
        sessionWrongAnswered,
        overallTotalRight,
        overallTotalWrong,
        resetCount,
        answerQuestion,
        getQuizzesByCategory,
        getSessionStatsByCategory,
        getOverallStatsByCategory,
        resetSession,
      }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within QuizProvider');
  }
  return context;
};
