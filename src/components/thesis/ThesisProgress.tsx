import React, { useState, useEffect } from 'react';
import { useThesis } from '../../context/ThesisContext';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { 
  DocumentArrowUpIcon, 
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  DocumentIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';
import { GuideModal } from './GuideModal';

export const ThesisProgress: React.FC = () => {
  const { phases, loadThesisPhases } = useThesis();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [selectedPhase, setSelectedPhase] = useState<number | null>(null);

  useEffect(() => {
    loadThesisPhases();
  }, [loadThesisPhases]);

  const handleUploadDocument = (phaseId: number) => {
    setSelectedPhase(phaseId);
    setShowUploadModal(true);
  };

  const getPhaseIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-6 w-6 text-green-500" />;
      case 'in_progress':
        return <ClockIcon className="h-6 w-6 text-blue-500" />;
      default:
        return <div className="h-6 w-6 border-2 border-gray-300 rounded-full" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Progreso de Tesis</h1>
          <p className="text-gray-600">
            Seguimiento detallado de cada fase de tu proceso de tesis
          </p>
        </div>
        
        <Button
          variant="success"
          icon={<AcademicCapIcon className="h-5 w-5" />}
          onClick={() => setShowGuideModal(true)}
        >
          Guía Modelo Ejemplo
        </Button>
      </div>

      {/* Timeline de Fases */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Fases del Proyecto
          </h2>
        </div>

        <div className="p-6">
          <div className="space-y-8">
            {phases.map((phase, index) => (
              <div key={phase.id} className="relative">
                {/* Línea conectora */}
                {index < phases.length - 1 && (
                  <div className="absolute left-3 top-12 w-0.5 h-16 bg-gray-200" />
                )}

                <div className="flex items-start space-x-4">
                  {/* Icono de estado */}
                  <div className="flex-shrink-0 mt-1">
                    {getPhaseIcon(phase.status)}
                  </div>

                  {/* Contenido */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-900">
                          Fase {phase.id}: {phase.name}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {phase.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <CalendarIcon className="h-4 w-4" />
                        <span>{formatDate(phase.dueDate)}</span>
                      </div>
                    </div>

                    {/* Documentos */}
                    <div className="mt-4 bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <DocumentIcon className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm font-medium text-gray-700">
                            Documentos ({phase.documents.length})
                          </span>
                        </div>
                      </div>

                      {phase.documents.length > 0 ? (
                        <div className="space-y-2">
                          {phase.documents.map((doc) => (
                            <div
                              key={doc.id}
                              className="flex items-center justify-between p-2 bg-white rounded border"
                            >
                              <div className="flex items-center">
                                <DocumentIcon className="h-4 w-4 text-gray-400 mr-2" />
                                <span className="text-sm text-gray-700">{doc.name}</span>
                              </div>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                doc.status === 'approved' ? 'bg-green-100 text-green-800' :
                                doc.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                doc.status === 'revision' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {doc.status === 'approved' ? 'Aprobado' :
                                 doc.status === 'rejected' ? 'Rechazado' :
                                 doc.status === 'revision' ? 'En Revisión' : 'Pendiente'}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500 italic">
                          No hay documentos subidos
                        </p>
                      )}

                      <div className="mt-3">
                        <Button
                          size="sm"
                          variant="primary"
                          icon={<DocumentArrowUpIcon className="h-4 w-4" />}
                          onClick={() => handleUploadDocument(phase.id)}
                        >
                          Subir Documento
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal de Subida de Documentos */}
      <Modal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        title="Subir Documento"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 mb-4">
              Selecciona el archivo que deseas subir para la fase {selectedPhase}.
            </p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors cursor-pointer">
              <DocumentArrowUpIcon className="mx-auto h-12 w-12 text-gray-400" />
              <div className="mt-4">
                <p className="text-sm text-gray-600">
                  <span className="font-medium text-blue-600 hover:text-blue-500 cursor-pointer">
                    Haz clic para seleccionar
                  </span> o arrastra tu archivo aquí
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  PDF, DOC, DOCX hasta 10MB
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <Button
              variant="secondary"
              onClick={() => setShowUploadModal(false)}
            >
              Cancelar
            </Button>
            <Button variant="primary">
              Subir Documento
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal de Guía */}
      <GuideModal
        isOpen={showGuideModal}
        onClose={() => setShowGuideModal(false)}
      />
    </div>
  );
};
