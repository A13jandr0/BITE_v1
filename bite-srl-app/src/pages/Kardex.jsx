import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Download, Plus } from 'lucide-react';

export default function Kardex() {
  const movs = [
    { id: 'MOV-10045', date: '2023-10-25 14:30', user: 'Admin', product: 'Pantalla Samsung A52', type: 'SALIDA por Venta', qty: -1, stock: 4 },
    { id: 'MOV-10044', date: '2023-10-25 10:15', user: 'Admin', product: 'Batería iPhone 11', type: 'INGRESO por Importación', qty: 50, stock: 65 },
    { id: 'MOV-10043', date: '2023-10-24 16:45', user: 'Carlos T.', product: 'Pinza Bruselas', type: 'SALIDA por Venta', qty: -2, stock: 8 },
    { id: 'MOV-10042', date: '2023-10-24 11:20', user: 'Ana V.', product: 'Pantalla Samsung A52', type: 'SALIDA por Venta', qty: -1, stock: 5 },
    { id: 'MOV-10041', date: '2023-10-23 09:00', user: 'Admin', product: 'Display Moto G30', type: 'INGRESO por Importación', qty: 20, stock: 22 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 relative overflow-hidden">
      {/* Decorative immutable watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none flex flex-col items-center justify-center">
        <Lock size={200} />
        <span className="text-4xl font-black mt-4 uppercase tracking-[1em]">Auditado</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 relative z-10 gap-4">
        <div className="flex items-center text-slate-800">
          <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mr-3 border border-slate-200 shadow-inner">
            <Lock size={20} className="text-slate-500" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Registro de Auditoría</h2>
            <p className="text-xs text-slate-500 font-mono">Inmutable. Sólo lectura.</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-lg flex items-center font-medium transition-colors shadow-sm">
            <Download size={18} className="mr-2" />
            Exportar a Excel
          </button>
          <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center font-medium transition-colors shadow-sm">
            <Plus size={18} className="mr-2" />
            Registrar Nueva Póliza
          </button>
        </div>
      </div>

      <div className="overflow-x-auto relative z-10 border border-slate-200 rounded-lg">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800 text-slate-200 text-xs uppercase tracking-wider border-b border-slate-700 font-mono">
              <th className="p-4 font-medium">ID Movimiento</th>
              <th className="p-4 font-medium">Fecha y Hora</th>
              <th className="p-4 font-medium">Usuario Resp.</th>
              <th className="p-4 font-medium">Producto</th>
              <th className="p-4 font-medium text-center">Tipo de Movimiento</th>
              <th className="p-4 font-medium text-center">Cantidad</th>
              <th className="p-4 font-medium text-right">Stock Resultante</th>
            </tr>
          </thead>
          <tbody className="font-mono text-sm">
            {movs.map((mov, i) => (
              <tr 
                key={mov.id} 
                className={`${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'} border-b border-slate-100 hover:bg-blue-50/50 transition-colors`}
              >
                <td className="p-4 text-slate-500">{mov.id}</td>
                <td className="p-4 text-slate-500">{mov.date}</td>
                <td className="p-4 font-bold text-slate-700">{mov.user}</td>
                <td className="p-4 text-slate-800 font-sans">{mov.product}</td>
                <td className="p-4 text-center">
                  <span className={`inline-flex items-center px-2 py-1 rounded-sm text-xs font-bold font-sans tracking-wide ${
                    mov.type.includes('INGRESO') ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-red-100 text-red-800 border border-red-200'
                  }`}>
                    {mov.type}
                  </span>
                </td>
                <td className={`p-4 text-center font-bold text-lg ${mov.qty > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {mov.qty > 0 ? `+${mov.qty}` : mov.qty}
                </td>
                <td className="p-4 text-right font-black text-slate-800 text-lg">{mov.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
