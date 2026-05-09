import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, CheckCircle2 } from 'lucide-react';

export default function Reception() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="flex justify-center items-start pt-6 h-full pb-10">
      <div className="w-full max-w-4xl space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden"
        >
          <div className="p-6 border-b border-slate-100 bg-[#0F172A] text-white">
            <h2 className="text-xl font-bold">Recepción de Equipos</h2>
            <p className="text-slate-400 text-sm mt-1">Formulario de ingreso a Servicio Técnico</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 lg:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Left Column */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2">Datos del Cliente</h3>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">Nombre del Cliente</label>
                  <input type="text" required className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">Número de Celular</label>
                  <input type="tel" required className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">Correo Electrónico <span className="text-slate-400 font-normal">(Opcional)</span></label>
                  <input type="email" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2">Datos del Equipo</h3>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">Marca y Modelo</label>
                  <input type="text" required placeholder="Ej. Samsung Galaxy S21" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">Falla Reportada</label>
                  <textarea required rows="3" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none resize-none"></textarea>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Accesorios Entregados</label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-amber-500 rounded border-slate-300 focus:ring-amber-500" />
                      <span className="text-sm text-slate-600">SIM Card</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-amber-500 rounded border-slate-300 focus:ring-amber-500" />
                      <span className="text-sm text-slate-600">Memoria MicroSD</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-amber-500 rounded border-slate-300 focus:ring-amber-500" />
                      <span className="text-sm text-slate-600">Funda / Case</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-amber-500 rounded border-slate-300 focus:ring-amber-500" />
                      <span className="text-sm text-slate-600">Cargador</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <label className="block text-sm font-medium text-slate-700">Costo Acordado (Bs.)</label>
                  <input type="number" required className="w-full px-4 py-2.5 bg-amber-50 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none font-bold text-amber-700" />
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-100">
              <button type="submit" disabled={success} className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-300 text-white font-bold rounded-lg shadow-sm transition-colors flex items-center justify-center text-lg">
                <QrCode className="mr-2" size={24} />
                Generar Código de Seguimiento
              </button>
            </div>
          </form>
        </motion.div>

        <AnimatePresence>
          {success && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-md border-2 border-green-500 p-6 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Código generado correctamente</h3>
              <p className="text-slate-500 mb-6">El cliente puede escanear este código para rastrear su equipo.</p>
              
              <div className="w-48 h-48 bg-slate-100 border-2 border-dashed border-slate-300 rounded flex items-center justify-center relative overflow-hidden">
                <QrCode size={120} className="text-slate-800" />
                {/* Fake scan effect line */}
                <motion.div 
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                  className="absolute left-0 right-0 h-1 bg-green-500 opacity-50 shadow-[0_0_10px_rgba(34,197,94,1)]"
                ></motion.div>
              </div>
              <p className="mt-4 font-mono font-bold tracking-widest text-lg text-slate-700">SRV-8849-B</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
