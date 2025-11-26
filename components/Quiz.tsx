import React, { useState } from 'react';
import { QUESTIONS } from '../constants';
import { QuestionType } from '../types';

interface Props {
  onComplete: (answers: Record<number, string>) => void;
}

const Quiz: React.FC<Props> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const question = QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / QUESTIONS.length) * 100;

  const handleNext = () => {
    if (!currentAnswer.trim()) return;

    setIsAnimating(true);
    
    setTimeout(() => {
      const newAnswers = { ...answers, [question.id]: currentAnswer };
      setAnswers(newAnswers);
      setCurrentAnswer('');
      
      if (currentQuestionIndex < QUESTIONS.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsAnimating(false);
      } else {
        onComplete(newAnswers);
      }
    }, 300); // Wait for animation
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleNext();
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-2">
      {/* Ancient Scroll/Timeline Progress */}
      <div className="mb-10 relative">
        <div className="flex justify-between text-xs text-history-800 mb-2 font-display font-bold tracking-widest uppercase">
          <span>Вопрос {currentQuestionIndex + 1}</span>
          <span>{Math.round(progress)}% Пройдено</span>
        </div>
        <div className="w-full bg-history-200 h-1 rounded-full overflow-hidden">
          <div
            className="bg-history-700 h-1 rounded-full transition-all duration-700 ease-in-out relative"
            style={{ width: `${progress}%` }}
          >
             <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-history-900 rotate-45"></div>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div 
        className={`glass-panel p-6 md:p-10 rounded-2xl shadow-xl min-h-[450px] flex flex-col transition-all duration-300 transform ${isAnimating ? 'opacity-0 -translate-x-4' : 'opacity-100 translate-x-0 animate-slide-in-right'}`}
      >
        <span className="text-history-400 text-sm font-bold uppercase tracking-widest mb-4 block">
          {question.type === QuestionType.MULTIPLE_CHOICE ? 'Выберите вариант' : 'Развернутый ответ'}
        </span>
        
        <h3 className="text-2xl md:text-3xl font-serif font-bold text-history-900 mb-8 leading-tight">
          {question.text}
        </h3>

        <div className="flex-grow">
          {question.type === QuestionType.MULTIPLE_CHOICE ? (
            <div className="grid gap-3">
              {question.options?.map((option, idx) => (
                <label
                  key={idx}
                  className={`flex items-center p-4 rounded-xl cursor-pointer transition-all duration-200 border-2
                    ${currentAnswer === option 
                      ? 'border-history-600 bg-history-100 shadow-md transform scale-[1.01]' 
                      : 'border-transparent bg-white/50 hover:bg-white hover:shadow-sm hover:border-history-200'}`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 transition-colors ${currentAnswer === option ? 'border-history-600' : 'border-history-300'}`}>
                    {currentAnswer === option && <div className="w-2.5 h-2.5 bg-history-600 rounded-full"></div>}
                  </div>
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    checked={currentAnswer === option}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    className="hidden"
                  />
                  <span className="text-history-900 font-medium">{option}</span>
                </label>
              ))}
            </div>
          ) : (
            <div className="h-full relative">
              <textarea
                className="w-full h-48 p-5 bg-white/60 border-2 border-history-200 rounded-xl focus:ring-0 focus:border-history-500 outline-none resize-none text-history-900 text-lg font-serif placeholder-history-400 transition-all"
                placeholder="Ваши мысли..."
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
              ></textarea>
              <div className="absolute bottom-4 right-4 text-xs text-history-500 bg-white/80 px-2 py-1 rounded">
                Ctrl + Enter для отправки
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-between items-center">
          <button 
             disabled 
             className="text-history-400 text-sm font-medium opacity-0" // Spacer
          >
            Назад
          </button>
          
          <button
            onClick={handleNext}
            disabled={!currentAnswer.trim()}
            className={`px-10 py-3 rounded-xl font-bold shadow-lg transition-all duration-300 font-display tracking-wide
              ${!currentAnswer.trim() 
                ? 'bg-history-200 text-history-400 cursor-not-allowed' 
                : 'bg-history-800 hover:bg-history-700 text-white transform hover:-translate-y-1'}`}
          >
            {currentQuestionIndex === QUESTIONS.length - 1 ? 'Завершить' : 'Далее →'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;