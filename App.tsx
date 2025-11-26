import React, { useState, useEffect } from 'react';
import Welcome from './components/Welcome';
import RegistrationForm from './components/RegistrationForm';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { AppStep, UserData, AIAnalysisResult } from './types';
import { analyzeCareerPath } from './services/geminiService';
import { sendResultToAdmin } from './services/telegramService';
import { LOADING_MESSAGES } from './constants';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.WELCOME);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState(LOADING_MESSAGES[0]);

  // Rotate loading messages
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (step === AppStep.ANALYZING) {
      interval = setInterval(() => {
        setLoadingMessage(prev => {
          const currentIndex = LOADING_MESSAGES.indexOf(prev);
          const nextIndex = (currentIndex + 1) % LOADING_MESSAGES.length;
          return LOADING_MESSAGES[nextIndex];
        });
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [step]);

  const handleStart = () => {
    setStep(AppStep.REGISTER);
    window.scrollTo(0, 0);
  }

  const handleRegistration = (data: UserData) => {
    setUserData(data);
    setStep(AppStep.QUIZ);
    window.scrollTo(0, 0);
  };

  const handleQuizComplete = async (collectedAnswers: Record<number, string>) => {
    setAnswers(collectedAnswers);
    setStep(AppStep.ANALYZING);
    window.scrollTo(0, 0);

    try {
      if (!userData) throw new Error("User data missing");

      // 1. Analyze with Gemini
      const result = await analyzeCareerPath(userData, collectedAnswers);
      setAnalysisResult(result);

      // 2. Send to Telegram (Fire and forget, don't await blocking)
      sendResultToAdmin(userData, collectedAnswers, result);

      setStep(AppStep.RESULT);
    } catch (err) {
      console.error(err);
      setErrorMsg("Произошла ошибка при анализе данных. Возможно, ИИ задумался слишком глубоко.");
      setStep(AppStep.ERROR);
    }
  };

  const handleRestart = () => {
    setStep(AppStep.WELCOME);
    setUserData(null);
    setAnswers({});
    setAnalysisResult(null);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen font-sans flex flex-col">
      
      {/* Navbar */}
      <nav className="bg-history-900/95 backdrop-blur-md text-history-50 shadow-lg sticky top-0 z-50 border-b border-history-700">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setStep(AppStep.WELCOME)}>
            <img src="https://cdn-icons-png.flaticon.com/512/3062/3062634.png" className="w-8 h-8 filter invert opacity-90" alt="Logo"/>
            <span className="font-display font-bold text-xl tracking-wide text-history-100">Clio's Compass</span>
          </div>
          <div className="hidden md:block text-xs text-history-300 uppercase tracking-[0.2em] font-bold">
            Путь Историка
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12 flex-grow flex flex-col justify-center">
        
        {step === AppStep.WELCOME && (
          <Welcome onStart={handleStart} />
        )}

        {step === AppStep.REGISTER && (
          <RegistrationForm onSubmit={handleRegistration} />
        )}

        {step === AppStep.QUIZ && (
          <Quiz onComplete={handleQuizComplete} />
        )}

        {step === AppStep.ANALYZING && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center animate-fade-in">
            <div className="relative mb-8">
               <div className="w-24 h-24 border-4 border-history-200 rounded-full animate-spin-slow"></div>
               <div className="absolute top-0 left-0 w-24 h-24 border-4 border-history-600 border-t-transparent rounded-full animate-spin"></div>
               <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-3xl">⏳</div>
            </div>
            
            <h2 className="text-3xl font-display font-bold text-history-900 mb-4 transition-all duration-500">
              {loadingMessage}
            </h2>
            <p className="text-history-600 max-w-md mx-auto">
              Наш ИИ-историк изучает ваши ответы, сопоставляет их с архивами профессий и ищет идеальное совпадение.
            </p>
          </div>
        )}

        {step === AppStep.RESULT && analysisResult && userData && (
          <Result 
            result={analysisResult} 
            userData={userData}
            onRestart={handleRestart}
          />
        )}

        {step === AppStep.ERROR && (
           <div className="max-w-md mx-auto glass-panel p-10 rounded-2xl shadow-xl border border-red-200 text-center animate-fade-in">
             <div className="text-6xl mb-6">📜</div>
             <h2 className="text-2xl font-display font-bold text-red-800 mb-4">Временной парадокс!</h2>
             <p className="text-gray-700 mb-8 font-serif italic">{errorMsg || "Что-то пошло не так."}</p>
             <button 
                onClick={handleRestart}
                className="px-8 py-3 bg-history-800 text-white font-bold rounded-lg hover:bg-history-700 transition shadow-lg"
             >
               Попробовать снова
             </button>
           </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-history-900 text-history-300 py-6 mt-auto border-t border-history-800">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2 font-serif opacity-70 italic text-sm">«Historia est magistra vitae» — История — учительница жизни.</p>
          <p className="text-xs opacity-40 mt-2">&copy; 2024 Clio's Compass. Designed for Future Historians.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;