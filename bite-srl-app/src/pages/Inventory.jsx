import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Plus, AlertCircle, Image as ImageIcon } from 'lucide-react';

export default function Inventory() {
  const inventory = [
    { id: 1, name: 'Pantalla Samsung A52', cat: 'Pantallas', local: 'Local Pantallas', stock: 3, price: 350 },
    { id: 2, name: 'Batería iPhone 11', cat: 'Baterías', local: 'Local Baterías', stock: 15, price: 180 },
    { id: 3, name: 'Pinza Bruselas', cat: 'Herramientas', local: 'Local Herramientas', stock: 8, price: 45 },
    { id: 4, name: 'Display Moto G30', cat: 'Pantallas', local: 'Local Pantallas', stock: 2, price: 280 },
    { id: 5, name: 'Microscopio Trinocular', cat: 'Herramientas', local: 'Local Herramientas', stock: 12, price: 3500 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <div className="flex flex-1 gap-4 w-full">
          <select className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none text-slate-700 bg-slate-50 w-64">
            <option>Todos los Locales</option>
            <option>Local Baterías</option>
            <option>Local Herramientas</option>
            <option>Local Pantallas</option>
            <option>Partes Pequeñas</option>
          </select>
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Buscar repuesto..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
          </div>
        </div>
        <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center font-medium transition-colors shadow-sm whitespace-nowrap">
          <Plus size={18} className="mr-2" />
          Agregar Repuesto
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200">
              <th className="p-4 font-medium w-16">Foto</th>
              <th className="p-4 font-medium">Nombre del Repuesto</th>
              <th className="p-4 font-medium">Categoría</th>
              <th className="p-4 font-medium">Local de Origen</th>
              <th className="p-4 font-medium">Stock</th>
              <th className="p-4 font-medium">Precio (Bs.)</th>
            </tr>
          </thead>
          <motion.tbody 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
            className="divide-y divide-slate-100"
          >
            {inventory.map((item, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={item.id} 
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="p-4">
                  <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center text-slate-400">
                    <ImageIcon size={20} />
                  </div>
                </td>
                <td className="p-4 font-medium text-slate-800">{item.name}</td>
                <td className="p-4 text-slate-500 text-sm">{item.cat}</td>
                <td className="p-4 text-slate-500 text-sm">{item.local}</td>
                <td className="p-4">
                  <div className="flex items-center">
                    <span className="font-bold mr-2">{item.stock}</span>
                    {item.stock < 10 && (
                      <motion.span 
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 border border-red-200"
                      >
                        STOCK BAJO
                      </motion.span>
                    )}
                  </div>
                </td>
                <td className="p-4 font-bold text-slate-700">Bs. {item.price}</td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </div>
  );
}
