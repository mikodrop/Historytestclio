import React from 'react';
import { AIAnalysisResult, UserData } from '../types';
import { CAREER_IMAGES, FALLBACK_IMAGE } from '../constants';

interface Props {
  result: AIAnalysisResult;
  userData: UserData;
  onRestart: () => void;
}

const Result: React.FC<Props> = ({ result, userData, onRestart }) => {
  const imageUrl = CAREER_IMAGES[result.recommendedPath] || FALLBACK_IMAGE;

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-fade-in-up pb-20">
      
      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
        <div className="absolute inset-0 bg-black/40 z-10 transition-opacity duration-700 group-hover:bg-black/30"></div>
        <img 
          src={imageUrl} 
          alt={result.recommendedPath} 
          className="w-full h-80 md:h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-20 bg-gradient-to-t from-black/90 to-transparent">
          <div className="inline-block bg-history-500/90 backdrop-blur-md text-white px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase mb-4 shadow-lg border border-white/20">
            Ваше призвание
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-2 shadow-sm">
            {result.recommendedPath}
          </h1>
          <div className="flex items-center space-x-4 text-white/90 font-serif">
            <span className="flex items-center">
              <span className="text-yellow-400 text-xl mr-1">★</span> {result.matchPercentage}% Совпадение
            </span>
          </div>
        </div>
      </div>
      
      {/* Main Analysis Text */}
      <div className="glass-panel p-8 md:p-12 rounded-2xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <img src="https://cdn-icons-png.flaticon.com/512/2824/2824572.png" alt="Quill" className="w-32 h-32" />
        </div>
        <h3 className="text-2xl font-display font-bold text-history-900 mb-6 border-b border-history-200 pb-4">
          Анализ личности
        </h3>
        <p className="text-lg md:text-xl text-history-800 leading-relaxed font-serif">
          <span className="font-bold">{userData.name}</span>, {result.reasoning}
        </p>
      </div>

      {/* Grid: Strengths & Weaknesses */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-green-600">
          <h3 className="text-xl font-bold text-history-900 mb-6 flex items-center">
            <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3 text-green-600">✓</span> 
            Ваши таланты
          </h3>
          <ul className="space-y-3">
            {result.strengths.map((item, idx) => (
              <li key={idx} className="flex items-start bg-green-50/50 p-3 rounded-lg">
                <span className="text-green-600 mr-2 font-bold">•</span>
                <span className="text-history-800">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-orange-500">
          <h3 className="text-xl font-bold text-history-900 mb-6 flex items-center">
            <span className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center mr-3 text-orange-600">!</span>
            Точки роста
          </h3>
          <ul className="space-y-3">
            {result.weaknesses.map((item, idx) => (
              <li key={idx} className="flex items-start bg-orange-50/50 p-3 rounded-lg">
                <span className="text-orange-500 mr-2 font-bold">•</span>
                <span className="text-history-800">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Inspiration Section (Famous People & Media) */}
      <div className="bg-history-800 text-history-50 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8 md:p-12 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]">
          <h3 className="text-2xl font-display font-bold mb-8 text-center text-history-100">
            Источники Вдохновения
          </h3>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-history-300 font-bold uppercase tracking-wider mb-4 border-b border-history-600 pb-2">Личности</h4>
              <ul className="space-y-4">
                {result.famousPeople?.map((person, idx) => (
                  <li key={idx} className="flex items-center">
                    <span className="w-6 h-6 rounded-full bg-history-600 flex items-center justify-center text-xs mr-3">{idx + 1}</span>
                    <span className="font-serif text-lg">{person}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-history-300 font-bold uppercase tracking-wider mb-4 border-b border-history-600 pb-2">Что посмотреть / почитать</h4>
              <ul className="space-y-4">
                {result.mediaRecommendations?.map((media, idx) => (
                  <li key={idx} className="flex items-center">
                    <span className="text-xl mr-3">🎬</span>
                    <span className="font-serif text-lg italic">{media}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Study & Career */}
      <div className="grid md:grid-cols-2 gap-8">
         <div className="glass-panel p-8 rounded-2xl shadow-lg">
           <h3 className="text-xl font-bold text-history-900 mb-4 font-display">Образование</h3>
           <div className="flex flex-wrap gap-2 mb-6">
            {result.universityMajors.map((major, idx) => (
              <span key={idx} className="bg-white border border-history-200 text-history-800 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm">
                {major}
              </span>
            ))}
          </div>
          <h4 className="font-bold text-history-700 mb-2 mt-4">Советы:</h4>
           <ul className="list-disc pl-5 space-y-2 text-history-800 text-sm">
             {result.studyTips.map((tip, idx) => (
               <li key={idx}>{tip}</li>
             ))}
           </ul>
         </div>

         <div className="glass-panel p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-history-900 mb-4 font-display">Карьера</h3>
            <p className="text-history-800 leading-relaxed text-sm">
              {result.careerProspects}
            </p>
         </div>
      </div>

      {/* Footer / Restart */}
      <div className="text-center pt-8">
        <button 
          onClick={onRestart}
          className="inline-flex items-center text-history-600 hover:text-history-900 font-bold transition duration-300 border-b-2 border-transparent hover:border-history-600 pb-1"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
          Пройти тест заново
        </button>
      </div>
    </div>
  );
};

export default Result;