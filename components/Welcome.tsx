import React from 'react';

interface Props {
  onStart: () => void;
}

const Welcome: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 animate-fade-in">
      <div className="mb-8 relative">
        <div className="absolute inset-0 bg-history-400 blur-3xl opacity-20 rounded-full animate-pulse-slow"></div>
        <img 
          src="https://cdn-icons-png.flaticon.com/512/3062/3062634.png" 
          alt="Compass Icon" 
          className="w-32 h-32 md:w-48 md:h-48 relative z-10 drop-shadow-2xl"
        />
      </div>
      
      <h1 className="text-4xl md:text-6xl font-display font-bold text-history-900 mb-6 drop-shadow-sm">
        Clio's Compass
      </h1>
      
      <p className="text-lg md:text-xl text-history-700 max-w-2xl mb-8 leading-relaxed font-serif italic">
        "История — это не просто даты. Это судьбы, загадки и ключи к будущему. 
        Узнай, какая роль в великой летописи человечества предназначена именно тебе."
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-left max-w-4xl w-full">
        <div className="glass-panel p-6 rounded-xl transform hover:scale-105 transition duration-300">
          <div className="text-3xl mb-2">🔍</div>
          <h3 className="font-bold text-history-800 mb-2">Глубокий анализ</h3>
          <p className="text-sm text-gray-600">ИИ анализирует не только знания, но и психотип, интересы и мечты.</p>
        </div>
        <div className="glass-panel p-6 rounded-xl transform hover:scale-105 transition duration-300">
          <div className="text-3xl mb-2">🏺</div>
          <h3 className="font-bold text-history-800 mb-2">5 Путей</h3>
          <p className="text-sm text-gray-600">От полевой археологии до цифровых гуманитарных наук.</p>
        </div>
        <div className="glass-panel p-6 rounded-xl transform hover:scale-105 transition duration-300">
          <div className="text-3xl mb-2">🚀</div>
          <h3 className="font-bold text-history-800 mb-2">Карьерный старт</h3>
          <p className="text-sm text-gray-600">Получи персональные советы по поступлению и развитию.</p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="group relative px-8 py-4 bg-history-800 text-white font-display font-bold text-xl rounded-lg shadow-xl hover:bg-history-700 transition duration-300 overflow-hidden"
      >
        <span className="relative z-10 flex items-center">
          Начать путешествие
          <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </span>
        <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-0 transition duration-500"></div>
      </button>
    </div>
  );
};

export default Welcome;