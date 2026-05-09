import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Clock, Truck, Package, CheckCircle } from 'lucide-react';

export default function Tracking() {
  const [selectedShipment, setSelectedShipment] = useState(1);
  const [toast, setToast] = useState(false);

  const shipments = [
    { id: 1, guide: 'G-1029', dest: 'Santa Cruz', client: 'Juan Perez', status: 'En Tránsito', step: 2 },
    { id: 2, guide: 'G-1030', dest: 'Cochabamba', client: 'Maria Gomez', status: 'Entregado', step: 3 },
    { id: 3, guide: 'G-1031', dest: 'Oruro', client: 'Carlos Ruiz', status: 'Preparando', step: 1 },
    { id: 4, guide: 'G-1032', dest: 'Potosí', client: 'Empresa Alpha', status: 'En Tránsito', step: 2 },
  ];

  const currentShipment = shipments.find(s => s.id === selectedShipment);

  const updateStatus = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  const steps = [
    { num: 1, title: 'Preparando Paquete', icon: <Package size={20} />, time: 'Hoy, 09:30 AM', user: 'Admin' },
    { num: 2, title: 'En Tránsito', icon: <Truck size={20} />, time: 'Hoy, 14:15 PM', user: 'Logística' },
    { num: 3, title: 'Entregado al Cliente', icon: <CheckCircle size={20} />, time: '--', user: '--' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Entregado': return 'bg-green-100 text-green-800';
      case 'En Tránsito': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-8rem)] gap-6">
      {/* Left Panel */}
      <div className="w-full lg:w-[45%] bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-100 bg-slate-50">
          <h2 className="font-semibold text-slate-800">Envíos de Hoy</h2>
        </div>
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                <th className="p-4 font-medium">Nro Guía</th>
                <th className="p-4 font-medium">Destino</th>
                <th className="p-4 font-medium">Cliente</th>
                <th className="p-4 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {shipments.map((s) => (
                <tr 
                  key={s.id} 
                  onClick={() => setSelectedShipment(s.id)}
                  className={`cursor-pointer transition-colors ${selectedShipment === s.id ? 'bg-amber-50/50' : 'hover:bg-slate-50'}`}
                >
                  <td className="p-4 font-medium text-slate-800">{s.guide}</td>
                  <td className="p-4 text-slate-500 text-sm">{s.dest}</td>
                  <td className="p-4 text-slate-500 text-sm">{s.client}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(s.status)}`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-[55%] bg-white rounded-xl shadow-sm border border-slate-100 p-8 relative flex flex-col">
        {currentShipment ? (
          <>
            <div className="mb-8 border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center">
                Detalle de Guía: <span className="text-amber-600 ml-2">{currentShipment.guide}</span>
              </h2>
              <p className="text-slate-500 mt-1">Destino: {currentShipment.dest} | Cliente: {currentShipment.client}</p>
            </div>

            <div className="flex-1 pl-4">
              <div className="relative border-l-2 border-slate-200 ml-4 space-y-12 pb-8">
                {steps.map((step, idx) => {
                  const isActive = currentShipment.step === step.num;
                  const isCompleted = currentShipment.step > step.num;
                  
                  return (
                    <motion.div 
                      key={step.num}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="relative pl-8"
                    >
                      <div className={`absolute -left-[17px] top-1 h-8 w-8 rounded-full border-2 flex items-center justify-center bg-white ${
                        isActive ? 'border-amber-500 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.4)]' : 
                        isCompleted ? 'border-green-500 text-green-500' : 'border-slate-300 text-slate-300'
                      }`}>
                        {step.icon}
                      </div>
                      <div>
                        <h3 className={`text-lg font-bold ${isActive ? 'text-amber-600' : isCompleted ? 'text-slate-800' : 'text-slate-400'}`}>
                          {step.title}
                        </h3>
                        <div className="flex items-center text-sm mt-1 space-x-4">
                          <span className="flex items-center text-slate-500"><Clock size={14} className="mr-1" /> {isCompleted || isActive ? step.time : '--'}</span>
                          <span className="text-slate-400 border-l border-slate-300 pl-4">Resp: {isCompleted || isActive ? step.user : '--'}</span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            <div className="mt-auto pt-4">
              <button 
                onClick={updateStatus}
                disabled={currentShipment.step === 3}
                className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-300 text-white font-bold rounded-lg shadow-sm transition-colors text-lg"
              >
                Actualizar Estado
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400">
            Selecciona un envío para ver su progreso
          </div>
        )}

        <AnimatePresence>
          {toast && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center font-medium z-10"
            >
              <CheckCircle2 className="mr-2" size={20} />
              Estado actualizado — App del cliente notificada ✓
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
