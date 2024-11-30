import React, { useState } from 'react';
import { User, Subject } from './types';
import UserForm from './components/UserForm';
import SubjectSelection from './components/SubjectSelection';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { subjects } from './data/subjects';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[] | null>(null);
  const [quizComplete, setQuizComplete] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeSpent, setTimeSpent] = useState(0);

  const handleUserSubmit = (userData: User) => {
    setUser(userData);
  };

  const handleSubjectSubmit = (selected: Subject[]) => {
    setSelectedSubjects(selected);
  };

  const handleQuizComplete = (answers: Record<number, number>, time: number) => {
    setAnswers(answers);
    setTimeSpent(time);
    setQuizComplete(true);
  };

  const handleRetake = () => {
    setSelectedSubjects(null);
    setQuizComplete(false);
    setAnswers({});
    setTimeSpent(0);
  };

  if (!user) {
    return <UserForm onSubmit={handleUserSubmit} />;
  }

  if (!selectedSubjects) {
    return (
      <SubjectSelection
        subjects={subjects}
        onSubmit={handleSubjectSubmit}
        userName={user.name}
      />
    );
  }

  if (!quizComplete) {
    return (
      <Quiz
        subjects={selectedSubjects}
        userName={user.name}
        onComplete={handleQuizComplete}
      />
    );
  }

  return (
    <Result
      user={user}
      subjects={selectedSubjects}
      answers={answers}
      timeSpent={timeSpent}
      onRetake={handleRetake}
    />
  );
}

export default App;