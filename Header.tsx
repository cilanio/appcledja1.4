
import React from 'react';
import { Theme } from '../types';
import { ICONS } from '../constants';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
  resetAll: () => void;
  onShowReport: () => void;
  onShowStats: () => void;
  hasPatients: boolean;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, resetAll, onShowReport, onShowStats, hasPatients }) => {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">
          <span className="text-orange-500">Nutri</span><span className="text-emerald-500">Track</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Monitoramento diário de nutrição de pacientes.
        </p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={resetAll}
          className="px-4 py-2 text-sm font-semibold text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors flex items-center gap-2"
          title="Limpar todas as avaliações para começar um novo dia"
        >
          <ICONS.Trash />
          Resetar Dia
        </button>

        <button
          onClick={onShowStats}
          disabled={!hasPatients}
          className="px-4 py-2 text-sm font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg transition-all shadow-sm hover:shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Estatísticas
        </button>
        
        <button
          onClick={onShowReport}
          disabled={!hasPatients}
          className="px-4 py-2 text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-lg transition-all shadow-sm active:scale-95 flex items-center gap-2"
        >
          Gerar Relatório
        </button>

        <button
          onClick={toggleTheme}
          className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:shadow-md transition-all ml-1"
          aria-label="Alternar Tema"
        >
          {theme === Theme.LIGHT ? <ICONS.Moon /> : <ICONS.Sun />}
        </button>
      </div>
    </header>
  );
};

export default Header;
