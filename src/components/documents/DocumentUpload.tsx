import React, { useState, useRef } from 'react';
import { Button } from '../common/Button';
import { Alert } from '../common/Alert';
import { 
  DocumentArrowUpIcon, 
  XMarkIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline';

export const DocumentUpload: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedPhase, setSelectedPhase] = useState<number>(1);
  const [description, setDescription] = useState('');
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const phases = [
    { id: 1, name: 'Fase 1: Plan de Proyecto' },
    { id: 2, name: 'Fase 2: Diagnóstico de la Solución - Cap.1' },
    { id: 3, name: 'Fase 3: Marco Teórico - Cap.2' },
    { id: 4, name: 'Fase 4: Desarrollo de la Solución - Cap.3' },
    { id: 5, name: 'Fase 5: Implementación y Pruebas - Cap.4' },
  ];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validar tipo de archivo
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        alert('Solo se permiten archivos PDF, DOC y DOCX');
        return;
      }
      
      // Validar tamaño (10MB máximo)
      if (file.size > 10 * 1024 * 1024) {
        alert('El archivo no debe exceder 10MB');
        return;
      }
      
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    
    setUploading(true);
    try {
      // TODO: Implementar subida real al backend
      // const formData = new FormData();
      // formData.append('file', selectedFile);
      // formData.append('phase', selectedPhase.toString());
      // formData.append('description', description);
      // await documentService.uploadDocument(formData);
      
      // Simulación
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSuccess(true);
      setSelectedFile(null);
      setDescription('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error('Error uploading file:', error);
    } finally {
      setUploading(false);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {success && (
        <Alert
          type="success"
          title="¡Documento subido exitosamente!"
          message="Tu documento ha sido enviado y está siendo revisado por tu asesor."
        />
      )}

      {/* Selección de Fase */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Selecciona la Fase *
        </label>
        <select
          value={selectedPhase}
          onChange={(e) => setSelectedPhase(Number(e.target.value))}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          {phases.map((phase) => (
            <option key={phase.id} value={phase.id}>
              {phase.name}
            </option>
          ))}
        </select>
      </div>

      {/* Área de Subida */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Documento *
        </label>
        
        {!selectedFile ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer"
          >
            <DocumentArrowUpIcon className="mx-auto h-12 w-12 text-gray-400" />
            <div className="mt-4">
              <p className="text-sm text-gray-600">
                <span className="font-medium text-blue-600 hover:text-blue-500">
                  Haz clic para seleccionar
                </span> o arrastra tu archivo aquí
              </p>
              <p className="text-xs text-gray-500 mt-1">
                PDF, DOC, DOCX hasta 10MB
              </p>
            </div>
          </div>
        ) : (
          <div className="border border-gray-300 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <DocumentArrowUpIcon className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500">{formatFileSize(selectedFile.size)}</p>
                </div>
              </div>
              <button
                onClick={removeFile}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Descripción opcional */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Descripción (Opcional)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Describe brevemente el contenido del documento o cambios realizados..."
        />
      </div>

      {/* Botón de subida */}
      <div className="flex justify-end">
        <Button
          onClick={handleUpload}
          variant="primary"
          loading={uploading}
          disabled={!selectedFile}
          icon={<DocumentArrowUpIcon className="h-5 w-5" />}
        >
          {uploading ? 'Subiendo...' : 'Subir Documento'}
        </Button>
      </div>

      {/* Información adicional */}
      <div className="bg-blue-50 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CheckCircleIcon className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-blue-900">
              Proceso de Revisión
            </h4>
            <p className="text-sm text-blue-700 mt-1">
              Una vez subido, tu asesor recibirá una notificación y tendrá hasta 7 días para revisar y comentar tu documento.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
