import React from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Edit, Plus, UserPlus } from 'lucide-react';

export default function Customers() {
  const clients = [
    { id: 1, name: 'Juan Perez', phone: '+591 71234567', city: 'La Paz', total: 4500 },
    { id: 2, name: 'Maria Gomez', phone: '+591 79876543', city: 'Santa Cruz', total: 1200 },
    { id: 3, name: 'Carlos Ruiz', phone: '+591 65432198', city: 'Cochabamba', total: 8900 },
    { id: 4, name: 'Empresa Alpha', phone: '+591 70001122', city: 'La Paz', total: 24500 },
    { id: 5, name: 'Lucia Fernandez', phone: '+591 73334455', city: 'Oruro', total: 3200 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Buscar cliente..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
        </div>
        <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center font-medium transition-colors shadow-sm">
          <UserPlus size={18} className="mr-2" />
          Agregar Cliente
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200">
              <th className="p-4 font-medium">Nombre Completo</th>
              <th className="p-4 font-medium">Celular</th>
              <th className="p-4 font-medium">Ciudad</th>
              <th className="p-4 font-medium">Total Compras (Bs.)</th>
              <th className="p-4 font-medium text-center">Acciones</th>
            </tr>
          </thead>
          <motion.tbody 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
            className="divide-y divide-slate-100"
          >
            {clients.map((client, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={client.id} 
                className="hover:bg-slate-50 transition-colors group"
              >
                <td className="p-4 font-medium text-slate-800 flex items-center">
                  <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold mr-3">
                    {client.name.charAt(0)}
                  </div>
                  {client.name}
                </td>
                <td className="p-4 text-slate-600">{client.phone}</td>
                <td className="p-4 text-slate-500">{client.city}</td>
                <td className="p-4 font-bold text-slate-700">Bs. {client.total.toLocaleString('es-BO')}</td>
                <td className="p-4 flex justify-center space-x-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Eye size={18} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
                    <Edit size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </div>
  );
}
