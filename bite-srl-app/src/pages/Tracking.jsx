import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  MapPin, 
  User, 
  Navigation, 
  Clock, 
  Bell, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar
} from 'lucide-react';

export default function Tracking() {
  const [toast, setToast] = useState(false);
  const [selectedShipmentId, setSelectedShipmentId] = useState(1);

  // Datos de envíos mock (estado mutable para demostrar interactividad real)
  const [shipments, setShipments] = useState([
    { 
      id: 1, 
      guide: 'G-24890', 
      dest: 'Santa Cruz de la Sierra', 
      client: 'Juan Carlos Pérez', 
      status: 'En Tránsito', 
      step: 2,
      history: {
        step1: '28 May 2026, 08:30 AM',
        step2: '28 May 2026, 14:15 PM',
        step3: '--'
      }
    },
    { 
      id: 2, 
      guide: 'G-24891', 
      dest: 'Cochabamba - Centro', 
      client: 'María Elizabeth Gómez', 
      status: 'Entregado', 
      step: 3,
      history: {
        step1: '27 May 2026, 09:10 AM',
        step2: '27 May 2026, 16:30 PM',
        step3: '28 May 2026, 11:00 AM'
      }
    },
    { 
      id: 3, 
      guide: 'G-24892', 
      dest: 'Oruro - Zona Sud', 
      client: 'Carlos Ruiz Rojas', 
      status: 'Preparando', 
      step: 1,
      history: {
        step1: '28 May 2026, 16:00 PM',
        step2: '--',
        step3: '--'
      }
    },
    { 
      id: 4, 
      guide: 'G-24893', 
      dest: 'Potosí - Villa Imperial', 
      client: 'Patricia Andrade Flores', 
      status: 'En Tránsito', 
      step: 2,
      history: {
        step1: '28 May 2026, 10:00 AM',
        step2: '28 May 2026, 17:45 PM',
        step3: '--'
      }
    },
  ]);

  const selectedShipment = shipments.find(s => s.id === selectedShipmentId) || shipments[0];

  // Actualizar el estado de la encomienda seleccionada
  const handleUpdateStatus = () => {
    if (selectedShipment.step >= 3) return;

    const nextStep = selectedShipment.step + 1;
    let nextStatus = 'Preparando';
    if (nextStep === 2) nextStatus = 'En Tránsito';
    if (nextStep === 3) nextStatus = 'Entregado';

    const now = new Date();
    const formattedTime = `${now.getDate()} May 2026, ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} PM`;

    const updatedHistory = { ...selectedShipment.history };
    if (nextStep === 2) updatedHistory.step2 = formattedTime;
    if (nextStep === 3) updatedHistory.step3 = formattedTime;

    setShipments(shipments.map(s => {
      if (s.id === selectedShipment.id) {
        return {
          ...s,
          step: nextStep,
          status: nextStatus,
          history: updatedHistory
        };
      }
      return s;
    }));

    // Disparar la notificación toast verde
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  };

  const getBadgeStyle = (status) => {
    switch (status) {
      case 'Entregado':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200/50';
      case 'En Tránsito':
        return 'bg-amber-50 text-amber-700 border-amber-200/50';
      default: // Preparando
        return 'bg-slate-100 text-slate-600 border-slate-200/50';
    }
  };

  const steps = [
    { num: 1, title: 'Preparando Paquete', desc: 'Embalaje y registro en local físico.', icon: Package },
    { num: 2, title: 'En Tránsito', desc: 'Envío terrestre interdepartamental.', icon: Truck },
    { num: 3, title: 'Entregado al Cliente', desc: 'Paquete recibido a conformidad.', icon: CheckCircle },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative h-[calc(100vh-7rem)] flex flex-col">
      
      {/* Notificación Toast Flotante */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9, x: '-50%' }}
            animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
            exit={{ opacity: 0, y: 30, scale: 0.9, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-50 flex items-center gap-3 bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl border border-emerald-500 min-w-[340px]"
          >
            <div className="p-1 bg-emerald-700 rounded-lg">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm">Estado actualizado</p>
              <p className="text-emerald-100 text-xs">App del cliente notificada ✓</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Encabezado */}
      <header className="shrink-0">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Control de Encomiendas y Rastreo
        </h1>
        <p className="text-slate-500 mt-1 text-sm font-medium">
          Monitorea y despacha envíos a nivel nacional. Las actualizaciones notifican instantáneamente a los clientes.
        </p>
      </header>

      {/* Split-Screen Layout */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden min-h-0">
        
        {/* Panel Izquierdo (45% ancho) */}
        <div className="w-full lg:w-[45%] bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
          
          <div className="p-5 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
              </span>
              <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider">
                Despachos del Día
              </h2>
            </div>
            <span className="px-2.5 py-1 bg-slate-200 text-slate-700 text-xs font-bold rounded-lg">
              {shipments.length} Envíos
            </span>
          </div>

          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase tracking-wider border-b border-slate-100 font-bold">
                  <th className="p-4 pl-6">Nro Guía</th>
                  <th className="p-4">Destino</th>
                  <th className="p-4">Cliente</th>
                  <th className="p-4 pr-6">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {shipments.map((s) => {
                  const isSelected = selectedShipment.id === s.id;
                  return (
                    <motion.tr 
                      key={s.id}
                      onClick={() => setSelectedShipmentId(s.id)}
                      className={`cursor-pointer transition-all duration-200 border-l-4 relative ${
                        isSelected 
                          ? 'bg-slate-50/80 border-l-amber-500' 
                          : 'hover:bg-slate-50/40 border-l-transparent'
                      }`}
                      whileHover={{ x: 2 }}
                    >
                      <td className="p-4 pl-6 font-bold text-slate-900 text-sm">
                        {s.guide}
                      </td>
                      <td className="p-4 text-slate-600 text-xs font-semibold">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate max-w-[120px]">{s.dest}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-600 text-xs font-semibold">
                        <div className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate max-w-[110px]">{s.client}</span>
                        </div>
                      </td>
                      <td className="p-4 pr-6">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${getBadgeStyle(s.status)}`}>
                          {s.status}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panel Derecho (55% ancho) */}
        <div className="w-full lg:w-[55%] bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedShipment.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col p-6 lg:p-8 overflow-y-auto"
            >
              {/* Encabezado del Detalle */}
              <div className="border-b border-slate-100 pb-5 shrink-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider bg-slate-100 px-2 py-0.5 rounded">
                      Guía Logística
                    </span>
                    <span className="text-xs font-bold text-amber-500">BITE srl.</span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 mt-1 flex items-center gap-2">
                    {selectedShipment.guide}
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs font-semibold text-slate-400">Cliente Destinatario</p>
                  <p className="text-sm font-bold text-slate-800">{selectedShipment.client}</p>
                </div>
              </div>

              {/* Información de Ruta */}
              <div className="grid grid-cols-2 gap-4 bg-slate-50/60 border border-slate-100 rounded-xl p-4 my-5 shrink-0">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Origen</div>
                  <div className="text-xs font-bold text-slate-700 mt-0.5">La Paz Central (BITE srl.)</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Destino Final</div>
                  <div className="text-xs font-bold text-slate-700 mt-0.5">{selectedShipment.dest}</div>
                </div>
              </div>

              {/* Stepper / Timeline Vertical */}
              <div className="flex-1 pl-4 py-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
                  Progreso del Envío
                </h3>
                
                <div className="relative border-l-2 border-slate-200 ml-4 space-y-8 pb-4">
                  {steps.map((step, idx) => {
                    const isActive = selectedShipment.step === step.num;
                    const isCompleted = selectedShipment.step > step.num;
                    
                    // Obtener la fecha/hora de actualización
                    let updateTime = '--';
                    if (step.num === 1) updateTime = selectedShipment.history.step1;
                    if (step.num === 2) updateTime = selectedShipment.history.step2;
                    if (step.num === 3) updateTime = selectedShipment.history.step3;

                    const StepIcon = step.icon;

                    return (
                      <div key={step.num} className="relative pl-8">
                        
                        {/* Indicador / Círculo en la Línea de Tiempo */}
                        <div className={`absolute -left-[17px] top-1.5 h-8 w-8 rounded-full border-2 flex items-center justify-center bg-white transition-all duration-300 ${
                          isActive 
                            ? 'border-amber-500 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)] scale-110' 
                            : isCompleted 
                              ? 'border-emerald-500 bg-emerald-500 text-white' 
                              : 'border-slate-300 text-slate-400'
                        }`}>
                          <StepIcon className={`w-4 h-4 ${isActive ? 'animate-pulse' : ''}`} />
                        </div>

                        {/* Contenido del Paso */}
                        <div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <h4 className={`text-sm font-bold transition-colors duration-300 ${
                              isActive 
                                ? 'text-amber-600' 
                                : isCompleted 
                                  ? 'text-slate-800 font-semibold' 
                                  : 'text-slate-400'
                            }`}>
                              {step.title}
                            </h4>
                            {updateTime !== '--' && (
                              <span className="inline-flex items-center text-[10px] text-slate-400 font-semibold gap-1 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                                <Clock className="w-3 h-3" />
                                {updateTime}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400 mt-1 max-w-sm">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Botón de Acción */}
              <div className="border-t border-slate-100 pt-5 mt-auto shrink-0">
                <button
                  onClick={handleUpdateStatus}
                  disabled={selectedShipment.step >= 3}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 border transition-all duration-200 cursor-pointer ${
                    selectedShipment.step >= 3
                      ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-amber-500 hover:bg-amber-600 active:scale-[0.99] text-slate-950 border-amber-400/40 shadow-md shadow-amber-500/10'
                  }`}
                >
                  {selectedShipment.step >= 3 ? (
                    <>
                      <ShieldCheck className="w-5 h-5" />
                      Envío Completado y Entregado
                    </>
                  ) : (
                    <>
                      <Navigation className="w-4 h-4 animate-bounce" />
                      Actualizar Estado a: {selectedShipment.step === 1 ? 'En Tránsito' : 'Entregado'}
                    </>
                  )}
                </button>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
