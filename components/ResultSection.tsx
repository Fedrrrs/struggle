import React from 'react';
import { CalculationResult } from '../types';
import { getLevelConfig } from '../constants';
import ChartSection from './ChartSection';

interface ResultSectionProps {
  result: CalculationResult;
  onReset: () => void;
}

const ResultSection: React.FC<ResultSectionProps> = ({ result, onReset }) => {
  const config = getLevelConfig(result.indexScore);
  
  // Show chart only if we have detailed breakdown (more than 1 item)
  const showChart = result.breakdown.length > 1;

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in space-y-8">
      {/* Main Score Card */}
      <div className={`relative overflow-hidden rounded-3xl bg-slate-800 border-2 ${config.borderColor} shadow-2xl`}>
        {/* Decorative BG glow */}
        <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-${config.color.split('-')[1]}-500 to-transparent opacity-50`}></div>
        
        <div className="p-8 md:p-12 text-center">
            <h3 className="text-slate-400 uppercase tracking-widest text-sm font-bold mb-4">Ваш уровень</h3>
            
            <div className="flex items-center justify-center mb-6 relative">
                {/* SVG Gauge Logic simplified for visual impact */}
                <div className="relative z-10">
                    <span className={`text-7xl md:text-9xl font-black ${config.color} drop-shadow-lg`}>
                        {result.indexScore.toFixed(0)}
                    </span>
                    <span className="text-2xl text-slate-500 absolute top-2 -right-8">%</span>
                </div>
            </div>

            <div className={`inline-flex items-center gap-2 px-6 py-2 rounded-full border ${config.borderColor} ${config.bgColor} mb-4 max-w-full`}>
                <span className="text-2xl">{config.emoji}</span>
                <span className={`text-lg md:text-xl font-bold ${config.color} whitespace-normal text-center`}>{config.level}</span>
            </div>
            
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">{config.description}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 bg-slate-900/50 border-t border-slate-700">
            <div className="p-6 text-center border-r border-slate-700 border-b md:border-b-0">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Доход</p>
                <p className="text-xl font-semibold text-white">{result.netIncome.toLocaleString('ru-RU')} ₽</p>
            </div>
            <div className="p-6 text-center border-r border-slate-700 md:border-r-0 md:border-b-0">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Расходы</p>
                <p className="text-xl font-semibold text-white">{result.totalExpenses.toLocaleString('ru-RU')} ₽</p>
            </div>
            <div className="p-6 text-center col-span-2 md:col-span-1 border-t border-slate-700 md:border-t-0 md:border-l">
                 <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Остаток</p>
                 <p className={`text-xl font-semibold ${result.netIncome - result.totalExpenses > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {(result.netIncome - result.totalExpenses).toLocaleString('ru-RU')} ₽
                 </p>
            </div>
        </div>
      </div>

      {showChart && (
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg">
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
                Структура расходов
            </h4>
            <ChartSection data={result.breakdown} />
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-center gap-4 pt-4">
          <button 
            onClick={onReset}
            className="px-8 py-3 rounded-xl bg-slate-700 text-slate-200 font-semibold hover:bg-slate-600 transition-colors"
          >
            Пересчитать
          </button>
          <button 
            onClick={() => window.print()}
            className="px-8 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20"
          >
            Сохранить результат
          </button>
      </div>
    </div>
  );
};

export default ResultSection;