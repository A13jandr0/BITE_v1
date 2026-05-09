import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Calendar, Star, ShoppingBag, Wrench, Truck, Save, ArrowLeft } from 'lucide-react';

export default function ClientProfile() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-10">
      <button className="flex items-center text-sm font-medium text-slate-500 hover:text-amber-600 transition-colors mb-2">
        <ArrowLeft size={16} className="mr-1" /> Volver al Directorio
      </button>

      <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
        {/* Top: Client Header Card */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 lg:p-8 flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left z-10">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-amber-500/30">
              JP
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
                <h1 className="text-3xl font-black text-slate-800">Juan Pérez</h1>
                <span className="flex items-center bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  <Star size={12} className="mr-1 fill-amber-500" /> Frecuente
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 text-slate-500 text-sm font-medium">
                <span className="flex items-center justify-center sm:justify-start"><Phone size={16} className="mr-2 text-slate-400" /> +591 78945612</span>
                <span className="flex items-center justify-center sm:justify-start"><MapPin size={16} className="mr-2 text-slate-400" /> Santa Cruz, BO</span>
                <span className="flex items-center justify-center sm:justify-start"><Calendar size={16} className="mr-2 text-slate-400" /> Registrado: Ene 2024</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 w-full lg:w-auto z-10">
            <div className="flex-1 lg:w-32 bg-slate-50 border border-slate-100 p-4 rounded-xl text-center">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Total Gastado</p>
              <p className="text-xl font-black text-slate-800">Bs. 4.5k</p>
            </div>
            <div className="flex-1 lg:w-32 bg-slate-50 border border-slate-100 p-4 rounded-xl text-center">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Compras</p>
              <p className="text-xl font-black text-slate-800">12</p>
            </div>
            <div className="flex-1 lg:w-32 bg-slate-50 border border-slate-100 p-4 rounded-xl text-center">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Última Visita</p>
              <p className="text-xl font-black text-amber-600">Ayer</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Section 1: Historial de Compras */}
            <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800 flex items-center"><ShoppingBag className="mr-2 text-blue-500" size={20} /> Historial de Compras</h3>
                <button className="text-sm font-medium text-amber-600 hover:underline">Ver todas (12)</button>
              </div>
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-3 font-medium">Fecha</th>
                    <th className="p-3 font-medium">ID Venta</th>
                    <th className="p-3 font-medium">Productos</th>
                    <th className="p-3 font-medium text-right">Total (Bs.)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 text-slate-500">26 Oct 2026</td>
                    <td className="p-3 font-bold text-slate-700">V-10023</td>
                    <td className="p-3 text-slate-600">Pantalla S21, Mica</td>
                    <td className="p-3 font-bold text-amber-600 text-right">450.00</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 text-slate-500">15 Sep 2026</td>
                    <td className="p-3 font-bold text-slate-700">V-09852</td>
                    <td className="p-3 text-slate-600">Batería iPhone 12</td>
                    <td className="p-3 font-bold text-amber-600 text-right">280.00</td>
                  </tr>
                </tbody>
              </table>
            </motion.div>

            {/* Section 2: Equipos en Taller */}
            <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-5 border-b border-slate-100">
                <h3 className="font-bold text-slate-800 flex items-center"><Wrench className="mr-2 text-purple-500" size={20} /> Equipos en Taller</h3>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex justify-between items-center p-4 border border-slate-100 rounded-lg bg-slate-50/50 hover:bg-white hover:shadow-md transition-all">
                  <div>
                    <h4 className="font-bold text-slate-800">Samsung Galaxy S21</h4>
                    <p className="text-sm text-slate-500">Falla: Pantalla rota, no enciende.</p>
                    <p className="text-xs text-slate-400 mt-1">Ingreso: 24 Oct 2026</p>
                  </div>
                  <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full">En Reparación</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column (1/3 width) */}
          <div className="space-y-6">
            {/* Section 4: Notas Internas */}
            <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
              <h3 className="font-bold text-slate-800 mb-4">Notas Internas</h3>
              <textarea rows="3" placeholder="Añadir nota privada sobre el cliente..." className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 mb-3 resize-none bg-slate-50"></textarea>
              <button className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg transition-colors flex items-center justify-center text-sm shadow-sm mb-6">
                <Save size={16} className="mr-2" /> Guardar Nota
              </button>

              <div className="space-y-3">
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg relative">
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-yellow-400"></div>
                  <p className="text-sm text-slate-700 italic">"Cliente prefiere que los envíos se realicen por flota a la terminal, no a domicilio."</p>
                  <p className="text-xs text-slate-400 mt-2 font-medium">— Admin, 10 Oct</p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <p className="text-sm text-slate-700 italic">"Se le dio descuento del 5% por ser cliente frecuente."</p>
                  <p className="text-xs text-slate-400 mt-2 font-medium">— Ana Valdez, 15 Sep</p>
                </div>
              </div>
            </motion.div>

            {/* Section 3: Envíos */}
            <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
              <h3 className="font-bold text-slate-800 flex items-center mb-6"><Truck className="mr-2 text-green-500" size={20} /> Últimos Envíos</h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:ml-2.5 md:before:translate-x-0 before:h-full before:w-0.5 before:bg-slate-200">
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1 w-5 h-5 rounded-full border-2 border-white bg-green-500 z-10 flex items-center justify-center"><div className="w-1.5 h-1.5 bg-white rounded-full"></div></div>
                  <p className="text-xs font-bold text-green-500 uppercase tracking-wide mb-1">Entregado</p>
                  <p className="text-sm font-bold text-slate-800">Guía: GU-9942</p>
                  <p className="text-xs text-slate-500">Destino: Santa Cruz (Terminal)</p>
                  <p className="text-xs text-slate-400 mt-1">27 Oct 2026</p>
                </div>
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1 w-5 h-5 rounded-full border-2 border-white bg-slate-300 z-10"></div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Entregado</p>
                  <p className="text-sm font-bold text-slate-800">Guía: GU-8123</p>
                  <p className="text-xs text-slate-500">Destino: Santa Cruz (Terminal)</p>
                  <p className="text-xs text-slate-400 mt-1">15 Sep 2026</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
