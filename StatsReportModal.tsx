
import React, { useMemo } from 'react';
import { Patient } from '../types';
import { MEAL_NAMES, ICONS } from '../constants';

interface StatsReportModalProps {
  patients: Patient[];
  onClose: () => void;
}

const StatsReportModal: React.FC<StatsReportModalProps> = ({ patients, onClose }) => {
  const stats = useMemo(() => {
    if (patients.length === 0) return [];

    return MEAL_NAMES.map(meal => {
      const okCount = patients.filter(p => p.meals[meal] === 'ok').length;
      const percentage = (okCount / patients.length) * 100;
      
      return {
        name: meal,
        okCount,
        percentage,
        color: percentage >= 80 ? 'bg-emerald-500' : percentage >= 50 ? 'bg-orange-500' : 'bg-rose-500'
      };
    });
  }, [patients]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-800 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-700">
        
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Taxa de Entrega por Item</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Desempenho geral baseado em {patients.length} pacientes</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-400"
          >
            <ICONS.X />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid gap-6">
            {stats.map((item) => (
              <div key={item.name} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-slate-700 dark:text-slate-200">{item.name}</span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-slate-900 dark:text-white">{item.percentage.toFixed(0)}%</span>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500">
                      {item.okCount} de {patients.length} confirmados
                    </p>
                  </div>
                </div>
                <div className="h-4 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 p-0.5">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${item.color}`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Legenda de Performance</h4>
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-slate-600 dark:text-slate-300">Excelente (>80%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-slate-600 dark:text-slate-300">Regular (50-80%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="text-slate-600 dark:text-slate-300">Baixa (<50%)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 dark:border-slate-700 flex justify-end">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatsReportModal;
