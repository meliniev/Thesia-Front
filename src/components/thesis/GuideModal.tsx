import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { 
  DocumentArrowDownIcon, 
  StarIcon,
  EyeIcon,
  DocumentTextIcon 
} from '@heroicons/react/24/outline';
import { GuideTemplate } from '../../types/thesis.types';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  // Mock data para las plantillas
  const templates: GuideTemplate[] = [
    {
      id: '1',
      name: 'Plan_De_Proyecto_Modelo',
      description: 'Plantilla oficial para estructurar tu documento de tesis',
      phase: 1,
      fileName: 'Plan_De_Proyecto_Modelo.docx',
      size: '1.2 MB',
      rating: 4.9,
      downloads: 2100,
      url: '/templates/plan-proyecto-modelo.docx'
    },
    {
      id: '2',
      name: 'Diagnóstico_Solución_Cap1',
      description: 'Guía para desarrollar el diagnóstico y la solución - Capítulo 1',
      phase: 2,
      fileName: 'Diagnostico_Solucion_Cap1.docx',
      size: '850 KB',
      rating: 4.7,
      downloads: 1890,
      url: '/templates/diagnostico-cap1.docx'
    },
    {
      id: '3',
      name: 'Marco_Teórico_Cap2',
      description: 'Plantilla para el desarrollo del marco teórico - Capítulo 2',
      phase: 3,
      fileName: 'Marco_Teorico_Cap2.docx',
      size: '920 KB',
      rating: 4.8,
      downloads: 1750,
      url: '/templates/marco-teorico-cap2.docx'
    }
  ];

  const handleDownload = (template: GuideTemplate) => {
    // TODO: Implementar descarga real
    console.log('Downloading:', template.fileName);
    // Simular descarga
    const link = document.createElement('a');
    link.href = template.url;
    link.download = template.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <StarIcon
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Recurso de guía para el Plan de Proyecto"
      size="xl"
    >
      <div className="space-y-6">
        <div className="text-center">
          <p className="text-gray-600">
            Guía de documento para realizar correctamente las fases del proyecto de tesis
          </p>
        </div>

        {/* Lista de Plantillas */}
        <div className="space-y-4">
          {templates.map((template) => (
            <div
              key={template.id}
              className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start space-x-4">
                {/* Icono */}
                <div className="flex-shrink-0">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <DocumentTextIcon className="h-8 w-8 text-blue-600" />
                  </div>
                </div>

                {/* Contenido */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900 mb-1">
                        {template.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {template.description}
                      </p>

                      {/* Información del archivo */}
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Tamaño: {template.size}</span>
                        
                        <div className="flex items-center space-x-1">
                          {renderStars(template.rating)}
                          <span className="ml-1">{template.rating}</span>
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <EyeIcon className="h-4 w-4" />
                          <span>{template.downloads.toLocaleString()} descargas</span>
                        </div>
                      </div>
                    </div>

                    {/* Badge de fase */}
                    <div className="flex-shrink-0 ml-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Plantillas
                      </span>
                    </div>
                  </div>

                  {/* Botón de descarga */}
                  <div className="mt-4">
                    <Button
                      variant="primary"
                      size="sm"
                      icon={<DocumentArrowDownIcon className="h-4 w-4" />}
                      onClick={() => handleDownload(template)}
                      fullWidth
                    >
                      Descargar
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer con información adicional */}
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <DocumentTextIcon className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-blue-900">
                ¿Necesitas ayuda adicional?
              </h4>
              <p className="text-sm text-blue-700 mt-1">
                Estas plantillas están diseñadas según los estándares académicos de TECSUP. 
                Si tienes dudas, contacta a tu asesor asignado.
              </p>
            </div>
          </div>
        </div>

        {/* Acciones del modal */}
        <div className="flex justify-end">
          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cerrar
          </Button>
        </div>
      </div>
    </Modal>
  );
};