
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Theme, Patient, MealStatus } from './types';
import { MEAL_NAMES } from './constants';
import Header from './components/Header';
import ClientForm from './components/ClientForm';
import ClientList from './components/ClientList';
import ReportModal from './components/ReportModal';
import StatsReportModal from './components/StatsReportModal';
import ConfirmationModal from './components/ConfirmationModal';

const LOCAL_STORAGE_KEY = 'nutritrack_app_data_v2';

const App: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [theme, setTheme] = useState<Theme>(Theme.LIGHT);
  const [showReport, setShowReport] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [patientToDelete, setPatientToDelete] = useState<Patient | null>(null);

  // Load data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (parsed.patients) setPatients(parsed.patients);
        if (parsed.theme) setTheme(parsed.theme);
      } catch (e) {
        console.error("Error loading data", e);
      }
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ patients, theme }));
    
    // Apply theme to body
    if (theme === Theme.DARK) {
      document.body.classList.add('bg-slate-900', 'text-slate-100');
      document.body.classList.remove('bg-slate-50', 'text-slate-900');
    } else {
      document.body.classList.add('bg-slate-50', 'text-slate-900');
      document.body.classList.remove('bg-slate-900', 'text-slate-100');
    }
  }, [patients, theme]);

  // Automatic alphabetical sorting
  const sortedPatients = useMemo(() => {
    return [...patients].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' }));
  }, [patients]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);
  }, []);

  const addPatient = useCallback((name: string) => {
    const newPatient: Patient = {
      id: crypto.randomUUID(),
      name,
      meals: MEAL_NAMES.reduce((acc, meal) => ({ ...acc, [meal]: 'none' }), {}),
      createdAt: Date.now(),
    };
    setPatients(prev => [...prev, newPatient]);
  }, []);

  const updateMealStatus = useCallback((patientId: string, mealName: string, status: MealStatus) => {
    setPatients(prev => prev.map(patient => {
      if (patient.id === patientId) {
        const currentStatus = patient.meals[mealName];
        return {
          ...patient,
          meals: {
            ...patient.meals,
            [mealName]: currentStatus === status ? 'none' : status
          }
        };
      }
      return patient;
    }));
  }, []);

  const editPatientName = useCallback((patientId: string, newName: string) => {
    setPatients(prev => prev.map(patient => {
      if (patient.id === patientId) {
        return { ...patient, name: newName };
      }
      return patient;
    }));
  }, []);

  const requestDeletePatient = useCallback((patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
      setPatientToDelete(patient);
    }
  }, [patients]);

  const confirmDeletePatient = useCallback(() => {
    if (patientToDelete) {
      setPatients(prev => prev.filter(p => p.id !== patientToDelete.id));
      setPatientToDelete(null);
    }
  }, [patientToDelete]);

  const resetAllMeals = useCallback(() => {
    if (window.confirm("Deseja resetar todas as refeições para uma nova avaliação diária?")) {
      setPatients(prev => prev.map(patient => ({
        ...patient,
        meals: MEAL_NAMES.reduce((acc, meal) => ({ ...acc, [meal]: 'none' }), {}),
      })));
    }
  }, []);

  return (
    <div className={`min-h-screen ${theme === Theme.DARK ? 'dark' : ''}`}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Header 
          theme={theme} 
          toggleTheme={toggleTheme} 
          resetAll={resetAllMeals} 
          onShowReport={() => setShowReport(true)}
          onShowStats={() => setShowStats(true)}
          hasPatients={patients.length > 0}
        />
        
        <main className="space-y-8">
          <ClientForm onAddPatient={addPatient} />
          
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                Painel de Controle Diário
              </h2>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {patients.length} {patients.length === 1 ? 'paciente' : 'pacientes'} cadastrados
              </span>
            </div>
            
            {sortedPatients.length > 0 ? (
              <ClientList 
                patients={sortedPatients} 
                onUpdateMeal={updateMealStatus} 
                onEditName={editPatientName}
                onDeletePatient={requestDeletePatient}
              />
            ) : (
              <div className="p-12 text-center text-slate-400 dark:text-slate-500">
                <p className="text-lg">Nenhum paciente cadastrado ainda.</p>
                <p className="text-sm">Use o formulário acima para começar a monitorar as refeições.</p>
              </div>
            )}
          </div>
        </main>
        
        <footer className="mt-12 py-6 text-center text-slate-400 dark:text-slate-500 text-sm">
          NutriTrack &copy; {new Date().getFullYear()} - Sistema de Gestão de Nutrição
        </footer>
      </div>

      {showReport && (
        <ReportModal 
          patients={sortedPatients} 
          onClose={() => setShowReport(false)} 
        />
      )}

      {showStats && (
        <StatsReportModal 
          patients={sortedPatients} 
          onClose={() => setShowStats(false)} 
        />
      )}

      {patientToDelete && (
        <ConfirmationModal
          title="Excluir Paciente"
          message={`Tem certeza que deseja excluir o paciente "${patientToDelete.name}"? Todos os dados de refeições dele serão perdidos.`}
          onConfirm={confirmDeletePatient}
          onCancel={() => setPatientToDelete(null)}
          confirmText="Excluir"
          cancelText="Cancelar"
          isDanger={true}
        />
      )}
    </div>
  );
};

export default App;
