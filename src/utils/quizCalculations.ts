import { Subject } from '../types';

export const calculateQuizResults = (
  subjects: Subject[],
  answers: Record<number, number>
) => {
  const allQuestions = subjects.flatMap(subject => 
    subject.questions.map(q => ({ ...q, subject: subject.name }))
  );

  const totalQuestions = allQuestions.length;
  const attemptedQuestions = Object.keys(answers).length;
  const skippedQuestions = totalQuestions - attemptedQuestions;

  const correctAnswers = Object.entries(answers).reduce((count, [index, selectedAnswer]) => {
    const question = allQuestions[parseInt(index)];
    const isCorrect = question.options[selectedAnswer] === question.answer;
    return count + (isCorrect ? 1 : 0);
  }, 0);

  const wrongAnswers = attemptedQuestions - correctAnswers;
  const score = Math.round((correctAnswers / totalQuestions) * 100);
  const isPassed = score >= 50;

  return {
    totalQuestions,
    correctAnswers,
    wrongAnswers,
    skippedQuestions,
    score,
    isPassed
  };
};

export const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
};