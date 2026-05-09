import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PackageX, Truck, Wrench, ShieldAlert, CheckCircle2, BellRing } from 'lucide-react';

export default function Notifications() {
  const [activeTab, setActiveTab] = useState('Todas');

  const notifications = [
    { id: 1, type: 'stock', title: 'Stock Crítico', desc: 'Pantalla Samsung A32 tiene solo 3 unidades en Local Pantallas.', time: 'hace 5 minutos', unread: true, icon: <PackageX size={20} />, color: 'border-l-red-500', iconColor: 'text-red-500', bg: 'bg-red-50' },
    { id: 2, type: 'logistica', title: 'Envío Retrasado', desc: 'Guía #4521 hacia Santa Cruz lleva 3 días sin actualización.', time: 'hace 2 horas', unread: true, icon: <Truck size={20} />, color: 'border-l-amber-500', iconColor: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 3, type: 'taller', title: 'Equipo Listo', desc: 'Samsung S21 de Juan Pérez está reparado y listo para entrega.', time: 'hace 4 horas', unread: false, icon: <Wrench size={20} />, color: 'border-l-blue-500', iconColor: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 4, type: 'sistema', title: 'Importación Recibida', desc: 'Póliza #2024-089 llegó con 240 unidades registradas.', time: 'hace 1 día', unread: false, icon: <CheckCircle2 size={20} />, color: 'border-l-green-500', iconColor: 'text-green-500', bg: 'bg-green-50' },
    { id: 5, type: 'sistema', title: 'Acceso al Sistema', desc: 'Usuario vendedor2 inició sesión desde nuevo dispositivo.', time: 'hace 2 días', unread: false, icon: <ShieldAlert size={20} />, color: 'border-l-slate-400', iconColor: 'text-slate-500', bg: 'bg-slate-100' },
  ];

  const filteredNotifs = activeTab === 'Todas' 
    ? notifications 
    : activeTab === 'No Leídas' 
      ? notifications.filter(n => n.unread)
      : notifications.filter(n => n.type === activeTab.toLowerCase());

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      {/* Header Tabs */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex gap-2 overflow-x-auto w-full hide-scrollbar pb-2 sm:pb-0">
          {['Todas', 'No Leídas', 'Stock', 'Logística', 'Taller', 'Sistema'].map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <button className="text-amber-600 hover:text-amber-700 text-sm font-bold whitespace-nowrap px-2">
          Marcar todas como leídas
        </button>
      </div>

      {/* Feed */}
      <div className="space-y-4">
        {filteredNotifs.length > 0 ? (
          filteredNotifs.map((notif, idx) => (
            <motion.div 
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`bg-white rounded-xl shadow-sm border border-slate-100 p-5 flex items-start border-l-4 ${notif.color} hover:shadow-md transition-shadow cursor-pointer`}
            >
              <div className={`p-3 rounded-full mr-4 ${notif.bg} ${notif.iconColor}`}>
                {notif.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-slate-800 flex items-center">
                    {notif.title}
                    {notif.unread && <span className="ml-3 px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider">Nueva</span>}
                  </h4>
                  <span className="text-xs text-slate-400 whitespace-nowrap ml-4">{notif.time}</span>
                </div>
                <p className="text-sm text-slate-600">{notif.desc}</p>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-100">
            <BellRing size={48} className="mx-auto text-slate-200 mb-4" />
            <h3 className="text-lg font-bold text-slate-800 mb-1">Nada por aquí</h3>
            <p className="text-slate-500">No tienes notificaciones en esta categoría.</p>
          </div>
        )}
      </div>

      {/* Settings Panel */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mt-8">
        <h3 className="text-lg font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">Configurar Alertas del Sistema</h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-700">Alertar cuando stock baje de:</p>
              <p className="text-sm text-slate-500">Aplica a todos los repuestos del catálogo</p>
            </div>
            <div className="flex items-center gap-4">
              <input type="number" defaultValue="5" className="w-20 px-3 py-2 border rounded-lg text-center font-bold text-slate-700 outline-none focus:border-amber-500" />
              <div className="w-12 h-6 bg-amber-500 rounded-full relative cursor-pointer"><div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div></div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-700">Notificar envíos sin actualizar por más de:</p>
              <p className="text-sm text-slate-500">Días consecutivos sin cambiar de estado</p>
            </div>
            <div className="flex items-center gap-4">
              <input type="number" defaultValue="3" className="w-20 px-3 py-2 border rounded-lg text-center font-bold text-slate-700 outline-none focus:border-amber-500" />
              <div className="w-12 h-6 bg-amber-500 rounded-full relative cursor-pointer"><div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div></div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-700">Recordatorio de Cierre de Caja</p>
              <p className="text-sm text-slate-500">Hora diaria de notificación</p>
            </div>
            <div className="flex items-center gap-4">
              <input type="time" defaultValue="19:00" className="px-3 py-2 border rounded-lg text-center font-bold text-slate-700 outline-none focus:border-amber-500" />
              <div className="w-12 h-6 bg-amber-500 rounded-full relative cursor-pointer"><div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
