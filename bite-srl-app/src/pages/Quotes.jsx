import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Eye, Download, FileText, CheckCircle2, Trash2, X } from 'lucide-react';

export default function Quotes() {
  const [showModal, setShowModal] = useState(false);
  const [showPdf, setShowPdf] = useState(false);
  
  const [products, setProducts] = useState([
    { id: 1, name: 'Pantalla Samsung S21', qty: 1, price: 1200, discount: 0 }
  ]);

  const addProductRow = () => {
    setProducts([...products, { id: Date.now(), name: '', qty: 1, price: 0, discount: 0 }]);
  };

  const removeProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const quotesData = [
    { id: 'COT-2026-042', client: 'Empresa Alpha', date: '27 Oct 2026', valid: '03 Nov 2026', total: 4500, status: 'Aprobado' },
    { id: 'COT-2026-041', client: 'Juan Perez', date: '26 Oct 2026', valid: '02 Nov 2026', total: 1250, status: 'Pendiente' },
    { id: 'COT-2026-040', client: 'Soporte TI SRL', date: '20 Oct 2026', valid: '27 Oct 2026', total: 8500, status: 'Convertido a Venta' },
    { id: 'COT-2026-039', client: 'Maria Gomez', date: '10 Oct 2026', valid: '17 Oct 2026', total: 320, status: 'Vencido' },
  ];

  return (
    <div className="space-y-6 pb-10">
      {/* Top Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Buscar cotización o cliente..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm" />
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
          {['Todos', 'Pendiente', 'Aprobado', 'Vencido', 'Convertido'].map((f, i) => (
            <button key={i} className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${i === 0 ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {f}
            </button>
          ))}
        </div>
        <button onClick={() => setShowModal(true)} className="w-full md:w-auto px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center justify-center text-sm font-medium transition-colors shadow-sm whitespace-nowrap">
          <Plus size={18} className="mr-2" /> Nueva Cotización
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                <th className="p-4 font-medium">ID Cotización</th>
                <th className="p-4 font-medium">Cliente</th>
                <th className="p-4 font-medium">Fecha Emisión</th>
                <th className="p-4 font-medium">Válido Hasta</th>
                <th className="p-4 font-medium text-right">Total (Bs.)</th>
                <th className="p-4 font-medium">Estado</th>
                <th className="p-4 font-medium text-center">Acciones</th>
              </tr>
            </thead>
            <motion.tbody initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ staggerChildren: 0.05 }} className="divide-y divide-slate-50">
              {quotesData.map((row, idx) => (
                <motion.tr key={row.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-700">{row.id}</td>
                  <td className="p-4 text-slate-800 font-medium">{row.client}</td>
                  <td className="p-4 text-slate-500 text-sm">{row.date}</td>
                  <td className="p-4 text-slate-500 text-sm">{row.valid}</td>
                  <td className="p-4 text-right font-bold text-slate-800">Bs. {row.total.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                      row.status === 'Pendiente' ? 'bg-blue-100 text-blue-700' : 
                      row.status === 'Aprobado' ? 'bg-green-100 text-green-700' : 
                      row.status === 'Vencido' ? 'bg-red-100 text-red-700' : 
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-blue-500 transition-colors" title="Ver/Editar"><Eye size={18} /></button>
                      <button onClick={() => setShowPdf(true)} className="p-1.5 text-slate-400 hover:text-amber-500 transition-colors" title="Descargar PDF"><Download size={18} /></button>
                      {row.status !== 'Convertido a Venta' && (
                        <button className="p-1.5 text-slate-400 hover:text-green-500 transition-colors" title="Convertir a Venta"><CheckCircle2 size={18} /></button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </div>
      </div>

      {/* Modal Nueva Cotización */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/40 backdrop-blur-sm">
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="bg-white h-full w-full max-w-3xl shadow-2xl flex flex-col">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h2 className="text-xl font-bold text-slate-800 flex items-center"><FileText className="mr-2 text-amber-500" /> Nueva Cotización</h2>
                <button onClick={() => setShowModal(false)} className="p-2 text-slate-400 hover:bg-slate-200 rounded-full"><X size={20} /></button>
              </div>
              <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-slate-50/30">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Cliente</label>
                    <select className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none text-sm bg-white">
                      <option>Seleccionar o buscar cliente...</option>
                      <option>Empresa Alpha</option>
                      <option>Juan Perez</option>
                      <option className="font-bold text-amber-600">+ Agregar Nuevo Cliente</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Fecha de Vencimiento</label>
                    <input type="date" className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none text-sm bg-white" />
                  </div>
                </div>

                <div className="bg-white border rounded-xl overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b">
                      <tr className="text-xs text-slate-500 uppercase">
                        <th className="p-3 w-1/2">Producto / Servicio</th>
                        <th className="p-3">Cant.</th>
                        <th className="p-3">Precio Unit.</th>
                        <th className="p-3">Desc %</th>
                        <th className="p-3">Subtotal</th>
                        <th className="p-3"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {products.map((p, index) => (
                        <tr key={p.id}>
                          <td className="p-3"><input type="text" placeholder="Ej: Batería iPhone..." defaultValue={p.name} className="w-full p-2 border rounded focus:ring-1 focus:ring-amber-500 outline-none text-sm" /></td>
                          <td className="p-3"><input type="number" defaultValue={p.qty} className="w-full p-2 border rounded focus:ring-1 focus:ring-amber-500 outline-none text-sm" /></td>
                          <td className="p-3"><input type="number" defaultValue={p.price} className="w-full p-2 border rounded focus:ring-1 focus:ring-amber-500 outline-none text-sm" /></td>
                          <td className="p-3"><input type="number" defaultValue={p.discount} className="w-full p-2 border rounded focus:ring-1 focus:ring-amber-500 outline-none text-sm" /></td>
                          <td className="p-3 font-bold text-slate-700 text-sm">Bs. {(p.qty * p.price * (1 - p.discount/100)).toFixed(2)}</td>
                          <td className="p-3 text-center">
                            <button onClick={() => removeProduct(p.id)} className="text-red-400 hover:text-red-600"><Trash2 size={16} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="p-3 border-t bg-slate-50">
                    <button onClick={addProductRow} className="text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center"><Plus size={16} className="mr-1" /> Agregar Fila</button>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="flex-1 space-y-2">
                    <label className="text-sm font-medium text-slate-700">Nota para el cliente</label>
                    <textarea rows="4" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none text-sm resize-none" placeholder="Términos, condiciones o tiempo de entrega estimado..."></textarea>
                  </div>
                  <div className="w-full md:w-72 space-y-3 bg-white p-4 border rounded-xl">
                    <div className="flex justify-between text-sm"><span className="text-slate-500">Subtotal:</span><span className="font-bold">Bs. 1,200.00</span></div>
                    <div className="flex justify-between text-sm items-center">
                      <span className="text-slate-500">Descuento Global:</span>
                      <input type="number" placeholder="0" className="w-20 p-1 text-right border rounded focus:ring-1 focus:ring-amber-500 outline-none" />
                    </div>
                    <div className="flex justify-between text-sm items-center">
                      <span className="text-slate-500">Aplicar IVA (13%):</span>
                      <input type="checkbox" className="w-4 h-4 text-amber-500" />
                    </div>
                    <div className="border-t pt-3 flex justify-between items-center">
                      <span className="font-bold text-slate-700">Total:</span>
                      <span className="text-2xl font-black text-amber-600">Bs. 1,200.00</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-white flex gap-4">
                <button onClick={() => setShowPdf(true)} className="flex-1 py-3 border-2 border-amber-500 text-amber-600 font-bold rounded-lg hover:bg-amber-50 transition-colors flex items-center justify-center">
                  <Eye size={18} className="mr-2" /> Previsualizar PDF
                </button>
                <button onClick={() => setShowModal(false)} className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg transition-colors shadow-sm flex items-center justify-center">
                  <CheckCircle2 size={18} className="mr-2" /> Guardar Cotización
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PDF Preview Modal */}
      <AnimatePresence>
        {showPdf && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4 md:p-10">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-slate-200 h-full w-full max-w-4xl rounded-xl shadow-2xl flex flex-col overflow-hidden">
              <div className="bg-slate-800 p-4 flex justify-between items-center text-white">
                <span className="font-medium flex items-center"><FileText size={18} className="mr-2 text-amber-500" /> Vista Previa del Documento</span>
                <div className="flex gap-2">
                  <button className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded text-sm flex items-center transition-colors">
                    <Download size={16} className="mr-2" /> Descargar PDF
                  </button>
                  <button onClick={() => setShowPdf(false)} className="p-1.5 hover:bg-slate-700 rounded transition-colors"><X size={20} /></button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center">
                {/* A4 Paper Simulation */}
                <div className="bg-white w-full max-w-[210mm] min-h-[297mm] shadow-md p-10 font-sans text-slate-800">
                  <div className="flex justify-between items-start border-b-2 border-amber-500 pb-6 mb-6">
                    <div>
                      <h1 className="text-3xl font-black text-slate-900 tracking-wider">BITE <span className="text-amber-500">srl.</span></h1>
                      <p className="text-xs text-slate-500 mt-1">Evolución Digital — 25 años</p>
                      <div className="mt-4 text-sm text-slate-600">
                        <p>Av. Principal #123, Santa Cruz</p>
                        <p>Tel: +591 70000000</p>
                        <p>Email: ventas@bitesrl.com</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <h2 className="text-4xl font-black text-slate-200 uppercase tracking-widest">Cotización</h2>
                      <div className="mt-4 text-sm">
                        <p><span className="font-bold text-slate-700">Cotización Nro:</span> COT-2026-042</p>
                        <p><span className="font-bold text-slate-700">Fecha:</span> 27 Oct 2026</p>
                        <p><span className="font-bold text-slate-700">Válido Hasta:</span> 03 Nov 2026</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <h3 className="font-bold text-sm bg-slate-100 p-2 mb-2 uppercase tracking-wider">Preparado para:</h3>
                    <p className="font-bold text-lg">Empresa Alpha S.A.</p>
                    <p className="text-sm text-slate-600">Atención: Lic. Carlos Mendoza</p>
                    <p className="text-sm text-slate-600">NIT: 1029384756</p>
                  </div>

                  <table className="w-full mb-8">
                    <thead>
                      <tr className="bg-slate-800 text-white text-xs uppercase">
                        <th className="p-3 text-left">Descripción</th>
                        <th className="p-3 text-center">Cant.</th>
                        <th className="p-3 text-right">Precio Unit.</th>
                        <th className="p-3 text-right">Total (Bs.)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="p-3 text-sm">Pantalla Original Samsung S21</td>
                        <td className="p-3 text-center text-sm">1</td>
                        <td className="p-3 text-right text-sm">1,200.00</td>
                        <td className="p-3 text-right text-sm font-bold">1,200.00</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-sm">Servicio Técnico - Instalación</td>
                        <td className="p-3 text-center text-sm">1</td>
                        <td className="p-3 text-right text-sm">150.00</td>
                        <td className="p-3 text-right text-sm font-bold">150.00</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="flex justify-end mb-12">
                    <div className="w-64 space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-slate-600">Subtotal:</span><span>Bs. 1,350.00</span></div>
                      <div className="flex justify-between"><span className="text-slate-600">Descuento:</span><span>Bs. 0.00</span></div>
                      <div className="flex justify-between border-t-2 border-slate-800 pt-2 font-bold text-lg"><span className="text-slate-800">Total a Pagar:</span><span className="text-amber-600">Bs. 1,350.00</span></div>
                    </div>
                  </div>

                  <div className="text-sm text-slate-500 border-t pt-4">
                    <p className="font-bold text-slate-700 mb-1">Términos y Condiciones:</p>
                    <p>- Los precios incluyen IVA.</p>
                    <p>- Tiempo estimado de entrega: Inmediato sujeto a disponibilidad.</p>
                    <p>- La garantía de repuestos aplica únicamente si son instalados en nuestro taller.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
