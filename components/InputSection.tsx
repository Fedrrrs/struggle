import React, { useState, useEffect } from 'react';
import { InputMode, ExpenseItem } from '../types';
import { DEFAULT_CATEGORIES } from '../constants';

interface InputSectionProps {
  onCalculate: (income: number, expenses: ExpenseItem[]) => void;
}

const InputSection: React.FC<InputSectionProps> = ({ onCalculate }) => {
  const [income, setIncome] = useState<string>('');
  const [mode, setMode] = useState<InputMode>(InputMode.SIMPLE);
  
  // Simple mode state
  const [simpleExpense, setSimpleExpense] = useState<string>('');

  // Detailed mode state
  const [detailedExpenses, setDetailedExpenses] = useState<Record<string, string>>({});

  const handleCalculate = () => {
    const incomeVal = parseFloat(income);
    if (isNaN(incomeVal) || incomeVal <= 0) {
      alert("Пожалуйста, введите корректный ежемесячный доход.");
      return;
    }

    let finalExpenses: ExpenseItem[] = [];

    if (mode === InputMode.SIMPLE) {
      const expVal = parseFloat(simpleExpense);
      if (isNaN(expVal) || expVal < 0) {
        alert("Пожалуйста, введите корректную сумму расходов.");
        return;
      }
      finalExpenses = [{ id: 'total', category: 'Всего расходы', amount: expVal }];
    } else {
      finalExpenses = DEFAULT_CATEGORIES.map(cat => ({
        id: cat.id,
        category: cat.label,
        amount: parseFloat(detailedExpenses[cat.id] || '0')
      })).filter(item => item.amount > 0);

      if (finalExpenses.length === 0) {
         alert("Пожалуйста, введите хотя бы одну категорию расходов.");
         return;
      }
    }

    onCalculate(incomeVal, finalExpenses);
  };

  const handleDetailedChange = (id: string, val: string) => {
    setDetailedExpenses(prev => ({ ...prev, [id]: val }));
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-800 rounded-2xl shadow-xl border border-slate-700 p-6 md:p-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Введите данные за месяц</h2>

      <div className="mb-8">
        <label className="block text-sm font-medium text-slate-400 mb-2">Чистый доход за месяц (₽)</label>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          placeholder="например, 80000"
          className="w-full bg-slate-900 border border-slate-600 rounded-lg p-4 text-xl text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
        />
        <p className="text-xs text-slate-500 mt-2 ml-1">Сумма на руки после вычета налогов.</p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="bg-slate-900 p-1 rounded-lg inline-flex border border-slate-700">
          <button
            onClick={() => setMode(InputMode.SIMPLE)}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
              mode === InputMode.SIMPLE ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            Общая сумма
          </button>
          <button
            onClick={() => setMode(InputMode.DETAILED)}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
              mode === InputMode.DETAILED ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            По категориям
          </button>
        </div>
      </div>

      <div className="mb-8 transition-all duration-300">
        {mode === InputMode.SIMPLE ? (
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Обязательные расходы (₽)</label>
            <input
              type="number"
              value={simpleExpense}
              onChange={(e) => setSimpleExpense(e.target.value)}
              placeholder="например, 45000"
              className="w-full bg-slate-900 border border-slate-600 rounded-lg p-4 text-xl text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DEFAULT_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <label className="block text-xs font-medium text-slate-400 mb-1">{cat.label}</label>
                <input
                  type="number"
                  value={detailedExpenses[cat.id] || ''}
                  onChange={(e) => handleDetailedChange(cat.id, e.target.value)}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={handleCalculate}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-500/30 transform hover:scale-[1.02] transition-all active:scale-95"
      >
        Рассчитать Индекс
      </button>
    </div>
  );
};

export default InputSection;