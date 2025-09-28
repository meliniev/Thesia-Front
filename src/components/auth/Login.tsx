import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validar dominio @tecsup.edu.pe
    if (!email.endsWith('@tecsup.edu.pe')) {
      alert('Solo se permiten correos con dominio @tecsup.edu.pe');
      return;
    }

    // Aquí implementarás la integración con Google Auth
    try {
      // TODO: Integrar con backend - auth service
      // await authService.loginWithGoogle();
      navigate('/profile');
    } catch (error) {
      console.error('Error durante el login:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <img
            className="mx-auto h-12 w-auto"
            src="/assets/logo.png"
            alt="Thesia Logo"
          />
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            THESIA
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Gestor de Tesis y PreTesis - TECSUP Centro
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm -space-y-px">
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                {/* Google Icon */}
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  {/* Add Google icon SVG path */}
                </svg>
              </span>
              Continuar con Gmail
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;