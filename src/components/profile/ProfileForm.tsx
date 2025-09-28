import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Alert } from '../common/Alert';
import { UserIcon, InformationCircleIcon } from '@heroicons/react/24/outline';

export const ProfileForm: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    studentCode: user?.studentCode || '',
    fullName: user?.name || '',
    career: user?.career || '',
    cycle: user?.cycle || ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const careers = [
    'Diseño y Desarrollo de Software',
    'Redes y Comunicaciones',
    'Administración de Redes y Comunicaciones',
    'Mecatrónica Industrial',
    'Mantenimiento de Maquinaria de Planta'
  ];

  const cycles = [
    'I Ciclo', 'II Ciclo', 'III Ciclo', 'IV Ciclo', 'V Ciclo', 'VI Ciclo'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateProfile({
        studentCode: formData.studentCode,
        name: formData.fullName,
        career: formData.career,
        cycle: formData.cycle,
        profileCompleted: true
      });
      setSuccess(true);
      
      // Redirigir al dashboard después de 2 segundos
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 2000);
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto">
        <Alert
          type="success"
          title="¡Perfil Completado!"
          message="Tu información ha sido guardada exitosamente. Serás redirigido al dashboard."
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow p-6">
        {/* Header */}
        <div className="flex items-center mb-6">
          <div className="bg-blue-100 p-3 rounded-full mr-4">
            <UserIcon className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Mi Perfil</h2>
            <p className="text-sm text-gray-600">
              Completa tu información personal para continuar
            </p>
          </div>
        </div>

        {/* Información requerida */}
        <Alert
          type="info"
          message="Para acceder al sistema completo, necesitas completar todos los campos obligatorios. Esta información será utilizada para personalizar tu experiencia y gestionar tu proceso de tesis."
        />

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Código de Estudiante"
              name="studentCode"
              value={formData.studentCode}
              onChange={handleInputChange}
              placeholder="117006"
              required
              fullWidth
            />

            <Input
              label="Nombres Completos"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Melanie Nieves"
              required
              fullWidth
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Carrera *
              </label>
              <select
                name="career"
                value={formData.career}
                onChange={handleInputChange}
                required
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Selecciona tu carrera</option>
                {careers.map(career => (
                  <option key={career} value={career}>{career}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ciclo Actual *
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
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              variant="primary"
              loading={loading}
              icon={<InformationCircleIcon className="h-4 w-4" />}
            >
              Guardar y Continuar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
