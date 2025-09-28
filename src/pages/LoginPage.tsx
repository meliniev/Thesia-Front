import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Alert } from '../components/common/Alert';
import { DocumentTextIcon } from '@heroicons/react/24/outline';

export const LoginPage: React.FC = () => {
  const { login, isAuthenticated, loading } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  // Si ya está autenticado, redirigir al dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validar dominio @tecsup.edu.pe
    if (!formData.email.endsWith('@tecsup.edu.pe')) {
      setError('Solo se permite el acceso con correos institucionales @tecsup.edu.pe');
      return;
    }

    try {
      await login(formData);
    } catch (err) {
      setError('Credenciales inválidas. Por favor, intenta nuevamente.');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-gray-50"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/assets/tecsup-background.jpg')`
      }}
    >
      <div className="max-w-md w-full mx-4">
        {/* Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Logo y título */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <DocumentTextIcon className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-blue-600 mb-2">THESIA</h1>
            <p className="text-gray-600 text-sm">
              Gestor de Tesis y Pretesis - TECSUP Centro
            </p>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert 
                type="error" 
                message={error}
                onClose={() => setError('')}
              />
            )}

            <Input
              label="Correo Institucional"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="ejemplo@tecsup.edu.pe"
              required
              fullWidth
            />

            <Input
              label="Contraseña"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Ingresa tu contraseña"
              required
              fullWidth
            />

            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={loading}
              className="mt-6"
            >
              Continuar con Gmail
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500">
              Plataforma exclusiva para estudiantes y docentes de TECSUP
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
