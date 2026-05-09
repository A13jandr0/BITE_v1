import React from 'react';
import { motion } from 'framer-motion';
import { Store, Monitor, Battery, Wrench, Cpu, Plus } from 'lucide-react';

export default function Locations() {
  const locations = [
    { id: 1, name: 'Local Pantallas', items: 1245, desc: 'Almacén principal de displays y pantallas táctiles.', icon: <Monitor size={32} /> },
    { id: 2, name: 'Local Baterías', items: 850, desc: 'Baterías originales y alternativas para móviles.', icon: <Battery size={32} /> },
    { id: 3, name: 'Local Herramientas', items: 420, desc: 'Equipamiento e insumos para servicio técnico.', icon: <Wrench size={32} /> },
    { id: 4, name: 'Partes Pequeñas', items: 3400, desc: 'Flex, conectores, micrófonos y cámaras.', icon: <Cpu size={32} /> },
  ];

  return (
    <div>
      <div className="flex justify-end mb-6">
        <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center font-medium transition-colors shadow-sm">
          <Plus size={18} className="mr-2" />
          Agregar Nuevo Local
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {locations.map((loc, i) => (
          <motion.div 
            key={loc.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' }}
            className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col cursor-pointer transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                {loc.icon}
              </div>
              <span className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full">
                {loc.items.toLocaleString()} ítems
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{loc.name}</h3>
            <p className="text-slate-500 text-sm flex-1 mb-6">{loc.desc}</p>
            <button className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-amber-600 font-medium rounded-lg transition-colors border border-slate-200">
              Ver Inventario
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
