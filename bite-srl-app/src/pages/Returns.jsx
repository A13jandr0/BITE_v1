import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Eye, RotateCcw, DollarSign, HelpCircle, X, Check, UploadCloud } from 'lucide-react';

export default function Returns() {
  const [filter, setFilter] = useState('Todos');
  const [showModal, setShowModal] = useState(false);

  const stats = [
    { title: 'Total Devoluciones del Mes', value: '14', icon: <RotateCcw className="text-blue-500" /> },
    { title: 'Monto Devuelto (Bs.)', value: '4,520', icon: <DollarSign className="text-red-500" /> },
    { title: 'Motivo más Frecuente', value: 'Garantía (Falla)', icon: <HelpCircle className="text-amber-500" /> },
  ];

  const returnsData = [
    { id: 'DEV-801', saleId: 'V-10023', client: 'Juan Perez', product: 'Pantalla S21', reason: 'Falla táctil (Garantía)', date: '27 Oct 2026', status: 'En Proceso' },
    { id: 'DEV-802', saleId: 'V-09841', client: 'Maria Gomez', product: 'Batería iPhone 11', reason: 'No retiene carga', date: '26 Oct 2026', status: 'Aprobado' },
    { id: 'DEV-803', saleId: 'V-09552', client: 'Carlos T.', product: 'Microscopio AK-1', reason: 'Error en pedido', date: '24 Oct 2026', status: 'Rechazado' },
    { id: 'DEV-804', saleId: 'V-09411', client: 'Empresa Alpha', product: 'Estación de Soldar', reason: 'Dañado en envío', date: '20 Oct 2026', status: 'Aprobado' },
  ];

  const filteredData = filter === 'Todos' ? returnsData : returnsData.filter(d => d.status === filter);

  return (
    <div className="space-y-6 pb-10">
      {/* Top Filter Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por ID Venta o Cliente..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
          {['Todos', 'En Proceso', 'Aprobado', 'Rechazado'].map(f => (
            <button 
              key={f} 
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filter === f ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {f}
            </button>
          ))}
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="w-full md:w-auto px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center justify-center text-sm font-medium transition-colors shadow-sm"
        >
          <Plus size={18} className="mr-2" /> Nueva Devolución
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                <th className="p-4 font-medium">ID Dev.</th>
                <th className="p-4 font-medium">Venta Original</th>
                <th className="p-4 font-medium">Cliente</th>
                <th className="p-4 font-medium">Producto</th>
                <th className="p-4 font-medium">Motivo</th>
                <th className="p-4 font-medium">Fecha</th>
                <th className="p-4 font-medium">Estado</th>
                <th className="p-4 font-medium text-center">Acciones</th>
              </tr>
            </thead>
            <motion.tbody 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ staggerChildren: 0.05 }}
              className="divide-y divide-slate-50"
            >
              {filteredData.map((row, idx) => (
                <motion.tr key={row.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-700">{row.id}</td>
                  <td className="p-4 text-amber-600 font-medium">{row.saleId}</td>
                  <td className="p-4 text-slate-800 font-medium">{row.client}</td>
                  <td className="p-4 text-slate-600 text-sm">{row.product}</td>
                  <td className="p-4 text-slate-500 text-sm">{row.reason}</td>
                  <td className="p-4 text-slate-500 text-sm">{row.date}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                      row.status === 'En Proceso' ? 'bg-amber-100 text-amber-700' : 
                      row.status === 'Aprobado' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button className="p-2 text-slate-400 hover:text-amber-500 transition-colors bg-white rounded-lg border border-slate-200 hover:border-amber-200">
                      <Eye size={16} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center">
            <div className="p-4 bg-slate-50 rounded-xl mr-4">{stat.icon}</div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Nueva Devolución */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-white h-full w-full max-w-md shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h2 className="text-xl font-bold text-slate-800 flex items-center"><RotateCcw className="mr-2 text-amber-500" /> Nueva Devolución</h2>
                <button onClick={() => setShowModal(false)} className="p-2 text-slate-400 hover:bg-slate-200 rounded-full"><X size={20} /></button>
              </div>
              <div className="p-6 overflow-y-auto flex-1 space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Buscar Venta Original</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input type="text" placeholder="Ej: V-10023" className="w-full pl-9 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none text-sm" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Producto a Devolver</label>
                  <input type="text" disabled value="Pantalla Samsung S21 (Auto-llenado)" className="w-full px-3 py-2 border rounded-lg bg-slate-50 text-slate-500 text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Motivo de Devolución</label>
                  <select className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none text-sm bg-white">
                    <option>Producto Defectuoso</option>
                    <option>Error en Pedido</option>
                    <option>Garantía</option>
                    <option>Otro</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Descripción del Problema</label>
                  <textarea rows="3" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none text-sm resize-none" placeholder="Detalla el problema encontrado..."></textarea>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-700">Tipo de Resolución</label>
                  <div className="space-y-2">
                    {['Cambio de Producto', 'Devolución de Dinero', 'Nota de Crédito'].map(opt => (
                      <label key={opt} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-slate-50">
                        <input type="radio" name="resolucion" className="text-amber-500 focus:ring-amber-500" />
                        <span className="ml-2 text-sm text-slate-700 font-medium">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Fotos del Producto</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 hover:border-amber-400 transition-colors cursor-pointer">
                    <UploadCloud size={32} className="mb-2" />
                    <p className="text-sm font-medium">Click para subir imágenes</p>
                    <p className="text-xs">PNG, JPG hasta 5MB</p>
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-white">
                <button onClick={() => setShowModal(false)} className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg transition-colors flex items-center justify-center">
                  <Check size={18} className="mr-2" /> Registrar Devolución
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
