import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Shield, ShoppingBag, Wrench } from 'lucide-react';

export default function Staff() {
  const [staff, setStaff] = useState([
    { id: 1, name: 'Admin Principal', role: 'Administrador', sucursal: 'Central (La Paz)', lastAccess: 'Hace 5 min', active: true, icon: <Shield size={16} /> },
    { id: 2, name: 'Ana Valdez', role: 'Vendedor', sucursal: 'Local Pantallas', lastAccess: 'Hace 1 hora', active: true, icon: <ShoppingBag size={16} /> },
    { id: 3, name: 'Carlos Torres', role: 'Vendedor', sucursal: 'Local Baterías', lastAccess: 'Ayer', active: true, icon: <ShoppingBag size={16} /> },
    { id: 4, name: 'Miguel Rojas', role: 'Técnico', sucursal: 'Local Herramientas', lastAccess: 'Hace 3 horas', active: true, icon: <Wrench size={16} /> },
    { id: 5, name: 'Laura Mendez', role: 'Vendedor', sucursal: 'Partes Pequeñas', lastAccess: 'Hace 2 días', active: false, icon: <ShoppingBag size={16} /> },
    { id: 6, name: 'Roberto Fin', role: 'Técnico', sucursal: 'Central (La Paz)', lastAccess: 'Hace 1 semana', active: false, icon: <Wrench size={16} /> },
  ]);

  const toggleStatus = (id) => {
    setStaff(staff.map(s => s.id === id ? { ...s, active: !s.active } : s));
  };

  const getRoleBadgeColor = (role) => {
    switch(role) {
      case 'Administrador': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Vendedor': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Técnico': return 'bg-teal-100 text-teal-800 border-teal-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">Personal Activo</h2>
        <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center font-medium transition-colors shadow-sm">
          <UserPlus size={18} className="mr-2" />
          Crear Nueva Cuenta de Empleado
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200">
              <th className="p-4 font-medium w-16">Foto</th>
              <th className="p-4 font-medium">Nombre Completo</th>
              <th className="p-4 font-medium text-center">Rol</th>
              <th className="p-4 font-medium text-center">Sucursal Asignada</th>
              <th className="p-4 font-medium text-center">Último Acceso</th>
              <th className="p-4 font-medium text-center">Estado</th>
            </tr>
          </thead>
          <motion.tbody 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
            className="divide-y divide-slate-100"
          >
            {staff.map((employee, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={employee.id} 
                className={`hover:bg-slate-50 transition-colors ${!employee.active && 'opacity-60 grayscale-[0.5]'}`}
              >
                <td className="p-4">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold border border-slate-300">
                    {employee.name.charAt(0)}
                  </div>
                </td>
                <td className="p-4 font-bold text-slate-800">{employee.name}</td>
                <td className="p-4 text-center">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${getRoleBadgeColor(employee.role)}`}>
                    <span className="mr-1 opacity-70">{employee.icon}</span>
                    {employee.role}
                  </span>
                </td>
                <td className="p-4 text-center text-slate-600 text-sm">{employee.sucursal}</td>
                <td className="p-4 text-center text-slate-500 text-sm">{employee.lastAccess}</td>
                <td className="p-4 text-center">
                  <div className="flex justify-center">
                    <button 
                      onClick={() => toggleStatus(employee.id)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${employee.active ? 'bg-green-500' : 'bg-slate-300'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${employee.active ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </div>
  );
}
