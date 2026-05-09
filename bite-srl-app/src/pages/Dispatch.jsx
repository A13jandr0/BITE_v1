import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

export default function Dispatch() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="flex justify-center items-start pt-10 h-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden relative"
      >
        <div className="h-1 w-full bg-amber-500"></div>
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Nuevo Despacho</h2>
            <p className="text-slate-500 mt-1">Registra un nuevo envío de encomienda</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Seleccionar Venta</label>
                <select required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none">
                  <option value="" disabled selected>Seleccione una venta...</option>
                  <option value="1">V-10024 - Maria Gomez</option>
                  <option value="2">V-10025 - Carlos Ruiz</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Empresa Transportadora</label>
                <select required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none">
                  <option value="" disabled selected>Seleccione transporte...</option>
                  <option value="1">Flota Copacabana</option>
                  <option value="2">Trans Copacabana</option>
                  <option value="3">DHL Express</option>
                  <option value="4">Otro</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Ciudad de Destino</label>
              <input type="text" required placeholder="Ej. Cochabamba" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Nombre del Destinatario</label>
                <input type="text" required placeholder="Nombre completo" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Número de Guía</label>
                <input type="text" required placeholder="Ej. G-123456" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none font-mono" />
              </div>
            </div>

            <button type="submit" className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg shadow-sm transition-colors flex items-center justify-center text-lg mt-8">
              <Send className="mr-2" size={24} />
              Registrar Envío en Sistema
            </button>
          </form>
        </div>

        <AnimatePresence>
          {success && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center font-medium"
            >
              <CheckCircle2 className="mr-2" size={20} />
              Envío registrado correctamente
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
