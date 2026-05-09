import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DollarSign, Plus, Paperclip, BarChart2, Edit, Trash2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export default function Expenses() {
  const [showModal, setShowModal] = useState(false);

  const stats = [
    { title: 'Gastos del Día (Bs.)', value: '450.00', isUp: false },
    { title: 'Gastos del Mes (Bs.)', value: '12,450.00', isUp: true },
    { title: 'Cat. Mayor Gasto', value: 'Alquiler', isUp: false },
  ];

  const pieData = [
    { name: 'Alquiler', value: 4000, color: '#3B82F6' },
    { name: 'Sueldos', value: 6000, color: '#10B981' },
    { name: 'Servicios', value: 800, color: '#F59E0B' },
    { name: 'Transporte', value: 1200, color: '#8B5CF6' },
    { name: 'Otros', value: 450, color: '#64748B' },
  ];

  const expensesList = [
    { id: 1, date: '27 Oct 2026', cat: 'Transporte', desc: 'Combustible Camioneta', amount: 150, user: 'Admin', hasProof: true, color: 'bg-purple-100 text-purple-700' },
    { id: 2, date: '26 Oct 2026', cat: 'Servicios Básicos', desc: 'Factura Internet y Telefonía', amount: 350, user: 'Admin', hasProof: true, color: 'bg-amber-100 text-amber-700' },
    { id: 3, date: '25 Oct 2026', cat: 'Insumos', desc: 'Material limpieza y café', amount: 280, user: 'Ana V.', hasProof: false, color: 'bg-slate-100 text-slate-700' },
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
            <p className="text-sm font-medium text-slate-500 mb-1">{s.title}</p>
            <h3 className="text-2xl font-bold text-slate-800">{s.value}</h3>
          </div>
        ))}
        <div className="bg-emerald-50 p-5 rounded-xl shadow-sm border border-emerald-200">
          <p className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-1">Balance Mes (Ing - Gas)</p>
          <h3 className="text-2xl font-black text-emerald-600">+ Bs. 32,500.00</h3>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
        <div className="flex gap-4">
          <input type="date" className="px-4 py-2 border rounded-lg text-sm outline-none focus:border-amber-500" />
          <select className="px-4 py-2 border rounded-lg text-sm outline-none focus:border-amber-500">
            <option>Todas las Categorías</option>
            <option>Alquiler</option>
            <option>Transporte</option>
          </select>
        </div>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center font-medium shadow-sm">
          <Plus size={18} className="mr-2" /> Registrar Gasto
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b bg-slate-50 font-bold text-slate-700">Historial de Gastos</div>
          <table className="w-full text-left text-sm">
            <thead className="bg-white text-slate-500 uppercase">
              <tr>
                <th className="p-4">Fecha</th>
                <th className="p-4">Categoría</th>
                <th className="p-4">Descripción</th>
                <th className="p-4">Monto (Bs.)</th>
                <th className="p-4 text-center">Resp.</th>
                <th className="p-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {expensesList.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="p-4 text-slate-500">{row.date}</td>
                  <td className="p-4"><span className={`px-2.5 py-1 rounded-full text-xs font-bold ${row.color}`}>{row.cat}</span></td>
                  <td className="p-4 text-slate-700 font-medium">{row.desc}</td>
                  <td className="p-4 font-bold text-slate-800">{row.amount}</td>
                  <td className="p-4 text-center text-slate-500">{row.hasProof && <Paperclip size={16} className="inline mr-1" />}{row.user}</td>
                  <td className="p-4 text-center flex justify-center gap-2">
                    <button className="text-slate-400 hover:text-blue-500"><Edit size={16}/></button>
                    <button className="text-slate-400 hover:text-red-500"><Trash2 size={16}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center"><BarChart2 className="mr-2 text-amber-500"/> Distribución Mensual</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={(v) => `Bs. ${v}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
