import React, { useState } from 'react';
import { Button } from '../components/common/Button';
import { 
  UserIcon, 
  EnvelopeIcon, 
  PhoneIcon, 
  ChatBubbleLeftIcon,
  CalendarIcon,
  StarIcon,
  AcademicCapIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

export const AdvisorPage: React.FC = () => {
  const [showContactModal, setShowContactModal] = useState(false);
  
  // Mock data del asesor
  const advisor = {
    id: '1',
    name: 'Ing. Jaime Gomez',
    email: 'jgomez@tecsup.edu.pe',
    phone: '+51 999 888 777',
    specialization: 'Desarrollo Web (JT7 Tesis)',
    experience: '8 años',
    currentStudents: 2,
    maxStudents: 7,
    rating: 4.8,
    totalReviews: 45,
    avatar: '/avatars/jaime-gomez.jpg',
    bio: 'Ingeniero de Software con más de 8 años de experiencia en desarrollo web y gestión de proyectos tecnológicos. Especializado en metodologías ágiles y arquitecturas modernas.',
    expertise: ['React', 'Node.js', 'Bases de Datos', 'Metodologías Ágiles', 'Arquitectura de Software'],
    availability: {
      monday: '14:00 - 18:00',
      tuesday: '10:00 - 12:00, 14:00 - 18:00',
      wednesday: '14:00 - 18:00',
      thursday: '10:00 - 12:00, 14:00 - 18:00',
      friday: '14:00 - 17:00'
    }
  };

  const recentActivity = [
    {
      id: '1',
      action: 'Comentario en documento',
      document: 'Diagnóstico Capítulo 1',
      date: '2024-09-22',
      time: '09:45'
    },
    {
      id: '2',
      action: 'Documento aprobado',
      document: 'Plan de Proyecto Final',
      date: '2024-09-16',
      time: '10:30'
    },
    {
      id: '3',
      action: 'Reunión programada',
      document: 'Revisión de avances',
      date: '2024-09-14',
      time: '15:00'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mi Asesor</h1>
        <p className="text-gray-600">
          Información y comunicación con tu asesor de tesis
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Información del Asesor */}
        <div className="lg:col-span-2 space-y-6">
          {/* Perfil Principal */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                  <UserIcon className="w-10 h-10 text-blue-600" />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{advisor.name}</h2>
                    <p className="text-blue-600 font-medium">{advisor.specialization}</p>
                    <p className="text-gray-500 text-sm mt-1">
                      {advisor.experience} de experiencia • {advisor.currentStudents}/{advisor.maxStudents} estudiantes
                    </p>
                    
                    {/* Rating */}
                    <div className="flex items-center mt-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(advisor.rating) 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        {advisor.rating} ({advisor.totalReviews} reseñas)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <div className="mt-4">
                  <p className="text-gray-700 text-sm">{advisor.bio}</p>
                </div>

                {/* Especialidades */}
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Áreas de Especialidad</h4>
                  <div className="flex flex-wrap gap-2">
                    {advisor.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actividad Reciente */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Actividad Reciente</h3>
            
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0">
                    <ClockIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.document}</p>
                  </div>
                  <div className="text-xs text-gray-500">
                    {activity.date} • {activity.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel Lateral */}
        <div className="space-y-6">
          {/* Contacto Rápido */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contacto</h3>
            
            <div className="space-y-3">
              <Button
                variant="primary"
                fullWidth
                icon={<ChatBubbleLeftIcon className="h-5 w-5" />}
                onClick={() => setShowContactModal(true)}
              >
                Enviar Mensaje
              </Button>
              
              <Button
                variant="secondary"
                fullWidth
                icon={<EnvelopeIcon className="h-5 w-5" />}
              >
                Enviar Email
              </Button>
              
              <Button
                variant="secondary"
                fullWidth
                icon={<CalendarIcon className="h-5 w-5" />}
              >
                Agendar Reunión
              </Button>
            </div>

            {/* Información de Contacto */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                  <span className="text-sm text-gray-600">{advisor.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <PhoneIcon className="h-5 w-5 text-gray-400" />
                  <span className="text-sm text-gray-600">{advisor.phone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Horarios de Atención */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              <CalendarIcon className="inline h-5 w-5 mr-2" />
              Horarios de Atención
            </h3>
            
            <div className="space-y-2">
              {Object.entries(advisor.availability).map(([day, hours]) => (
                <div key={day} className="flex justify-between text-sm">
                  <span className="capitalize font-medium text-gray-700">
                    {day === 'monday' ? 'Lunes' :
                     day === 'tuesday' ? 'Martes' :
                     day === 'wednesday' ? 'Miércoles' :
                     day === 'thursday' ? 'Jueves' : 'Viernes'}
                  </span>
                  <span className="text-gray-600">{hours}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-3 bg-green-50 rounded-lg">
              <p className="text-xs text-green-700">
                💡 Disponible para consultas rápidas por email las 24 horas
              </p>
            </div>
          </div>

          {/* Estadísticas */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Estadísticas</h3>
            
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">15</div>
                <div className="text-sm text-gray-600">Documentos Revisados</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">2.5</div>
                <div className="text-sm text-gray-600">días promedio de respuesta</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">8</div>
                <div className="text-sm text-gray-600">Reuniones Realizadas</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Contacto */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Enviar Mensaje</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Asunto
                </label>
                <input
                  type="text"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ej: Consulta sobre Marco Teórico"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mensaje
                </label>
                <textarea
                  rows={4}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Escribe tu mensaje aquí..."
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <Button
                variant="secondary"
                onClick={() => setShowContactModal(false)}
              >
                Cancelar
              </Button>
              <Button variant="primary">
                Enviar Mensaje
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};