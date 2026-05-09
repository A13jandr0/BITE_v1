import React from 'react';
import { Search, ShoppingBag, Home, Package, FileText, Phone, MessageCircle } from 'lucide-react';

export default function MobileCatalog() {
  const products = [
    { name: 'Pantalla Samsung A52', price: 185, cat: 'Pantallas', stock: true },
    { name: 'Batería iPhone 11', price: 120, cat: 'Baterías', stock: true },
    { name: 'Microscopio AK-1', price: 850, cat: 'Herramientas', stock: false },
    { name: 'Pinzas Curvas Tweezer', price: 45, cat: 'Partes Pequeñas', stock: true },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20 max-w-md mx-auto shadow-2xl relative overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-[#0F172A] p-4 text-white rounded-b-2xl shadow-md z-10 relative">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-black tracking-widest text-amber-500">BITE <span className="text-white">srl.</span></h1>
          <div className="relative">
            <ShoppingBag />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">2</span>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Buscar repuesto..." className="w-full pl-10 pr-4 py-3 rounded-xl text-slate-800 outline-none font-medium shadow-inner" />
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto p-4 hide-scrollbar">
        {['Todos', 'Pantallas', 'Baterías', 'Herramientas', 'Partes'].map((c, i) => (
          <button key={i} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${i===0?'bg-amber-500 text-white shadow-md':'bg-white text-slate-600 border border-slate-200'}`}>
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="p-4 grid grid-cols-2 gap-4 flex-1 overflow-y-auto">
        {products.map((p, i) => (
          <div key={i} className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 active:scale-95 transition-transform flex flex-col">
            <div className="w-full h-32 bg-slate-100 rounded-xl mb-3"></div>
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{p.cat}</p>
            <h3 className="font-bold text-slate-800 text-sm leading-tight mb-2 line-clamp-2">{p.name}</h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="font-black text-amber-600">Bs. {p.price}</span>
              <div className={`w-2 h-2 rounded-full ${p.stock ? 'bg-green-500' : 'bg-red-500'}`}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-4 flex justify-between items-center text-slate-400 z-20">
        <div className="flex flex-col items-center text-amber-500"><Home size={24} /><span className="text-[10px] font-bold mt-1">Inicio</span></div>
        <div className="flex flex-col items-center hover:text-slate-800 transition-colors"><Package size={24} /><span className="text-[10px] font-bold mt-1">Rastreo</span></div>
        <div className="flex flex-col items-center hover:text-slate-800 transition-colors"><FileText size={24} /><span className="text-[10px] font-bold mt-1">Coti</span></div>
        <div className="flex flex-col items-center hover:text-slate-800 transition-colors"><Phone size={24} /><span className="text-[10px] font-bold mt-1">Ayuda</span></div>
      </div>
    </div>
  );
}
