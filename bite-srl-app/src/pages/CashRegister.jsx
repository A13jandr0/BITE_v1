import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Plus, DollarSign, QrCode, CreditCard, Wallet, AlertCircle, CheckCircle2 } from 'lucide-react';

// Animated Counter Helper
const AnimatedCounter = ({ value, prefix = '', duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime;
    const updateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);
      const easeOutExpo = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
      setCount(Math.floor(easeOutExpo * value));
      if (percentage < 1) requestAnimationFrame(updateCount);
    };
    requestAnimationFrame(updateCount);
  }, [value, duration]);
  return <span>{prefix}{count.toLocaleString('es-BO')}</span>;
};

export default function CashRegister() {
  const [isBoxOpen, setIsBoxOpen] = useState(true);
  const [physicalCash, setPhysicalCash] = useState('');
  const [showModal, setShowModal] = useState(false);

  const systemCash = 4250;
  const qrTotal = 1850;
  const transferTotal = 3400;
  const totalGeneral = systemCash + qrTotal + transferTotal;
  
  const difference = physicalCash ? parseFloat(physicalCash) - systemCash : 0;

  const movements = [
    { time: '09:05', type: 'INGRESO', concept: 'Apertura de Caja', amount: 500, user: 'Admin' },
    { time: '09:45', type: 'INGRESO', concept: 'Venta #V-1024 (Efectivo)', amount: 150, user: 'Admin' },
    { time: '11:20', type: 'EGRESO', concept: 'Gasto Limpieza', amount: -45, user: 'Admin' },
    { time: '13:10', type: 'INGRESO', concept: 'Venta #V-1025 (Efectivo)', amount: 850, user: 'Admin' },
    { time: '15:30', type: 'INGRESO', concept: 'Pago Adelanto Servicio', amount: 200, user: 'Admin' },
  ];

  return (
    <div className="space-y-6 pb-10">
      {/* Top Banner: Estado de Caja */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className={`px-4 py-2 rounded-full text-sm font-bold border flex items-center ${isBoxOpen ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
            <span className={`w-2 h-2 rounded-full mr-2 ${isBoxOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
            {isBoxOpen ? 'Caja Abierta' : 'Caja Cerrada'}
          </div>
          <div className="text-sm text-slate-500 border-l border-slate-200 pl-4">
            <p>Apertura: <strong>Hoy, 09:00 AM</strong></p>
            <p>Usuario: <strong>Admin (Central)</strong></p>
          </div>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className={`px-6 py-3 text-white font-bold rounded-lg shadow-sm transition-colors flex items-center ${isBoxOpen ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {isBoxOpen ? <Lock className="mr-2" size={18} /> : <Wallet className="mr-2" size={18} />}
          {isBoxOpen ? 'Cerrar Caja' : 'Abrir Caja'}
        </button>
      </div>

      {/* Section 1: Resumen de Ingresos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-lg bg-green-50 text-green-600"><DollarSign size={24} /></div>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Efectivo</p>
            <h3 className="text-2xl font-bold text-slate-800">Bs. <AnimatedCounter value={systemCash} /></h3>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-lg bg-blue-50 text-blue-600"><QrCode size={24} /></div>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total QR / Código</p>
            <h3 className="text-2xl font-bold text-slate-800">Bs. <AnimatedCounter value={qrTotal} /></h3>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-lg bg-purple-50 text-purple-600"><CreditCard size={24} /></div>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Transferencia</p>
            <h3 className="text-2xl font-bold text-slate-800">Bs. <AnimatedCounter value={transferTotal} /></h3>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-[#0F172A] rounded-xl shadow-md p-6 flex flex-col justify-between border-b-4 border-amber-500 text-white relative overflow-hidden">
          <div className="absolute -right-6 -top-6 opacity-10"><Wallet size={120} /></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 rounded-lg bg-amber-500 text-[#0F172A]"><Wallet size={24} /></div>
          </div>
          <div className="relative z-10">
            <p className="text-sm font-medium text-amber-500 mb-1">Total General del Día</p>
            <h3 className="text-3xl font-bold">Bs. <AnimatedCounter value={totalGeneral} /></h3>
          </div>
        </motion.div>
      </div>

      {/* Section 2: Registro de Movimientos */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="text-lg font-bold text-slate-800 flex items-center">Registro de Movimientos de Caja</h3>
          <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center text-sm font-medium transition-colors shadow-sm">
            <Plus size={16} className="mr-2" /> Registrar Movimiento Manual
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-slate-500 text-sm uppercase tracking-wider border-b border-slate-100">
                <th className="p-4 font-medium">Hora</th>
                <th className="p-4 font-medium">Tipo</th>
                <th className="p-4 font-medium">Concepto</th>
                <th className="p-4 font-medium text-right">Monto (Bs.)</th>
                <th className="p-4 font-medium text-center">Registrado por</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {movements.map((mov, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-slate-500">{mov.time}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${mov.type === 'INGRESO' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {mov.type}
                    </span>
                  </td>
                  <td className="p-4 font-medium text-slate-700">{mov.concept}</td>
                  <td className={`p-4 text-right font-bold ${mov.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {mov.amount > 0 ? `+${mov.amount}` : mov.amount}
                  </td>
                  <td className="p-4 text-center text-slate-500 text-sm">{mov.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Section 3: Cuadre de Caja Form */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden relative">
        <div className="h-1 w-full bg-amber-500 absolute top-0 left-0"></div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center"><Lock className="mr-2 text-amber-500" /> Cuadre de Caja</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Sistema Registró (Efectivo)</label>
              <div className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 font-bold text-lg cursor-not-allowed">
                Bs. {systemCash.toLocaleString()}
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Efectivo Contado Físicamente</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Bs.</span>
                <input 
                  type="number" 
                  value={physicalCash}
                  onChange={(e) => setPhysicalCash(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border-2 border-amber-200 focus:border-amber-500 rounded-lg focus:ring-4 focus:ring-amber-500/20 focus:outline-none text-lg font-bold text-slate-800 transition-all" 
                  placeholder="0.00" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Diferencia</label>
              <div className={`w-full px-4 py-3 border rounded-lg font-bold text-lg flex items-center justify-between ${physicalCash === '' ? 'bg-slate-50 border-slate-200 text-slate-400' : difference < 0 ? 'bg-red-50 border-red-200 text-red-600' : 'bg-green-50 border-green-200 text-green-600'}`}>
                <span>Bs. {physicalCash === '' ? '0' : difference > 0 ? `+${difference}` : difference}</span>
                {physicalCash !== '' && (difference < 0 ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />)}
              </div>
            </div>
          </div>
          
          <div className="space-y-2 mb-8">
            <label className="block text-sm font-medium text-slate-700">Observaciones del Cierre (Opcional)</label>
            <textarea rows="2" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none resize-none" placeholder="Justifique faltantes o sobrantes aquí..."></textarea>
          </div>

          <button className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg shadow-sm transition-colors flex items-center justify-center text-lg">
            <Lock className="mr-2" size={24} />
            Confirmar Cierre de Caja
          </button>
        </div>
      </motion.div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden p-6 relative">
              <h3 className="text-xl font-bold text-slate-800 mb-2">¿Estás seguro de cerrar la caja?</h3>
              <p className="text-slate-500 mb-6">Una vez cerrada, no podrás registrar más movimientos hasta el siguiente turno.</p>
              <div className="flex gap-4">
                <button onClick={() => setShowModal(false)} className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition-colors">Cancelar</button>
                <button onClick={() => { setIsBoxOpen(false); setShowModal(false); }} className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg transition-colors shadow-sm flex items-center justify-center">
                  <Lock size={18} className="mr-2" /> Cerrar Caja
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
