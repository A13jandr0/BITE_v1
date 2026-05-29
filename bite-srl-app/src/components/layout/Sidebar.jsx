import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Wrench, LogOut, Package, Truck } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const { role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen border-r border-slate-800 shrink-0 shadow-2xl">
      <div className="p-6">
        <h2 className="text-2xl font-bold tracking-tight">
          BITE <span className="text-blue-500">srl.</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
          {role}
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {(role === 'ADMINISTRADOR' || role === 'VENDEDOR') && (
          <button 
            onClick={() => navigate('/dashboard')}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
              location.pathname === '/dashboard' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <LayoutDashboard className="mr-3 h-5 w-5" />
            Panel Gerencial
          </button>
        )}
        
        {role === 'TECNICO' && (
          <button 
            onClick={() => navigate('/taller')}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
              location.pathname === '/taller' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Wrench className="mr-3 h-5 w-5" />
            Taller Kanban
          </button>
        )}

        {(role === 'ADMINISTRADOR' || role === 'VENDEDOR' || role === 'TECNICO') && (
          <button 
            onClick={() => navigate('/inventario')}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
              location.pathname === '/inventario' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Package className="mr-3 h-5 w-5" />
            Catálogo de Repuestos
          </button>
        )}

        {(role === 'ADMINISTRADOR' || role === 'VENDEDOR') && (
          <button 
            onClick={() => navigate('/encomiendas')}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
              location.pathname === '/encomiendas' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Truck className="mr-3 h-5 w-5" />
            Control de Encomiendas
          </button>
        )}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center px-4 py-3 text-sm font-medium text-slate-300 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}
