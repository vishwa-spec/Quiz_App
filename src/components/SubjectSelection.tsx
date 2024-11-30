import React, { useState } from 'react';
import { Subject } from '../types';
import { Check, AlertCircle } from 'lucide-react';
import Footer from './Footer';

interface SubjectSelectionProps {
  subjects: Subject[];
  onSubmit: (selectedSubjects: Subject[]) => void;
  userName: string;
}

export default function SubjectSelection({ subjects, onSubmit, userName }: SubjectSelectionProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const toggleSubject = (subjectId: number) => {
    if (selected.includes(subjectId)) {
      setSelected(selected.filter(id => id !== subjectId));
    } else if (selected.length < 5) {
      setSelected([...selected, subjectId]);
    }
  };

  const handleConfirm = () => {
    if (selected.length === 5) {
      setShowConfirmation(true);
    }
  };

  const handleSubmit = () => {
    const selectedSubjects = subjects.filter(subject => selected.includes(subject.id));
    onSubmit(selectedSubjects);
  };

  return (
    <div className="quiz-background min-h-screen p-4 pb-16">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Welcome, {userName}!</h2>
            <p className="text-gray-600">Please select 5 subjects for your quiz</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                onClick={() => toggleSubject(subject.id)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  selected.includes(subject.id)
                    ? 'border-indigo-600 bg-indigo-50/90'
                    : 'border-gray-200 hover:border-indigo-300 bg-white/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{subject.name}</span>
                  {selected.includes(subject.id) && (
                    <Check className="text-indigo-600" size={20} />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="mb-4 text-sm text-gray-600">
              Selected {selected.length} of 5 required subjects
            </p>
            <button
              onClick={handleConfirm}
              disabled={selected.length !== 5}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 ${
                selected.length === 5
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              Start Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="flex items-center space-x-3 text-amber-500 mb-4">
              <AlertCircle size={24} />
              <h3 className="text-lg font-semibold">Confirm Your Subjects</h3>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-600 mb-4">You have selected the following subjects:</p>
              <ul className="space-y-2">
                {subjects
                  .filter(subject => selected.includes(subject.id))
                  .map(subject => (
                    <li key={subject.id} className="flex items-center space-x-2">
                      <Check size={16} className="text-green-500" />
                      <span>{subject.name}</span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowConfirmation(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Change Selection
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Confirm & Start
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}