import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThesisProvider } from './context/ThesisContext';
import { Layout } from './components/layout/Layout';
import { PrivateRoute } from './components/auth/PrivateRoute';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { ThesisPage } from './pages/ThesisPage';
import { ProgressPage } from './pages/ProgressPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { AdvisorPage } from './pages/AdvisorPage';
import { NotificationsPage } from './pages/NotificationsPage';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <ThesisProvider>
        <Router>
          <Routes>
            {/* Ruta pública */}
            <Route path="/login" element={<LoginPage />} />
            
            {/* Rutas privadas */}
            <Route
              path="/*"
              element={
                <PrivateRoute>
                  <Layout>
                    <Routes>
                      <Route path="/" element={<Navigate to="/dashboard" replace />} />
                      <Route path="/dashboard" element={<DashboardPage />} />
                      <Route path="/thesis" element={<ThesisPage />} />
                      <Route path="/progress" element={<ProgressPage />} />
                      
                      {/* Rutas temporales (por implementar) */}
                      <Route path="/documents" element={<DocumentsPage />} />
                      <Route path="/advisor" element={<AdvisorPage />} />
                      <Route path="/notifications" element={<NotificationsPage />} />
                      
                      {/* Página 404 */}
                      <Route path="*" element={<div className="text-center py-12"><h2 className="text-xl font-semibold text-gray-700">Página no encontrada</h2><p className="text-gray-500 mt-2">La página que buscas no existe</p></div>} />
                    </Routes>
                  </Layout>
                </PrivateRoute>
              }
            />
          </Routes>
        </Router>
      </ThesisProvider>
    </AuthProvider>
  );
}

export default App;
