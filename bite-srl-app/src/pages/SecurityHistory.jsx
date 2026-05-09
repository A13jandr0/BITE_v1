import React from 'react';
import { ShieldAlert, Shield, ToggleLeft, ToggleRight, User, AlertTriangle } from 'lucide-react';

export default function SecurityHistory() {
  return (
    <div className="space-y-6 pb-10">
      {/* Banner */}
      <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 flex justify-between items-center">
        <div className="flex items-center text-emerald-700 font-bold">
          <Shield className="mr-3" size={24} /> Sistema Seguro — Sin actividad sospechosa detectada
        </div>
        <button className="px-4 py-2 border-2 border-red-500 text-red-600 hover:bg-red-50 rounded-lg flex items-center text-sm font-bold transition-colors">
          <ShieldAlert size={16} className="mr-2" /> Forzar Cierre de Sesión Global
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b bg-slate-50 font-bold text-slate-800 flex items-center">
            <Shield size={18} className="mr-2 text-slate-400" /> Auditoría Completa
          </div>
          <table className="w-full text-left text-sm font-mono">
            <thead className="bg-slate-800 text-slate-300">
              <tr>
                <th className="p-3">ID Evento</th>
                <th className="p-3">Fecha/Hora</th>
                <th className="p-3">Usuario</th>
                <th className="p-3">Acción</th>
                <th className="p-3">IP</th>
                <th className="p-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-slate-500">EV-9021</td>
                <td className="p-3">27/10/26 14:02:11</td>
                <td className="p-3 font-bold font-sans text-slate-700">Admin</td>
                <td className="p-3 text-blue-600">Exportó Reporte</td>
                <td className="p-3">192.168.1.104</td>
                <td className="p-3"><span className="bg-green-100 text-green-700 px-2 py-0.5 rounded font-sans text-xs font-bold">Normal</span></td>
              </tr>
              <tr className="hover:bg-red-50">
                <td className="p-3 text-slate-500">EV-9020</td>
                <td className="p-3">27/10/26 03:15:00</td>
                <td className="p-3 font-bold font-sans text-slate-700">Desconocido</td>
                <td className="p-3 text-red-600">Intento Fallido (x3)</td>
                <td className="p-3 text-red-500">45.22.19.102</td>
                <td className="p-3"><span className="bg-red-100 text-red-700 px-2 py-0.5 rounded font-sans text-xs font-bold">Sospechoso</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h3 className="font-bold text-slate-800 mb-4 border-b pb-2">Configuración de Seguridad</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="text-sm">
                  <p className="font-bold text-slate-700">Autenticación 2FA</p>
                  <p className="text-slate-500">Requerir en toda la empresa</p>
                </div>
                <ToggleRight className="text-green-500" size={32} />
              </div>
              <div className="flex justify-between items-center">
                <div className="text-sm">
                  <p className="font-bold text-slate-700">Bloqueo tras intentos</p>
                </div>
                <input type="number" defaultValue={3} className="w-16 border rounded p-1 text-center" />
              </div>
              <div className="flex justify-between items-center">
                <div className="text-sm">
                  <p className="font-bold text-slate-700">Timeout sesión (min)</p>
                </div>
                <input type="number" defaultValue={30} className="w-16 border rounded p-1 text-center" />
              </div>
              <button className="w-full mt-4 bg-amber-500 text-white font-bold py-2 rounded-lg hover:bg-amber-600">
                Guardar Configuración
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
