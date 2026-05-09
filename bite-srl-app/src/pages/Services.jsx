import React from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit, Trash2 } from 'lucide-react';

export default function Services() {
  const services = [
    { code: 'SRV-001', type: 'Cambio de Pantalla (Display + Tactil)', price: 150, time: '2 - 4 horas' },
    { code: 'SRV-002', type: 'Cambio de Batería', price: 80, time: '1 hora' },
    { code: 'SRV-003', type: 'Mantenimiento Preventivo / Limpieza', price: 50, time: '1 - 2 horas' },
    { code: 'SRV-004', type: 'Cambio de Puerto de Carga (Pin)', price: 100, time: '2 horas' },
    { code: 'SRV-005', type: 'Recuperación de Datos', price: 200, time: '24 - 48 horas' },
    { code: 'SRV-006', type: 'Desbloqueo de Red / Software', price: 120, time: '1 - 3 horas' },
    { code: 'SRV-007', type: 'Cambio de Tapa Trasera (Cristal)', price: 180, time: '3 horas' },
    { code: 'SRV-008', type: 'Revisión y Diagnóstico', price: 30, time: '1 hora' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Buscar servicio..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
        </div>
        <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center font-medium transition-colors shadow-sm">
          <Plus size={18} className="mr-2" />
          Agregar Nuevo Servicio
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200">
              <th className="p-4 font-medium">Código</th>
              <th className="p-4 font-medium">Tipo de Servicio</th>
              <th className="p-4 font-medium text-right">Precio Base (Bs.)</th>
              <th className="p-4 font-medium text-center">Tiempo Estimado</th>
              <th className="p-4 font-medium text-center">Acciones</th>
            </tr>
          </thead>
          <motion.tbody 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
            className="divide-y divide-slate-100"
          >
            {services.map((srv, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={srv.code} 
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="p-4 font-mono text-sm text-slate-500">{srv.code}</td>
                <td className="p-4 font-medium text-slate-800">{srv.type}</td>
                <td className="p-4 text-right font-bold text-amber-600">Bs. {srv.price}</td>
                <td className="p-4 text-center text-slate-600 text-sm bg-slate-50 rounded-lg">{srv.time}</td>
                <td className="p-4 flex justify-center space-x-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Edit size={18} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={18} />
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
