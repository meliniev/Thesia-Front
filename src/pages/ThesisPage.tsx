import React, { useState, useEffect } from 'react';
import { useThesis } from '../context/ThesisContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Alert } from '../components/common/Alert';
import { DocumentTextIcon, UserIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { Advisor } from '../types/thesis.types';

export const ThesisPage: React.FC = () => {
  const { user } = useAuth();
  const { thesis, advisors, createThesis, selectAdvisor, loadAdvisors } = useThesis();
  const [formData, setFormData] = useState({
    title: '',
    cycle: user?.cycle || '',
    description: '',
    selectedAdvisorId: ''
  });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Info básica, 2: Selección de asesor

  useEffect(() => {
    loadAdvisors();
    
    // Si ya hay una tesis registrada, cargar los datos
    if (thesis) {
      setFormData({
        title: thesis.title || '',
        cycle: thesis.cycle || user?.cycle || '',
        description: thesis.description || '',
        selectedAdvisorId: thesis.advisorId || ''
      });
    }
  }, [loadAdvisors, thesis, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const selectedAdvisor = advisors.find(a => a.id === formData.selectedAdvisorId);
      
      await createThesis({
        title: formData.title,
        description: formData.description,
        cycle: formData.cycle,
        advisorId: formData.selectedAdvisorId,
        advisorName: selectedAdvisor?.name
      });

      if (formData.selectedAdvisorId) {
        await selectAdvisor(formData.selectedAdvisorId);
      }

      // Marcar el perfil como completo en el contexto de auth
      if (user) {
        const updatedUser = { ...user, profileCompleted: true };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        // Recargar para actualizar el contexto
        window.location.reload();
      }

      // Marcar que acaba de completar la tesis para mostrar notificación
      localStorage.setItem('thesisJustCompleted', 'true');
      
      // Redirigir al dashboard
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 500);
      
    } catch (error) {
      console.error('Error creating thesis:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const cycles = ['V Ciclo', 'VI Ciclo'];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formulario Principal */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
            {/* Header */}
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <DocumentTextIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Mi Tesis</h2>
                <p className="text-sm text-gray-600">
                  Registra la información de tu tesis o pretesis
                </p>
              </div>
            </div>

            {/* Información de Tesis */}
            {thesis ? (
              <Alert
                type="success"
                message="Tu tesis ya está registrada. Puedes actualizar la información si es necesario."
              />
            ) : (
              <Alert
                type="info"
                message="Para continuar con el proceso, necesitas completar la información de tu tesis y elegir a tu asesor. Solo se muestran asesores con capacidad disponible."
              />
            )}

            {/* Formulario */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              <Input
                label="Título de la Tesis/Pretesis"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Sistema web de gestión y seguimiento para las tesis y pretesis"
                required
                fullWidth
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ciclo de Carrera *
                </label>
                <select
                  name="cycle"
                  value={formData.cycle}
                  onChange={handleInputChange}
                  required
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Selecciona tu ciclo</option>
                  {cycles.map(cycle => (
                    <option key={cycle} value={cycle}>{cycle}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción del Proyecto *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Sistema web para gestionar y dar seguimiento a tesis y pre-tesis, facilitando la organización, el monitoreo de avances y la comunicación entre estudiantes y asesores."
                  required
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  loading={loading}
                  disabled={!formData.selectedAdvisorId}
                >
                  {thesis ? 'Guardar Cambios' : 'Registrar Tesis y Asesor'}
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Selección de Asesor */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Seleccionar Asesor
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Solo se muestran asesores con capacidad disponible
            </p>

            <div className="space-y-3">
              {advisors.map((advisor) => (
                <div
                  key={advisor.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    formData.selectedAdvisorId === advisor.id
                      ? 'border-blue-500 bg-blue-50'
                      : advisor.available
                      ? 'border-gray-200 hover:border-gray-300'
                      : 'border-gray-100 bg-gray-50 cursor-not-allowed'
                  }`}
                  onClick={() => {
                    if (advisor.available) {
                      setFormData(prev => ({
                        ...prev,
                        selectedAdvisorId: advisor.id
                      }));
                    }
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center">
                        <UserIcon className="h-5 w-5 text-gray-400 mr-2" />
                        <h4 className="font-medium text-gray-900">
                          {advisor.name}
                        </h4>
                        {formData.selectedAdvisorId === advisor.id && (
                          <CheckCircleIcon className="h-5 w-5 text-blue-600 ml-2" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {advisor.specialization}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {advisor.email}
                      </p>
                      
                      <div className="mt-2">
                        {advisor.available ? (
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-green-600 font-medium">
                              Seleccionar
                            </span>
                            <span className="text-xs text-gray-500">
                              {advisor.currentStudents}/{advisor.maxStudents}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-red-600 font-medium">
                            No disponible ({advisor.currentStudents}/{advisor.maxStudents})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {formData.selectedAdvisorId && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-sm text-green-800 font-medium">
                    Asesor seleccionado
                  </span>
                </div>
                <p className="text-xs text-green-700 mt-1">
                  {advisors.find(a => a.id === formData.selectedAdvisorId)?.name}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
