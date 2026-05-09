import React from 'react';
import { motion } from 'framer-motion';
import { GripVertical, Clock, DollarSign } from 'lucide-react';

export default function Kanban() {
  const columns = [
    { 
      id: 'revision', 
      title: 'En Revisión', 
      color: 'bg-blue-500', 
      bg: 'bg-blue-50',
      cards: [
        { id: 1, device: 'Samsung Galaxy S21', client: 'Juan Perez', issue: 'Cambio de Pantalla', price: 350, date: '10 Oct' },
        { id: 2, device: 'iPhone 11 Pro', client: 'Maria Gomez', issue: 'Batería inflada', price: 180, date: '11 Oct' },
        { id: 3, device: 'Xiaomi Poco X3', client: 'Carlos Ruiz', issue: 'No enciende', price: 120, date: '12 Oct' },
      ]
    },
    { 
      id: 'esperando', 
      title: 'Esperando Repuesto', 
      color: 'bg-amber-500', 
      bg: 'bg-amber-50',
      cards: [
        { id: 4, device: 'iPad Air 4', client: 'Ana Valdez', issue: 'Puerto de carga', price: 250, date: '08 Oct' },
        { id: 5, device: 'Moto G9 Play', client: 'Luis Torres', issue: 'Micrófono', price: 80, date: '09 Oct' },
      ]
    },
    { 
      id: 'reparado', 
      title: 'Reparado', 
      color: 'bg-green-500', 
      bg: 'bg-green-50',
      cards: [
        { id: 6, device: 'Huawei P30 Lite', client: 'Sofia Castro', issue: 'Tapa trasera', price: 100, date: '05 Oct' },
        { id: 7, device: 'Samsung A32', client: 'Diego Paz', issue: 'Cambio de Pantalla', price: 300, date: '06 Oct' },
      ]
    },
    { 
      id: 'entregado', 
      title: 'Entregado', 
      color: 'bg-slate-400', 
      bg: 'bg-slate-100',
      cards: []
    }
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex gap-6 h-full pb-4 min-w-[1000px]">
          {columns.map((col, colIdx) => (
            <div key={col.id} className="w-80 flex flex-col flex-shrink-0">
              {/* Column Header */}
              <div className="bg-white rounded-t-xl border border-slate-200 border-b-0 overflow-hidden">
                <div className={`h-1 w-full ${col.color}`}></div>
                <div className="p-3 flex justify-between items-center">
                  <h3 className="font-bold text-slate-800">{col.title}</h3>
                  <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded-full">
                    {col.cards.length}
                  </span>
                </div>
              </div>
              
              {/* Column Body */}
              <div className={`flex-1 ${col.bg} border border-slate-200 border-t-0 rounded-b-xl p-3 overflow-y-auto space-y-3`}>
                {col.cards.map((card, idx) => (
                  <motion.div 
                    key={card.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: (colIdx * 0.1) + (idx * 0.05) }}
                    whileHover={{ y: -4, boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 cursor-pointer relative group"
                  >
                    <div className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab">
                      <GripVertical size={16} />
                    </div>
                    <div className="pl-3">
                      <h4 className="font-bold text-slate-800 text-sm">{card.device}</h4>
                      <p className="text-xs text-slate-500 mb-3">{card.client}</p>
                      
                      <div className="bg-slate-50 rounded p-2 mb-3 text-sm text-slate-700 border border-slate-100">
                        {card.issue}
                      </div>
                      
                      <div className="flex justify-between items-center text-xs text-slate-500">
                        <div className="flex items-center">
                          <DollarSign size={12} className="mr-1" />
                          <span className="font-bold text-amber-600">Bs. {card.price}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock size={12} className="mr-1" />
                          {card.date}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
