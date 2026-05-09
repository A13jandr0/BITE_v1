import React from 'react';
import { BarChart2, DollarSign, Target, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function LocalProfitability() {
  const data = [
    { name: 'Local Pantallas', ventas: 125000, color: '#3B82F6' },
    { name: 'Local Baterías', ventas: 85000, color: '#10B981' },
    { name: 'Herramientas', ventas: 45000, color: '#F59E0B' },
    { name: 'Partes Pequeñas', ventas: 25000, color: '#8B5CF6' },
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="flex gap-2">
        {['Hoy', 'Semana', 'Mes', 'Año'].map(t => (
          <button key={t} className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">{t}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {data.map((d, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 border-t-4" style={{borderTopColor: d.color}}>
            <h3 className="font-bold text-slate-700 mb-2">{d.name}</h3>
            <p className="text-xs text-slate-400 uppercase">Total Vendido</p>
            <p className="text-2xl font-black text-slate-800 mb-4">Bs. {(d.ventas/1000).toFixed(1)}k</p>
            <div className="h-10 w-full bg-slate-50 rounded mt-auto flex items-end p-1 gap-1">
              {[4,7,3,8,5,9,6].map((h,j) => (
                <div key={j} className="flex-1 rounded-sm opacity-50" style={{height: `${h}0%`, backgroundColor: d.color}}></div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
        <h3 className="font-bold text-slate-800 mb-6">Comparativo de Ventas por Local</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: '#f8fafc'}} />
              <Bar dataKey="ventas" radius={[4,4,0,0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
