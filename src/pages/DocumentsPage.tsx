import React, { useState } from 'react';
import { DocumentsList } from '../components/documents/DocumentsList';
import { DocumentUpload } from '../components/documents/DocumentUpload';
import { DocumentHistory } from '../components/documents/DocumentHistory';
import { Button } from '../components/common/Button';
import { 
  FolderIcon, 
  DocumentArrowUpIcon, 
  ClockIcon,
  DocumentTextIcon 
} from '@heroicons/react/24/outline';

export const DocumentsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'list' | 'upload' | 'history'>('list');

  const tabs = [
    { id: 'list' as const, name: 'Mis Documentos', icon: FolderIcon },
    { id: 'upload' as const, name: 'Subir Documento', icon: DocumentArrowUpIcon },
    { id: 'history' as const, name: 'Historial', icon: ClockIcon },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Documentos</h1>
          <p className="text-gray-600">
            Gestiona todos tus documentos de tesis por fases
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <DocumentTextIcon className="h-6 w-6 text-blue-600" />
          <span className="text-sm font-medium text-gray-700">
            Total: 12 documentos
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="mr-2 h-5 w-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'list' && <DocumentsList />}
          {activeTab === 'upload' && <DocumentUpload />}
          {activeTab === 'history' && <DocumentHistory />}
        </div>
      </div>
    </div>
  );
};
