export interface User {
  name: string;
  email: string;
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
}

export interface Subject {
  id: number;
  name: string;
  questions: Question[];
}

export interface QuizState {
  currentQuestionIndex: number;
  answers: Record<number, number>;
  timeRemaining: number;
  isComplete: boolean;
}