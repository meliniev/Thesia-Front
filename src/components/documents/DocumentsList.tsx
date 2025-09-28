import React from 'react';
import { 
  DocumentIcon, 
  EyeIcon, 
  ArrowDownTrayIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  XCircleIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';
import { Button } from '../common/Button';

interface Document {
  id: string;
  name: string;
  phase: number;
  phaseName: string;
  status: 'approved' | 'pending' | 'rejected' | 'revision';
  uploadDate: string;
  size: string;
  type: string;
}

export const DocumentsList: React.FC = () => {
  const documents: Document[] = [
    {
      id: '1',
      name: 'Plan_de_Proyecto_Final.docx',
      phase: 1,
      phaseName: 'Plan de Proyecto',
      status: 'approved',
      uploadDate: '2024-09-15',
      size: '1.2 MB',
      type: 'application/docx'
    },
    {
      id: '2',
      name: 'Diagnostico_Capitulo1_v2.pdf',
      phase: 2,
      phaseName: 'Diagnóstico - Cap.1',
      status: 'revision',
      uploadDate: '2024-09-20',
      size: '890 KB',
      type: 'application/pdf'
    },
    {
      id: '3',
      name: 'Marco_Teorico_Borrador.docx',
      phase: 3,
      phaseName: 'Marco Teórico - Cap.2',
      status: 'pending',
      uploadDate: '2024-09-25',
      size: '1.5 MB',
      type: 'application/docx'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'revision':
        return <ExclamationCircleIcon className="h-5 w-5 text-yellow-500" />;
      case 'rejected':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved': return 'Aprobado';
      case 'revision': return 'En Revisión';
      case 'rejected': return 'Rechazado';
      default: return 'Pendiente';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'revision': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-4">
      {documents.length === 0 ? (
        <div className="text-center py-12">
          <DocumentIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No hay documentos
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Comienza subiendo tu primer documento.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <DocumentIcon className="h-8 w-8 text-blue-500" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {doc.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Fase {doc.phase}: {doc.phaseName}
                    </p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      <span>{new Date(doc.uploadDate).toLocaleDateString('es-ES')}</span>
                      <span>{doc.size}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  {/* Estado */}
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(doc.status)}
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(doc.status)}`}>
                      {getStatusText(doc.status)}
                    </span>
                  </div>

                  {/* Acciones */}
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      icon={<EyeIcon className="h-4 w-4" />}
                    >
                      Ver
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      icon={<ArrowDownTrayIcon className="h-4 w-4" />}
                    >
                      Descargar
                    </Button>
                  </div>
                </div>
              </div>

              {/* Comentarios si los hay */}
              {doc.status === 'revision' && (
                <div className="mt-3 p-3 bg-yellow-50 rounded-md">
                  <p className="text-sm text-yellow-800">
                    <strong>Comentario del asesor:</strong> Revisar la metodología propuesta en la sección 2.3. 
                    Agregar más referencias bibliográficas actualizadas.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
