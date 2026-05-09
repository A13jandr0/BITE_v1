import React from 'react';
import { motion } from 'framer-motion';
import { Search, Printer, Eye, Calendar, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

export default function SalesHistory() {
  const sales = [
    { id: 'V-10023', client: 'Juan Perez', date: '2023-10-25', amount: 450, seller: 'Admin' },
    { id: 'V-10024', client: 'Maria Gomez', date: '2023-10-25', amount: 120, seller: 'Ana V.' },
    { id: 'V-10025', client: 'Carlos Ruiz', date: '2023-10-24', amount: 890, seller: 'Carlos T.' },
    { id: 'V-10026', client: 'Empresa Alpha', date: '2023-10-24', amount: 2450, seller: 'Admin' },
    { id: 'V-10027', client: 'Lucia Fernandez', date: '2023-10-23', amount: 320, seller: 'Ana V.' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex flex-col md:flex-row md:items-end gap-4 mb-6">
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-700 mb-1">Buscar Cliente</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Nombre o ID..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
          </div>
        </div>
        <div className="w-full md:w-48">
          <label className="block text-sm font-medium text-slate-700 mb-1">Desde</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="date" className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
          </div>
        </div>
        <div className="w-full md:w-48">
          <label className="block text-sm font-medium text-slate-700 mb-1">Hasta</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="date" className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
          </div>
        </div>
        <button className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center justify-center font-medium transition-colors">
          <Filter size={18} className="mr-2" />
          Filtrar
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200">
              <th className="p-4 font-medium">ID Venta</th>
              <th className="p-4 font-medium">Nombre del Cliente</th>
              <th className="p-4 font-medium">Fecha</th>
              <th className="p-4 font-medium">Monto Total (Bs.)</th>
              <th className="p-4 font-medium">Vendedor</th>
              <th className="p-4 font-medium text-center">Acciones</th>
            </tr>
          </thead>
          <motion.tbody 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
            className="divide-y divide-slate-100"
          >
            {sales.map((sale, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={sale.id} 
                className="hover:bg-amber-50/50 transition-colors group"
              >
                <td className="p-4 font-medium text-slate-800">{sale.id}</td>
                <td className="p-4 text-slate-600">{sale.client}</td>
                <td className="p-4 text-slate-500 text-sm">{sale.date}</td>
                <td className="p-4 font-bold text-amber-600">Bs. {sale.amount}</td>
                <td className="p-4 text-slate-500 text-sm">{sale.seller}</td>
                <td className="p-4 flex justify-center space-x-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Imprimir Recibo">
                    <Printer size={18} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" title="Ver Detalle">
                    <Eye size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <p className="text-sm text-slate-500">Mostrando 1 a 5 de 128 ventas</p>
        <div className="flex space-x-1">
          <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 disabled:opacity-50">
            <ChevronLeft size={18} />
          </button>
          <button className="px-4 py-2 border border-amber-500 bg-amber-50 text-amber-600 font-medium rounded-lg">1</button>
          <button className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg">2</button>
          <button className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg">3</button>
          <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
