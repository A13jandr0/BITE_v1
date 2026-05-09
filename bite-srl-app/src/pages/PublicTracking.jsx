import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, MapPin, MessageCircle } from 'lucide-react';

export default function PublicTracking() {
  const [searched, setSearched] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-[#0F172A] text-white p-4 text-center">
        <h1 className="text-xl font-black tracking-widest text-amber-500">BITE <span className="text-white">srl.</span></h1>
      </header>

      <main className="flex-1 flex flex-col items-center p-6 mt-10">
        <div className="w-full max-w-md text-center space-y-6">
          <h2 className="text-2xl font-black text-slate-800">Rastrea tu Pedido o Equipo</h2>
          <p className="text-slate-500 text-sm">Ingresa tu número de guía de envío o código de seguimiento del taller.</p>
          
          <div className="relative">
            <input 
              type="text" 
              placeholder="Ej: GU-2024-4521" 
              className="w-full px-6 py-4 text-lg border-2 border-slate-200 rounded-xl focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 outline-none transition-all shadow-sm"
            />
            <button onClick={() => setSearched(true)} className="absolute right-2 top-2 bottom-2 bg-amber-500 hover:bg-amber-600 text-white px-6 font-bold rounded-lg transition-colors">
              Rastrear
            </button>
          </div>

          {searched && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 text-left mt-8">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-4 mb-4">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center"><Package size={24} /></div>
                <div>
                  <h3 className="font-black text-slate-800 text-lg">Guía #GU-2024-4521</h3>
                  <p className="text-slate-500 text-sm">Destino: Santa Cruz, BO</p>
                </div>
              </div>
              <div className="relative pl-6 space-y-6 before:absolute before:inset-0 before:ml-2.5 before:w-0.5 before:bg-slate-200">
                <div className="relative">
                  <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-green-500 border-2 border-white z-10"></div>
                  <p className="font-bold text-slate-800">Registrado en BITE srl.</p>
                  <p className="text-xs text-slate-400">25 Oct 2026, 14:30</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-amber-500 border-2 border-white z-10 animate-pulse shadow-[0_0_10px_#F59E0B]"></div>
                  <p className="font-bold text-amber-600">En Tránsito</p>
                  <p className="text-xs text-slate-400">Actualizado hace 2 horas</p>
                </div>
                <div className="relative opacity-50">
                  <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-slate-300 border-2 border-white z-10"></div>
                  <p className="font-bold text-slate-800">Entregado</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t p-6 text-center text-sm text-slate-500 space-y-4">
        <p>Av. Principal #123, Santa Cruz, Bolivia</p>
        <button className="mx-auto flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-green-600 transition-colors">
          <MessageCircle size={20} /> Contactar Soporte
        </button>
      </footer>
    </div>
  );
}
