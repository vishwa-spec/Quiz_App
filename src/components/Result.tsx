import React, { useRef } from 'react';
import { User, Subject } from '../types';
import { Printer, Trophy, XCircle, RefreshCw, Clock } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';
import { calculateQuizResults, formatTime } from '../utils/quizCalculations';
import Footer from './Footer';

interface ResultProps {
  user: User;
  subjects: Subject[];
  answers: Record<number, number>;
  timeSpent: number;
  onRetake: () => void;
}

export default function Result({ user, subjects, answers, timeSpent, onRetake }: ResultProps) {
  const printRef = useRef<HTMLDivElement>(null);
  
  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    content: () => printRef.current,
    pageStyle: `
      @page {
        size: A4;
        margin: 20mm;
      }
    `,
  });

  const {
    totalQuestions,
    correctAnswers,
    wrongAnswers,
    skippedQuestions,
    score,
    isPassed
  } = calculateQuizResults(subjects, answers);

  return (
    <div className="quiz-background min-h-screen p-4 pb-16">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-8">
          <div ref={printRef}>
            <div className="text-center mb-8">
              <div className="mb-4">
                {isPassed ? (
                  <Trophy className="mx-auto text-yellow-500" size={48} />
                ) : (
                  <XCircle className="mx-auto text-red-500" size={48} />
                )}
              </div>
              <h2 className="text-2xl font-bold mb-2">
                {isPassed ? 'Congratulations!' : 'Better Luck Next Time!'}
              </h2>
              <p className="text-gray-600">
                {isPassed ? 'You have passed the test!' : 'You have not passed the test.'}
              </p>
            </div>

            <div className="border-t border-b border-gray-200 py-6 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm text-gray-500">Name</h3>
                  <p className="font-medium">{user.name}</p>
                </div>
                <div>
                  <h3 className="text-sm text-gray-500">Email</h3>
                  <p className="font-medium">{user.email}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm text-gray-500 mb-1">Score</h3>
                <p className="text-3xl font-bold text-indigo-600">{score}/100</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm text-gray-500 mb-1">Time Taken</h3>
                <div className="flex items-center space-x-2">
                  <Clock size={20} className="text-indigo-600" />
                  <p className="text-3xl font-bold text-indigo-600">{formatTime(timeSpent)}</p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-medium mb-4">Detailed Results</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span>Total Questions</span>
                  <span>{totalQuestions}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Correct Answers</span>
                  <span className="text-green-600">{correctAnswers}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Wrong Answers</span>
                  <span className="text-red-600">{wrongAnswers}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Skipped Questions</span>
                  <span className="text-yellow-600">{skippedQuestions}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              <Printer size={22} />
              <span>Print Result</span>
            </button>
            <button
              onClick={onRetake}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <RefreshCw size={20} />
              <span>Retake Quiz</span>
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}