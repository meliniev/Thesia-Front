import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Thesis, Advisor, ThesisPhase } from '../types/thesis.types';

interface ThesisContextType {
  thesis: Thesis | null;
  phases: ThesisPhase[];
  advisors: Advisor[];
  loading: boolean;
  createThesis: (thesisData: Partial<Thesis>) => Promise<void>;
  updateThesis: (thesisData: Partial<Thesis>) => Promise<void>;
  selectAdvisor: (advisorId: string) => Promise<void>;
  loadAdvisors: () => Promise<void>;
  loadThesisPhases: () => Promise<void>;
}

const ThesisContext = createContext<ThesisContextType | undefined>(undefined);

interface ThesisProviderProps {
  children: ReactNode;
}

export const ThesisProvider: React.FC<ThesisProviderProps> = ({ children }) => {
  const [thesis, setThesis] = useState<Thesis | null>(null);
  const [phases, setPhases] = useState<ThesisPhase[]>([]);
  const [advisors, setAdvisors] = useState<Advisor[]>([]);
  const [loading, setLoading] = useState(false);

  const createThesis = async (thesisData: Partial<Thesis>) => {
    setLoading(true);
    try {
      // TODO: Implementar llamada al backend
      const newThesis: Thesis = {
        id: Date.now().toString(),
        title: thesisData.title || '',
        description: thesisData.description || '',
        cycle: thesisData.cycle || '',
        advisorId: thesisData.advisorId,
        advisorName: thesisData.advisorName,
        status: 'pending',
        currentPhase: 1,
        totalPhases: 5,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      setThesis(newThesis);
    } catch (error) {
      console.error('Create thesis error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateThesis = async (thesisData: Partial<Thesis>) => {
    try {
      // TODO: Implementar llamada al backend
      const updatedThesis = { ...thesis, ...thesisData } as Thesis;
      setThesis(updatedThesis);
    } catch (error) {
      console.error('Update thesis error:', error);
      throw error;
    }
  };

  const selectAdvisor = async (advisorId: string) => {
    try {
      // TODO: Implementar llamada al backend
      const selectedAdvisor = advisors.find(a => a.id === advisorId);
      if (selectedAdvisor && thesis) {
        const updatedThesis = {
          ...thesis,
          advisorId: selectedAdvisor.id,
          advisorName: selectedAdvisor.name,
        };
        setThesis(updatedThesis);
      }
    } catch (error) {
      console.error('Select advisor error:', error);
      throw error;
    }
  };

  const loadAdvisors = async () => {
    try {
      // TODO: Implementar llamada al backend
      const mockAdvisors: Advisor[] = [
        {
          id: '1',
          name: 'Jaime Gomez',
          email: 'jgomez@tecsup.edu.pe',
          specialization: 'Desarrollo Web',
          currentStudents: 2,
          maxStudents: 7,
          available: true,
        },
        {
          id: '2',
          name: 'María Rodriguez',
          email: 'mrodriguez@tecsup.edu.pe',
          specialization: 'Inteligencia Artificial',
          currentStudents: 5,
          maxStudents: 7,
          available: true,
        },
        {
          id: '3',
          name: 'Carlos Lopez',
          email: 'clopez@tecsup.edu.pe',
          specialization: 'Ciberseguridad',
          currentStudents: 7,
          maxStudents: 7,
          available: false,
        },
      ];
      setAdvisors(mockAdvisors);
    } catch (error) {
      console.error('Load advisors error:', error);
    }
  };

  const loadThesisPhases = async () => {
    try {
      // TODO: Implementar llamada al backend
      const mockPhases: ThesisPhase[] = [
        {
          id: 1,
          name: 'Plan de Proyecto',
          description: 'Definición del tema y objetivos de la tesis',
          dueDate: '2024-07-15',
          documents: [],
          status: 'pending',
          isActive: true,
        },
        {
          id: 2,
          name: 'Diagnóstico de la Solución - Cap.1',
          description: 'Determinar la problemática, solución y objetivos',
          dueDate: '2024-07-15',
          documents: [],
          status: 'pending',
          isActive: false,
        },
        {
          id: 3,
          name: 'Marco Teórico - Cap.2',
          description: 'Desarrollo del marco teórico y estado del arte',
          dueDate: '2024-09-30',
          documents: [],
          status: 'pending',
          isActive: false,
        },
      ];
      setPhases(mockPhases);
    } catch (error) {
      console.error('Load phases error:', error);
    }
  };

  const value = {
    thesis,
    phases,
    advisors,
    loading,
    createThesis,
    updateThesis,
    selectAdvisor,
    loadAdvisors,
    loadThesisPhases,
  };

  return (
    <ThesisContext.Provider value={value}>
      {children}
    </ThesisContext.Provider>
  );
};

export const useThesis = () => {
  const context = useContext(ThesisContext);
  if (context === undefined) {
    throw new Error('useThesis must be used within a ThesisProvider');
  }
  return context;
};
