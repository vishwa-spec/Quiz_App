import React, { useState, useEffect } from 'react';
import { Subject, QuizState } from '../types';
import { Clock, ChevronLeft, ChevronRight, SkipForward } from 'lucide-react';
import Footer from './Footer';

interface QuizProps {
  subjects: Subject[];
  userName: string;
  onComplete: (answers: Record<number, number>, timeSpent: number) => void;
}

export default function Quiz({ subjects, userName, onComplete }: QuizProps) {
  const [state, setState] = useState<QuizState>({
    currentQuestionIndex: 0,
    answers: {},
    timeRemaining: 3600, // 1 hour in seconds
    isComplete: false,
  });

  const allQuestions = subjects.flatMap(subject => 
    subject.questions.map(q => ({ ...q, subject: subject.name }))
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setState(prev => {
        const newTimeRemaining = prev.timeRemaining - 1;
        if (newTimeRemaining <= 0) {
          clearInterval(timer);
          handleSubmit();
        }
        return {
          ...prev,
          timeRemaining: newTimeRemaining,
          isComplete: newTimeRemaining <= 0,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (answer: number) => {
    setState(prev => ({
      ...prev,
      answers: {
        ...prev.answers,
        [state.currentQuestionIndex]: answer,
      },
    }));
  };

  const handlePrevious = () => {
    setState(prev => ({
      ...prev,
      currentQuestionIndex: Math.max(0, prev.currentQuestionIndex - 1),
    }));
  };

  const handleNext = () => {
    setState(prev => ({
      ...prev,
      currentQuestionIndex: Math.min(allQuestions.length - 1, prev.currentQuestionIndex + 1),
    }));
  };

  const handleSkip = () => {
    handleNext();
  };

  const handleSubmit = () => {
    const timeSpent = 3600 - state.timeRemaining;
    onComplete(state.answers, timeSpent);
  };

  const currentQuestion = allQuestions[state.currentQuestionIndex];

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="quiz-background min-h-screen p-4 pb-16">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">{userName}</h2>
              <p className="text-gray-600">{currentQuestion.subject}</p>
            </div>
            <div className="flex items-center space-x-2 text-indigo-600">
              <Clock size={20} />
              <span className="font-mono">{formatTime(state.timeRemaining)}</span>
            </div>
          </div>

          <div className="mb-8">
            <div className="mb-4">
              <span className="text-sm text-gray-500">
                Question {state.currentQuestionIndex + 1} of {allQuestions.length}
              </span>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((state.currentQuestionIndex + 1) / allQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>
            <h3 className="text-lg font-medium mb-4">{currentQuestion.question}</h3>
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => (
                <div
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                    state.answers[state.currentQuestionIndex] === idx
                      ? 'border-indigo-600 bg-indigo-50/90'
                      : 'border-gray-200 hover:border-indigo-300 bg-white/80'
                  }`}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={state.currentQuestionIndex === 0}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-50"
            >
              <ChevronLeft size={20} />
              <span>Previous</span>
            </button>

            <div className="flex space-x-3">
              <button
                onClick={handleSkip}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100"
              >
                <SkipForward size={20} />
                <span>Skip</span>
              </button>
              
              {state.currentQuestionIndex === allQuestions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Submit
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100"
                >
                  <span>Next</span>
                  <ChevronRight size={20} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}