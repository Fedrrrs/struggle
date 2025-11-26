import React, { useState } from 'react';
import { APP_TITLE } from './constants';
import InputSection from './components/InputSection';
import ResultSection from './components/ResultSection';
import { CalculationResult, ExpenseItem } from './types';
import { getLevelConfig } from './constants';

function App() {
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = (income: number, expenses: ExpenseItem[]) => {
    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
    const indexScore = (totalExpenses / income) * 100;
    
    // Determine level based on raw score logic from constants
    // We execute getLevelConfig just to extract the enum, logic is shared
    const { level } = getLevelConfig(indexScore);

    const newResult: CalculationResult = {
      netIncome: income,
      totalExpenses,
      indexScore,
      level,
      breakdown: expenses,
      timestamp: Date.now()
    };

    setResult(newResult);
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center py-12 px-4 md:px-8">
      
      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-purple-600 mb-4 tracking-tight">
          {APP_TITLE}
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Оцените объективную реальность своего бюджета: от «Рая на земле» до «Сверхжопы».
        </p>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-5xl">
        {!result ? (
          <InputSection onCalculate={handleCalculate} />
        ) : (
          <ResultSection result={result} onReset={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 text-slate-600 text-sm text-center">
        <p>© {new Date().getFullYear()} {APP_TITLE}. Только для развлечения и самоанализа.</p>
        <p className="mt-2 text-xs">Не является официальной финансовой рекомендацией. Powered by Gemini.</p>
      </footer>
    </div>
  );
}

export default App;