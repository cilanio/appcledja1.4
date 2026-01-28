
import React, { useState } from 'react';
import { ICONS } from '../constants';

interface ClientFormProps {
  onAddPatient: (name: string) => void;
}

const ClientForm: React.FC<ClientFormProps> = ({ onAddPatient }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAddPatient(name.trim());
      setName('');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="flex-grow">
          <label htmlFor="patient-name" className="sr-only">Nome do Paciente</label>
          <input
            id="patient-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Digite o nome completo do paciente..."
            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
            autoComplete="off"
          />
        </div>
        <button
          type="submit"
          disabled={!name.trim()}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-600/20 active:scale-95 whitespace-nowrap"
        >
          <ICONS.Plus />
          Cadastrar Paciente
        </button>
      </form>
    </div>
  );
};

export default ClientForm;
