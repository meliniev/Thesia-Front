import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  ChartBarIcon, 
  DocumentTextIcon, 
  FolderIcon,
  UserGroupIcon,
  CalendarIcon,
  BellIcon,
  ArrowRightOnRectangleIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../context/AuthContext';
import { clsx } from 'clsx';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navigation = [
    { name: 'Inicio', href: '/dashboard', icon: HomeIcon },
    { name: 'Progreso', href: '/progress', icon: ChartBarIcon },
    { name: 'Mi Tesis', href: '/thesis', icon: DocumentTextIcon },
    { name: 'Documentos', href: '/documents', icon: FolderIcon },
    { name: 'Mi Asesor', href: '/advisor', icon: UserGroupIcon },
    { name: 'Notificaciones', href: '/notifications', icon: BellIcon },
  ];

  // Verificar si el perfil está completo para bloquear navegación
  const isProfileComplete = user?.profileCompleted;

  return (
    <div className="flex flex-col w-64 bg-blue-600">
      {/* Logo */}
      <div className="flex items-center justify-center h-20 bg-blue-700">
        <div className="flex items-center space-x-2">
          <div className="bg-white p-2 rounded-lg">
            <DocumentTextIcon className="h-6 w-6 text-blue-600" />
          </div>
          <span className="text-white text-xl font-bold">THESIA</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          const isDisabled = !isProfileComplete && item.href !== '/dashboard' && item.href !== '/thesis';
          
          return (
            <NavLink
              key={item.name}
              to={isDisabled ? '#' : item.href}
              className={clsx(
                'sidebar-link group flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors',
                isActive && 'bg-blue-700 text-white',
                !isActive && 'text-blue-100 hover:bg-blue-700 hover:text-white',
                isDisabled && 'opacity-50 cursor-not-allowed hover:bg-transparent'
              )}
              onClick={(e) => {
                if (isDisabled) {
                  e.preventDefault();
                }
              }}
            >
              <item.icon
                className={clsx(
                  'mr-3 h-5 w-5 flex-shrink-0',
                  isActive ? 'text-white' : 'text-blue-300'
                )}
              />
              {item.name}
              {isDisabled && (
                <span className="ml-auto">🔒</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="border-t border-blue-500 p-4">
        <div className="flex items-center space-x-3 mb-4">
          <UserCircleIcon className="h-10 w-10 text-blue-200" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {user?.name || 'Usuario'}
            </p>
            <p className="text-xs text-blue-200 truncate">
              Estudiante
            </p>
          </div>
        </div>
        
        <button
          onClick={logout}
          className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-blue-100 hover:text-white hover:bg-blue-700 rounded-lg transition-colors"
        >
          <ArrowRightOnRectangleIcon className="mr-2 h-4 w-4" />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};