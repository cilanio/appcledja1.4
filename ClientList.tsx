
import React, { useState } from 'react';
import { Patient, MealStatus } from '../types';
import { MEAL_NAMES, ICONS } from '../constants';

interface ClientListProps {
  patients: Patient[];
  onUpdateMeal: (patientId: string, mealName: string, status: MealStatus) => void;
  onEditName: (patientId: string, newName: string) => void;
  onDeletePatient: (patientId: string) => void;
}

const ClientList: React.FC<ClientListProps> = ({ patients, onUpdateMeal, onEditName, onDeletePatient }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempName, setTempName] = useState('');

  const startEditing = (patient: Patient) => {
    setEditingId(patient.id);
    setTempName(patient.name);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setTempName('');
  };

  const saveEdit = (patientId: string) => {
    if (tempName.trim()) {
      onEditName(patientId, tempName.trim());
      setEditingId(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, patientId: string) => {
    if (e.key === 'Enter') saveEdit(patientId);
    if (e.key === 'Escape') cancelEditing();
  };

  return (
    <div className="overflow-x-auto relative w-full">
      <table className="w-full text-left border-collapse table-auto">
        <thead>
          <tr className="bg-slate-50 dark:bg-slate-900/50">
            <th className="sticky left-0 z-20 bg-slate-50 dark:bg-slate-900 px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider min-w-[176px] shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
              Paciente
            </th>
            {MEAL_NAMES.map((meal) => (
              <th key={meal} className="px-4 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-center min-w-[200px]">
                {meal}
              </th>
            ))}
            <th className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-right min-w-[100px]">
              Ações
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
          {patients.map((patient) => (
            <tr key={patient.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
              <td className="sticky left-0 z-10 bg-white dark:bg-slate-800 px-6 py-5 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] min-w-[176px]">
                {editingId === patient.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      autoFocus
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, patient.id)}
                      className="px-2 py-1 text-sm border-2 border-emerald-500 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 outline-none w-full"
                    />
                    <button 
                      onClick={() => saveEdit(patient.id)}
                      className="text-emerald-500 hover:text-emerald-600 p-1 shrink-0"
                      title="Salvar"
                    >
                      <ICONS.Save />
                    </button>
                    <button 
                      onClick={cancelEditing}
                      className="text-slate-400 hover:text-slate-500 p-1 shrink-0"
                      title="Cancelar"
                    >
                      <ICONS.X />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col group overflow-hidden">
                    <span className="font-semibold text-slate-900 dark:text-white truncate block">
                      {patient.name}
                    </span>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap">
                      Desde {new Date(patient.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </td>
              
              {MEAL_NAMES.map((meal) => (
                <td key={meal} className="px-4 py-5 text-center min-w-[200px]">
                  <div className="flex items-center justify-center gap-2 flex-nowrap">
                    <button
                      onClick={() => onUpdateMeal(patient.id, meal, 'ok')}
                      className={`p-2 rounded-lg transition-all duration-200 shrink-0 ${
                        patient.meals[meal] === 'ok'
                          ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400 scale-110 ring-2 ring-emerald-500/20'
                          : 'bg-slate-100 text-slate-300 dark:bg-slate-900/50 dark:text-slate-700 hover:bg-emerald-50 hover:text-emerald-500 dark:hover:bg-emerald-900/20'
                      }`}
                      title="Postou"
                    >
                      <ICONS.Check />
                    </button>
                    
                    <button
                      onClick={() => onUpdateMeal(patient.id, meal, 'fail')}
                      className={`p-2 rounded-lg transition-all duration-200 shrink-0 ${
                        patient.meals[meal] === 'fail'
                          ? 'bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400 scale-110 ring-2 ring-rose-500/20'
                          : 'bg-slate-100 text-slate-300 dark:bg-slate-900/50 dark:text-slate-700 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-900/20'
                      }`}
                      title="Não postou"
                    >
                      <ICONS.X />
                    </button>

                    <button
                      onClick={() => onUpdateMeal(patient.id, meal, 'justified')}
                      className={`p-2 rounded-lg transition-all duration-200 shrink-0 ${
                        patient.meals[meal] === 'justified'
                          ? 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-200 scale-110 ring-2 ring-slate-400/20'
                          : 'bg-slate-100 text-slate-300 dark:bg-slate-900/50 dark:text-slate-700 hover:bg-slate-200 hover:text-slate-500 dark:hover:bg-slate-700/50'
                      }`}
                      title="Justificou"
                    >
                      <ICONS.Circle />
                    </button>

                    <button
                      onClick={() => onUpdateMeal(patient.id, meal, 'forgot_promise')}
                      className={`p-2 rounded-lg transition-all duration-200 shrink-0 ${
                        patient.meals[meal] === 'forgot_promise'
                          ? 'bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 scale-110 ring-2 ring-slate-500/30'
                          : 'bg-slate-100 text-slate-300 dark:bg-slate-900/50 dark:text-slate-700 hover:bg-slate-300 hover:text-slate-800 dark:hover:bg-slate-600 dark:hover:text-white'
                      }`}
                      title="Esqueceu - Promete Melhorar"
                    >
                      <ICONS.BoldDash />
                    </button>
                  </div>
                </td>
              ))}
              
              <td className="px-6 py-5 text-right min-w-[100px]">
                <div className="flex items-center justify-end gap-1 whitespace-nowrap">
                  <button
                    onClick={() => startEditing(patient)}
                    className="p-2 text-slate-300 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-all shrink-0"
                    aria-label="Editar Nome"
                    title="Editar Nome"
                  >
                    <ICONS.Pencil />
                  </button>
                  <button
                    onClick={() => onDeletePatient(patient.id)}
                    className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all shrink-0"
                    aria-label="Excluir Paciente"
                    title="Excluir Paciente"
                  >
                    <ICONS.Trash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientList;
