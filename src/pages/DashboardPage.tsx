import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useThesis } from '../context/ThesisContext';
import { Alert } from '../components/common/Alert';
import { Button } from '../components/common/Button';
import { 
  DocumentArrowUpIcon, 
  UserGroupIcon, 
  CalendarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import { ProfileForm } from '../components/profile/ProfileForm';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { thesis } = useThesis();
  const [showProfileSuccess, setShowProfileSuccess] = useState(false);
  const [showThesisPending, setShowThesisPending] = useState(false);

  useEffect(() => {
    // Mostrar notificación de tesis registrada si acaba de completarla
    const thesisJustCompleted = localStorage.getItem('thesisJustCompleted');
    if (thesisJustCompleted && user?.profileCompleted && thesis) {
      setShowProfileSuccess(true);
      localStorage.removeItem('thesisJustCompleted');
      
      // Auto-ocultar después de 3 segundos con animación hacia la izquierda
      setTimeout(() => {
        const alertElement = document.getElementById('success-alert');
        if (alertElement) {
          alertElement.style.transform = 'translateX(-100%)';
          alertElement.style.opacity = '0';
          setTimeout(() => setShowProfileSuccess(false), 300);
        }
      }, 3000);
    }

    // Solo mostrar advertencia si NO hay tesis registrada Y el perfil está completo
    if (user?.profileCompleted && !thesis) {
      setShowThesisPending(true);
    } else {
      setShowThesisPending(false);
    }
  }, [user, thesis]);

  // Si el perfil no está completo, mostrar formulario obligatorio
  if (!user?.profileCompleted) {
    return (
      <div className="space-y-6">
        <Alert
          type="warning"
          title="Perfil Incompleto"
          message="Debes completar tu perfil antes de acceder a las funcionalidades del sistema."
          bounce={true}
        />
        <ProfileForm />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Notificación de perfil completo */}
      {showProfileSuccess && (
        <div
          id="success-alert"
          className="bg-green-50 border border-green-200 rounded-lg p-4 transition-all duration-300 ease-in-out"
        >
          <div className="flex items-center">
            <CheckCircleIcon className="h-5 w-5 text-green-400 mr-3" />
            <div className="flex-1">
              <h3 className="text-sm font-medium text-green-800">¡Información completada!</h3>
              <p className="text-sm text-green-700 mt-1">
                Tu tesis y asesor han sido registrados correctamente. Ahora puedes acceder a todas las funcionalidades.
              </p>
            </div>
            <button
              onClick={() => setShowProfileSuccess(false)}
              className="text-green-400 hover:text-green-600 ml-4"
            >
              <XCircleIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Advertencia de tesis pendiente */}
      {showThesisPending && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 bounce-warning">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400 mr-3" />
            <div className="flex-1">
              <h3 className="text-sm font-medium text-yellow-800">
                Información de Tesis Pendiente
              </h3>
              <p className="text-sm text-yellow-700 mt-1">
                Debes registrar la información de tu tesis o pretesis para acceder a todas las funcionalidades.{' '}
                <button
                  onClick={() => window.location.href = '/thesis'}
                  className="underline font-medium hover:text-yellow-900 transition-colors"
                >
                  Registrar ahora
                </button>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Header de Bienvenida */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              ¡Bienvenida {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-gray-600">
              Aquí tienes un resumen de tu progreso y próximas tareas.
            </p>
          </div>
          {thesis && (
            <div className="hidden md:block">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {thesis.currentPhase}
                  </div>
                  <div className="text-sm text-blue-600">
                    Fase Actual
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Layout de 2 columnas cuando hay tesis registrada */}
      {thesis && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Información de Tesis - Columna izquierda */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 p-2 rounded-full mr-3">
                  <CheckCircleIcon className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Mi Tesis</h2>
                  <p className="text-sm text-gray-600">Tesis registrada exitosamente</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-gray-700">Título de la Tesis</span>
                  <p className="text-sm text-gray-900 mt-1">{thesis.title}</p>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-700">Ciclo</span>
                  <p className="text-sm text-gray-900 mt-1">{thesis.cycle}</p>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-700">Descripción</span>
                  <p className="text-sm text-gray-900 mt-1">{thesis.description}</p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <button
                  onClick={() => window.location.href = '/thesis'}
                  className="text-blue-600 text-sm hover:text-blue-800 font-medium"
                >
                  Editar Información
                </button>
              </div>
            </div>
          </div>

          {/* Mi Asesor Asignado - Columna derecha */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-center">
                <div className="bg-blue-100 p-3 rounded-full mx-auto mb-3 w-fit">
                  <UserIcon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Mi Asesor Asignado</h3>
                
                {thesis.advisorName && (
                  <div className="space-y-3">
                    <div className="text-center">
                      <p className="font-medium text-gray-900">Ing. {thesis.advisorName}</p>
                      <p className="text-sm text-gray-600">Ingeniería de Software</p>
                      <p className="text-sm text-blue-600">jgomez@tecsup.edu.pe</p>
                    </div>
                    
                    <div className="text-center pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-500 mb-3">
                        Especialista en gestión de proyectos y metodologías ágiles en el desarrollo de software educativo.
                      </p>
                      
                      <Button
                        variant="primary"
                        size="sm"
                        fullWidth
                        onClick={() => window.location.href = '/advisor'}
                      >
                        Contactar Asesor
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Progreso de Tesis */}
      {thesis && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Progreso de Tesis
            </h2>
            <span className="text-sm text-gray-500">
              Fase {thesis.currentPhase} de {thesis.totalPhases}
            </span>
          </div>
        
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">{thesis.title}</h3>
                <p className="text-sm text-gray-600">{thesis.description}</p>
              </div>
            </div>
            
            {/* Barra de progreso */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${((thesis.currentPhase - 1) / (thesis.totalPhases - 1)) * 100}%` 
                }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 text-right">
              {Math.round(((thesis.currentPhase - 1) / (thesis.totalPhases - 1)) * 100)}% completado
            </p>
          </div>
        </div>
      )}

      {/* Acciones Rápidas */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Acciones Rápidas
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            variant="primary"
            fullWidth
            icon={<DocumentArrowUpIcon className="h-5 w-5" />}
            onClick={() => window.location.href = '/documents'}
          >
            Subir Documento
          </Button>
          
          <Button
            variant="secondary"
            fullWidth
            icon={<UserGroupIcon className="h-5 w-5" />}
            onClick={() => window.location.href = '/advisor'}
          >
            Contactar Asesor
          </Button>
        </div>
      </div>

      {/* Actividad Reciente */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Actividad Reciente
        </h2>
        
        <div className="text-center py-8">
          <p className="text-sm text-gray-500">
            Aún no cuentas con actividades
          </p>
          <button className="text-blue-600 text-sm hover:text-blue-800 mt-2">
            Ver toda la actividad
          </button>
        </div>
      </div>
    </div>
  );
};
