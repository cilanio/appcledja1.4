
import React, { useMemo } from 'react';
import { Patient } from '../types';
import { MEAL_NAMES, ICONS } from '../constants';

interface ReportModalProps {
  patients: Patient[];
  onClose: () => void;
}

const ReportModal: React.FC<ReportModalProps> = ({ patients, onClose }) => {
  const referenceDateMessage = useMemo(() => {
    const date = new Date();
    // Move to the previous day
    date.setDate(date.getDate() - 1);
    // If the previous day is Sunday (0), go back one more day to Saturday
    if (date.getDay() === 0) {
      date.setDate(date.getDate() - 1);
    }
    const formattedDate = date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    return `RELATÓRIO REFERENTE ÀS POSTAGENS DO DIA ${formattedDate}`;
  }, []);

  const totalMealsPossible = patients.length * MEAL_NAMES.length;
  let totalOk = 0;
  let totalFail = 0;
  let totalJustified = 0;
  let totalForgotPromise = 0;

  patients.forEach(patient => {
    Object.values(patient.meals).forEach(status => {
      if (status === 'ok') totalOk++;
      if (status === 'fail') totalFail++;
      if (status === 'justified') totalJustified++;
      if (status === 'forgot_promise') totalForgotPromise++;
    });
  });

  const completionRate = totalMealsPossible > 0 ? (totalOk / totalMealsPossible) * 100 : 0;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 print:static print:bg-transparent print:p-0 print:block">
      <div className="bg-white dark:bg-slate-800 w-full max-w-5xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-700 print:shadow-none print:border-none print:max-h-none print:static print:flex-none print:w-full print:rounded-none">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center print:hidden">
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Relatório Diário</h2>
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-1">{referenceDateMessage}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-400"
          >
            <ICONS.X />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-grow overflow-y-auto p-8 space-y-8 print:p-0 print:overflow-visible print:block print:static">
          
          {/* Print Header */}
          <div className="hidden print:block mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">NutriTrack - Relatório Diário</h1>
            <p className="text-slate-700 font-bold uppercase tracking-tight mb-1">{referenceDateMessage}</p>
            <p className="text-slate-500 text-sm">Gerado em: {new Date().toLocaleDateString('pt-BR', { dateStyle: 'full' })}</p>
            <hr className="my-4 border-slate-200" />
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 print:grid-cols-5 print:gap-2">
            <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-900/30 print:p-2">
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Postaram</span>
              <p className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300 mt-1 print:text-lg">{totalOk}</p>
            </div>
            <div className="p-4 bg-rose-50 dark:bg-rose-900/20 rounded-2xl border border-rose-100 dark:border-rose-900/30 print:p-2">
              <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">Não Postaram</span>
              <p className="text-2xl font-extrabold text-rose-700 dark:text-rose-300 mt-1 print:text-lg">{totalFail}</p>
            </div>
            <div className="p-4 bg-slate-100 dark:bg-slate-700/40 rounded-2xl border border-slate-200 dark:border-slate-700 print:p-2">
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Justificou</span>
              <p className="text-2xl font-extrabold text-slate-700 dark:text-slate-300 mt-1 print:text-lg">{totalJustified}</p>
            </div>
            <div className="p-4 bg-slate-800 dark:bg-slate-600 rounded-2xl border border-slate-700 print:p-2 print:bg-slate-100 print:text-slate-900">
              <span className="text-[10px] font-bold text-slate-300 print:text-slate-600 uppercase tracking-wider">Esqueceu+Promete</span>
              <p className="text-2xl font-extrabold text-white print:text-slate-900 mt-1 print:text-lg">{totalForgotPromise}</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-900/30 print:p-2">
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Taxa Adesão</span>
              <p className="text-2xl font-extrabold text-blue-700 dark:text-blue-300 mt-1 print:text-lg">{completionRate.toFixed(1)}%</p>
            </div>
          </div>

          {/* Patient Breakdown */}
          <div className="space-y-4 print:space-y-2">
            <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200 print:text-sm">Resumo por Paciente</h3>
            <div className="overflow-hidden border border-slate-100 dark:border-slate-700 rounded-xl print:rounded-none print:border-slate-200">
              <table className="w-full text-sm print:text-xs">
                <thead className="bg-slate-50 dark:bg-slate-900 print:bg-slate-100">
                  <tr>
                    <th className="px-4 py-3 text-left font-bold text-slate-500 uppercase tracking-wider print:py-2">Nome</th>
                    {MEAL_NAMES.map(meal => (
                      <th key={meal} className="px-2 py-3 text-center font-bold text-slate-500 uppercase tracking-wider text-[10px] sm:text-xs print:py-2">{meal}</th>
                    ))}
                    <th className="px-4 py-3 text-right font-bold text-slate-500 uppercase tracking-wider print:py-2">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700 print:divide-slate-200">
                  {patients.map(patient => {
                    const okCount = Object.values(patient.meals).filter(s => s === 'ok').length;
                    return (
                      <tr key={patient.id} className="dark:bg-slate-800 print:bg-white page-break-inside-avoid">
                        <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-100 print:py-2">{patient.name}</td>
                        {MEAL_NAMES.map(meal => (
                          <td key={meal} className="px-2 py-3 text-center print:py-2">
                            {patient.meals[meal] === 'ok' ? (
                              <span className="text-emerald-500 inline-block text-lg leading-none">●</span>
                            ) : patient.meals[meal] === 'fail' ? (
                              <span className="text-rose-500 inline-block font-bold">✖</span>
                            ) : patient.meals[meal] === 'justified' ? (
                              <div className="inline-flex text-slate-400 scale-75">
                                <ICONS.Circle />
                              </div>
                            ) : patient.meals[meal] === 'forgot_promise' ? (
                              <div className="inline-flex text-slate-900 dark:text-white print:text-slate-900 scale-90">
                                <ICONS.BoldDash />
                              </div>
                            ) : (
                              <span className="text-slate-200 dark:text-slate-700 print:text-slate-300 inline-block">-</span>
                            )}
                          </td>
                        ))}
                        <td className="px-4 py-3 text-right font-bold text-slate-600 dark:text-slate-400 print:py-2">
                          {okCount}/{MEAL_NAMES.length}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-400 dark:text-slate-500 pt-4 border-t border-slate-100 dark:border-slate-700 print:mb-8 print:text-[10px] print:border-slate-200">
            <div className="flex items-center gap-1">
              <span className="text-emerald-500 text-lg">●</span> Ok (Postou)
            </div>
            <div className="flex items-center gap-1">
              <span className="text-rose-500 font-bold">✖</span> Não Postou
            </div>
            <div className="flex items-center gap-1">
              <div className="text-slate-400 scale-75 flex items-center">
                <ICONS.Circle />
              </div> 
              <span>Justificou</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="text-slate-900 dark:text-white print:text-slate-900 scale-75 flex items-center">
                <ICONS.BoldDash />
              </div> 
              <span className="font-bold">Esqueceu - Promete Melhorar</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-slate-300 dark:text-slate-600 print:text-slate-400 font-bold">-</span> Não Avaliado
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-3 print:hidden">
          <button
            onClick={onClose}
            className="px-6 py-2 font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors"
          >
            Fechar
          </button>
          <button
            onClick={handlePrint}
            className="px-8 py-2 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Imprimir Relatório
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportModal;
