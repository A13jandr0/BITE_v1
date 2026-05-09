import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { TrendingUp, Users, DollarSign } from 'lucide-react';

export default function Dashboard() {
  const { role } = useAuth();

  if (role !== 'ADMINISTRADOR' && role !== 'VENDEDOR') {
    return <Navigate to="/taller" replace />;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Bienvenido al Panel Gerencial y de Ventas</h1>
        <p className="text-slate-500 mt-2 text-lg">Resumen de métricas y operaciones logísticas.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Ventas del Mes', value: '$24,500', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-100' },
          { title: 'Nuevos Clientes', value: '+142', icon: Users, color: 'text-blue-500', bg: 'bg-blue-100' },
          { title: 'Crecimiento', value: '+18%', icon: TrendingUp, color: 'text-indigo-500', bg: 'bg-indigo-100' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.title}</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
            </div>
            <div className={`p-4 rounded-xl ${stat.bg}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
