export interface Quiz {
  id: number;
  uuid: string;
  topic: string;
  created_at: string;
  type: string;
  difficulty: number;
  question: string;
  options: string[];
  answer: string;
}

export interface CategoryStats {
  category: string;
  total: number;
  right: number;
  wrong: number;
  percentComplete: number;
  percentRight: number;
  percentWrong: number;
}

export interface QuizContextType {
  score: number;
  rightAnswered: string[];
  wrongAnswered: string[];
  availableQuizzes: Quiz[];
  categories: string[];

  // Session stats
  sessionRightAnswered: string[];
  sessionWrongAnswered: string[];

  // Overall stats (lifetime totals)
  overallTotalRight: number;
  overallTotalWrong: number;
  resetCount: number;

  answerQuestion: (uuid: string, isCorrect: boolean) => void;
  getQuizzesByCategory: (category: string) => Quiz[];
  getSessionStatsByCategory: () => CategoryStats[];
  getOverallStatsByCategory: () => CategoryStats[];
  resetSession: () => void;
}
