import React, { useState } from 'react';
import { UserData } from '../types';

interface Props {
  onSubmit: (data: UserData) => void;
}

const RegistrationForm: React.FC<Props> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    age: '',
    grade: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.age && formData.grade && formData.email) {
      onSubmit(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-lg mx-auto glass-panel p-8 md:p-10 rounded-2xl shadow-2xl animate-fade-in-up">
      <div className="text-center mb-8">
        <span className="text-4xl mb-4 block">📜</span>
        <h2 className="text-3xl font-display font-bold text-history-900 mb-2">
          Личное дело
        </h2>
        <p className="text-history-700 text-sm">
          Заполните данные для начала тестирования
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative group">
          <label className="block text-xs font-bold text-history-600 uppercase tracking-wider mb-1">Имя</label>
          <div className="flex items-center border-b-2 border-history-200 group-focus-within:border-history-600 transition-colors">
            <span className="text-history-400 mr-2 text-xl">👤</span>
            <input
              type="text"
              name="name"
              required
              className="w-full py-2 bg-transparent outline-none text-history-900 placeholder-history-300"
              placeholder="Введите ваше имя"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="relative group">
            <label className="block text-xs font-bold text-history-600 uppercase tracking-wider mb-1">Возраст</label>
            <div className="flex items-center border-b-2 border-history-200 group-focus-within:border-history-600 transition-colors">
              <span className="text-history-400 mr-2 text-xl">🎂</span>
              <input
                type="number"
                name="age"
                required
                min="13"
                max="99"
                className="w-full py-2 bg-transparent outline-none text-history-900 placeholder-history-300"
                placeholder="16"
                value={formData.age}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="relative group">
            <label className="block text-xs font-bold text-history-600 uppercase tracking-wider mb-1">Класс</label>
            <div className="flex items-center border-b-2 border-history-200 group-focus-within:border-history-600 transition-colors">
              <span className="text-history-400 mr-2 text-xl">🎓</span>
              <select
                name="grade"
                required
                className="w-full py-2 bg-transparent outline-none text-history-900"
                value={formData.grade}
                onChange={handleChange}
              >
                <option value="">Выбрать</option>
                <option value="9">9 класс</option>
                <option value="10">10 класс</option>
                <option value="11">11 класс</option>
              </select>
            </div>
          </div>
        </div>

        <div className="relative group">
          <label className="block text-xs font-bold text-history-600 uppercase tracking-wider mb-1">Email</label>
          <div className="flex items-center border-b-2 border-history-200 group-focus-within:border-history-600 transition-colors">
            <span className="text-history-400 mr-2 text-xl">📧</span>
            <input
              type="email"
              name="email"
              required
              className="w-full py-2 bg-transparent outline-none text-history-900 placeholder-history-300"
              placeholder="Для отправки результатов"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-history-800 hover:bg-history-700 text-history-50 font-display font-bold py-4 rounded-xl transition duration-300 mt-6 shadow-lg transform hover:-translate-y-1"
        >
          Приступить к тесту
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;