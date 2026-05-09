import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Wrench } from 'lucide-react';

export default function Taller() {
  const { role } = useAuth();

  if (role !== 'TECNICO' && role !== 'ADMINISTRADOR') {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Bienvenido al Tablero Kanban de Reparaciones</h1>
        <p className="text-slate-500 mt-2 text-lg">Gestiona el estado de los equipos técnicos.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Kanban Columns Mock */}
        {['Pendientes', 'En Proceso', 'Terminados'].map((status, i) => (
          <div key={i} className="bg-slate-100/50 rounded-2xl p-4 border border-slate-200 min-h-[500px]">
            <h3 className="font-semibold text-slate-700 flex items-center mb-4">
              <div className={`w-2 h-2 rounded-full mr-2 ${i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-blue-500' : 'bg-emerald-500'}`}></div>
              {status}
            </h3>
            
            {/* Mock Card */}
            {i === 0 && (
              <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 cursor-pointer hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-slate-500">#REP-001</span>
                  <span className="px-2 py-1 bg-red-100 text-red-600 rounded-md text-xs font-bold">Alta</span>
                </div>
                <h4 className="font-semibold text-slate-800 text-sm">Laptop HP Pavilion</h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">Pantalla rota y no enciende tras caída.</p>
                <div className="mt-3 flex items-center text-xs text-slate-400">
                  <Wrench className="w-3 h-3 mr-1" />
                  Diag. Pendiente
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
