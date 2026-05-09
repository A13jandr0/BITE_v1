import React from 'react';
import { motion } from 'framer-motion';
import { Map, PackageCheck, Truck, Navigation } from 'lucide-react';

export default function DeliveryMap() {
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4">
      {/* Top Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <input type="date" className="px-4 py-2 border rounded-lg text-sm outline-none" />
          <div className="flex gap-3 text-xs font-bold text-slate-500 uppercase">
            <span className="flex items-center"><div className="w-3 h-3 rounded-full bg-red-500 mr-1"></div> Pendiente</span>
            <span className="flex items-center"><div className="w-3 h-3 rounded-full bg-yellow-500 mr-1"></div> En Tránsito</span>
            <span className="flex items-center"><div className="w-3 h-3 rounded-full bg-green-500 mr-1"></div> Entregado</span>
          </div>
        </div>
        <div className="font-bold text-amber-600 bg-amber-50 px-4 py-2 rounded-lg">
          43 Envíos Hoy
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Map Area Placeholder */}
        <div className="flex-1 bg-slate-200 rounded-xl border border-slate-300 relative overflow-hidden flex flex-col items-center justify-center">
          <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Bolivia_location_map.svg/1024px-Bolivia_location_map.svg.png')] bg-contain bg-center bg-no-repeat opacity-30"></div>
          <Map size={48} className="text-slate-400 mb-4 z-10" />
          <h2 className="text-2xl font-bold text-slate-600 z-10">Mapa Interactivo</h2>
          <p className="text-slate-500 z-10">(Simulación de Leaflet.js / Google Maps)</p>
          
          {/* Mock Pins */}
          <div className="absolute top-[40%] left-[30%] text-red-500 animate-bounce z-20"><Navigation className="fill-current" /></div>
          <div className="absolute top-[50%] left-[40%] text-green-500 z-20"><Navigation className="fill-current" /></div>
          <div className="absolute top-[60%] left-[60%] text-yellow-500 z-20"><Navigation className="fill-current" /></div>
        </div>

        {/* Right Panel */}
        <div className="w-96 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
          <div className="p-4 border-b bg-slate-50 font-bold text-slate-800">Listado de Entregas</div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="p-3 border rounded-lg hover:border-amber-500 cursor-pointer transition-colors bg-white">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-sm text-slate-800">GU-{4520 + i}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${i%3===0?'bg-green-100 text-green-700':i%2===0?'bg-yellow-100 text-yellow-700':'bg-red-100 text-red-700'}`}>
                    {i%3===0?'Entregado':i%2===0?'En Tránsito':'Pendiente'}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-600">Santa Cruz - Empresa Alpha</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
