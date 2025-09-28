import React from 'react';
import { 
  DocumentIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  XCircleIcon,
  ClockIcon,
  UserIcon 
} from '@heroicons/react/24/outline';

interface HistoryItem {
  id: string;
  action: string;
  documentName: string;
  user: string;
  userRole: 'student' | 'advisor';
  date: string;
  status?: 'approved' | 'rejected' | 'revision' | 'uploaded';
  comment?: string;
}

export const DocumentHistory: React.FC = () => {
  const historyItems: HistoryItem[] = [
    {
      id: '1',
      action: 'Documento aprobado',
      documentName: 'Plan_de_Proyecto_Final.docx',
      user: 'Ing. Jaime Gomez',
      userRole: 'advisor',
      date: '2024-09-16T10:30:00',
      status: 'approved',
      comment: 'Excelente trabajo. El plan está bien estructurado y los objetivos son claros.'
    },
    {
      id: '2',
      action: 'Documento enviado para revisión',
      documentName: 'Diagnostico_Capitulo1_v2.pdf',
      user: 'Melanie Nieves',
      userRole: 'student',
      date: '2024-09-20T14:15:00',
      status: 'revision'
    },
    {
      id: '3',
      action: 'Comentario agregado',
      documentName: 'Diagnostico_Capitulo1_v2.pdf',
      user: 'Ing. Jaime Gomez',
      userRole: 'advisor',
      date: '2024-09-22T09:45:00',
      status: 'revision',
      comment: 'Revisar la metodología propuesta en la sección 2.3. Agregar más referencias bibliográficas actualizadas.'
    },
    {
      id: '4',
      action: 'Documento subido',
      documentName: 'Marco_Teorico_Borrador.docx',
      user: 'Melanie Nieves',
      userRole: 'student',
      date: '2024-09-25T16:20:00',
      status: 'uploaded'
    },
    {
      id: '5',
      action: 'Documento rechazado',
      documentName: 'Plan_de_Proyecto_v1.docx',
      user: 'Ing. Jaime Gomez',
      userRole: 'advisor',
      date: '2024-09-10T11:00:00',
      status: 'rejected',
      comment: 'El alcance del proyecto no está bien definido. Revisar los objetivos específicos.'
    }
  ];

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'rejected':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      case 'revision':
        return <ExclamationCircleIcon className="h-5 w-5 text-yellow-500" />;
      case 'uploaded':
        return <DocumentIcon className="h-5 w-5 text-blue-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 border-green-200';
      case 'rejected': return 'bg-red-100 border-red-200';
      case 'revision': return 'bg-yellow-100 border-yellow-200';
      case 'uploaded': return 'bg-blue-100 border-blue-200';
      default: return 'bg-gray-100 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('es-ES'),
      time: date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    };
  };

  return (
    <div className="space-y-4">
      {historyItems.length === 0 ? (
        <div className="text-center py-12">
          <ClockIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No hay actividad
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            El historial aparecerá cuando subas documentos.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Timeline */}
          <div className="flow-root">
            <ul className="-mb-8">
              {historyItems.map((item, itemIdx) => (
                <li key={item.id}>
                  <div className="relative pb-8">
                    {itemIdx !== historyItems.length - 1 ? (
                      <span
                        className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                        aria-hidden="true"
                      />
                    ) : null}
                    
                    <div className="relative flex space-x-3">
                      {/* Icon */}
                      <div className={`relative px-1 ${getStatusColor(item.status)} rounded-full flex items-center justify-center h-8 w-8 border`}>
                        {getStatusIcon(item.status)}
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <p className="text-sm font-medium text-gray-900">
                                  {item.action}
                                </p>
                                {item.userRole === 'advisor' && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-800">
                                    Asesor
                                  </span>
                                )}
                              </div>
                              
                              <p className="text-sm text-gray-600 mt-1">
                                <DocumentIcon className="inline h-4 w-4 mr-1" />
                                {item.documentName}
                              </p>
                              
                              <div className="flex items-center space-x-2 mt-2 text-xs text-gray-500">
                                <UserIcon className="h-4 w-4" />
                                <span>{item.user}</span>
                                <span>•</span>
                                <span>{formatDate(item.date).date}</span>
                                <span>{formatDate(item.date).time}</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Comment */}
                          {item.comment && (
                            <div className="mt-3 p-3 bg-gray-50 rounded-md">
                              <p className="text-sm text-gray-700">
                                <strong>Comentario:</strong> {item.comment}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
