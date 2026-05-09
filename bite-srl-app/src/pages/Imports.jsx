import React from 'react';
import { motion } from 'framer-motion';
import { Search, Plus } from 'lucide-react';

export default function Imports() {
  const imports = [
    { poliza: 'IMP-2023-089', provider: 'Shenzhen Tech Electronics', country: 'China', date: '2023-10-15', cost: 12500, status: 'Recibido' },
    { poliza: 'IMP-2023-090', provider: 'Guangzhou Mobile Parts', country: 'China', date: '2023-10-22', cost: 8400, status: 'En Aduana' },
    { poliza: 'IMP-2023-091', provider: 'Miami Cellular Supply', country: 'USA', date: '2023-10-28', cost: 5200, status: 'En Aduana' },
    { poliza: 'IMP-2023-092', provider: 'EuroParts GmbH', country: 'Alemania', date: '2023-09-10', cost: 3100, status: 'Recibido' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Buscar póliza..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
        </div>
        <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center font-medium transition-colors shadow-sm">
          <Plus size={18} className="mr-2" />
          Registrar Nueva Importación
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200">
              <th className="p-4 font-medium">Nro Póliza</th>
              <th className="p-4 font-medium">Proveedor</th>
              <th className="p-4 font-medium text-center">País de Origen</th>
              <th className="p-4 font-medium text-center">Fecha de Llegada</th>
              <th className="p-4 font-medium text-right">Costo Total (USD)</th>
              <th className="p-4 font-medium text-center">Estado</th>
            </tr>
          </thead>
          <motion.tbody 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
            className="divide-y divide-slate-100"
          >
            {imports.map((imp, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={imp.poliza} 
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="p-4 font-medium text-slate-800">{imp.poliza}</td>
                <td className="p-4 text-slate-600">{imp.provider}</td>
                <td className="p-4 text-center">
                  <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-sm">{imp.country}</span>
                </td>
                <td className="p-4 text-center text-slate-500 text-sm">{imp.date}</td>
                <td className="p-4 text-right font-bold text-slate-700">${imp.cost.toLocaleString()}</td>
                <td className="p-4 text-center">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                    imp.status === 'Recibido' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {imp.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </div>
  );
}
