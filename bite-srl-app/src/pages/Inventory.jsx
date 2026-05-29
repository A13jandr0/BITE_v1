import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Plus, 
  MapPin, 
  Smartphone, 
  Battery, 
  Wrench, 
  Cpu, 
  Zap, 
  Layers, 
  AlertTriangle, 
  X, 
  DollarSign, 
  Tag, 
  Package, 
  CheckCircle2 
} from 'lucide-react';

// Dataset inicial de repuestos
const initialInventory = [
  { id: 1, name: 'Pantalla OLED Samsung Galaxy A52', cat: 'Pantallas', local: 'Local Pantallas', stock: 4, price: 350, icon: 'smartphone' },
  { id: 2, name: 'Batería Litio iPhone 11 Pro Max (Original)', cat: 'Baterías', local: 'Local Baterías', stock: 15, price: 180, icon: 'battery' },
  { id: 3, name: 'Pinza de Precisión Bruselas Vetus ESD-15', cat: 'Herramientas', local: 'Local Herramientas', stock: 8, price: 45, icon: 'wrench' },
  { id: 4, name: 'Display LCD Completo Moto G30', cat: 'Pantallas', local: 'Local Pantallas', stock: 2, price: 280, icon: 'smartphone' },
  { id: 5, name: 'Microscopio Trinocular Estereoscópico Kaili', cat: 'Herramientas', local: 'Local Herramientas', stock: 12, price: 3500, icon: 'cpu' },
  { id: 6, name: 'Módulo de Carga USB-C Redmi Note 10', cat: 'Partes Pequeñas', local: 'Partes Pequeñas', stock: 25, price: 60, icon: 'zap' },
  { id: 7, name: 'Tapa Trasera de Vidrio iPhone 12 Pro', cat: 'Partes Pequeñas', local: 'Partes Pequeñas', stock: 6, price: 120, icon: 'layers' },
  { id: 8, name: 'Cautín Regulable T12 Pro 75W', cat: 'Herramientas', local: 'Local Herramientas', stock: 10, price: 450, icon: 'wrench' },
  { id: 9, name: 'Batería Original Samsung S20 FE', cat: 'Baterías', local: 'Local Baterías', stock: 3, price: 150, icon: 'battery' }
];

export default function Inventory() {
  const [inventory, setInventory] = useState(initialInventory);
  const [selectedLocal, setSelectedLocal] = useState('Todos los Locales');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  // Formulario de nuevo repuesto
  const [newRepuesto, setNewRepuesto] = useState({
    name: '',
    cat: 'Pantallas',
    local: 'Local Pantallas',
    stock: '',
    price: '',
    icon: 'smartphone'
  });

  // Iconos dinámicos basados en string
  const renderItemIcon = (iconName) => {
    const props = { className: "w-5 h-5 text-amber-500" };
    switch (iconName) {
      case 'smartphone': return <Smartphone {...props} />;
      case 'battery': return <Battery {...props} />;
      case 'wrench': return <Wrench {...props} />;
      case 'cpu': return <Cpu {...props} />;
      case 'zap': return <Zap {...props} />;
      case 'layers': return <Layers {...props} />;
      default: return <Package {...props} />;
    }
  };

  // Filtrado de datos
  const filteredInventory = inventory.filter(item => {
    const matchesLocal = selectedLocal === 'Todos los Locales' || item.local === selectedLocal;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.cat.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLocal && matchesSearch;
  });

  // Manejador para agregar repuesto
  const handleAddRepuesto = (e) => {
    e.preventDefault();
    if (!newRepuesto.name || !newRepuesto.stock || !newRepuesto.price) return;

    // Asignar icono según categoría
    let icon = 'package';
    if (newRepuesto.cat === 'Pantallas') icon = 'smartphone';
    else if (newRepuesto.cat === 'Baterías') icon = 'battery';
    else if (newRepuesto.cat === 'Herramientas') icon = 'wrench';
    else if (newRepuesto.cat === 'Partes Pequeñas') icon = 'zap';

    const newItem = {
      id: Date.now(),
      name: newRepuesto.name,
      cat: newRepuesto.cat,
      local: newRepuesto.local,
      stock: parseInt(newRepuesto.stock),
      price: parseFloat(newRepuesto.price),
      icon: icon
    };

    setInventory([newItem, ...inventory]);
    setIsModalOpen(false);
    setNewRepuesto({
      name: '',
      cat: 'Pantallas',
      local: 'Local Pantallas',
      stock: '',
      price: '',
      icon: 'smartphone'
    });
    
    // Notificación de éxito
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  // Animaciones Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in relative">
      
      {/* Notificación Flotante */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl border border-emerald-500"
          >
            <CheckCircle2 className="w-5 h-5 animate-bounce" />
            <span className="font-semibold text-sm">¡Repuesto agregado exitosamente!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Encabezado */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Catálogo de Repuestos
          </h1>
          <p className="text-slate-500 mt-1 text-sm font-medium">
            Control de inventario fragmentado y stock en tiempo real en los 4 locales físicos de BITE srl.
          </p>
        </div>
      </header>

      {/* Barra de Filtros y Búsqueda */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto flex-1">
          {/* Dropdown de Local Físico */}
          <div className="relative min-w-[240px]">
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1 tracking-wider">
              Filtrar por Local Físico
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <select 
                value={selectedLocal}
                onChange={(e) => setSelectedLocal(e.target.value)}
                className="w-full pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 cursor-pointer appearance-none transition-all"
              >
                <option value="Todos los Locales">📍 Todos los Locales</option>
                <option value="Local Baterías">📦 Local Baterías</option>
                <option value="Local Herramientas">🛠️ Local Herramientas</option>
                <option value="Local Pantallas">📱 Local Pantallas</option>
                <option value="Partes Pequeñas">🔌 Partes Pequeñas</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                ▼
              </div>
            </div>
          </div>

          {/* Campo de búsqueda */}
          <div className="flex-1 min-w-[280px]">
            <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1 tracking-wider">
              Búsqueda Rápida
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Buscar por repuesto, código, categoría..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all font-medium text-slate-700"
              />
            </div>
          </div>
        </div>

        {/* Botón agregar repuesto */}
        <div className="pt-5 lg:pt-0 w-full lg:w-auto">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full lg:w-auto px-5 py-3 bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-slate-950 font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-500/20 border border-amber-400/30 cursor-pointer"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
            Agregar Repuesto
          </button>
        </div>
      </div>

      {/* Tabla de Repuestos */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              {/* Encabezado Deep Dark Slate Blue */}
              <tr className="bg-slate-900 text-slate-200 text-xs uppercase tracking-wider font-semibold border-b border-slate-800">
                <th className="p-4 w-20 text-center">Foto</th>
                <th className="p-4">Nombre del Repuesto</th>
                <th className="p-4">Categoría</th>
                <th className="p-4">Local de Origen</th>
                <th className="p-4 text-center">Stock</th>
                <th className="p-4 text-right pr-6">Precio</th>
              </tr>
            </thead>
            
            <motion.tbody 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="divide-y divide-slate-100"
            >
              <AnimatePresence>
                {filteredInventory.length > 0 ? (
                  filteredInventory.map((item) => (
                    <motion.tr 
                      key={item.id}
                      variants={itemVariants}
                      exit={{ opacity: 0, x: -20 }}
                      layoutId={`row-${item.id}`}
                      className="hover:bg-slate-50/80 transition-colors group"
                    >
                      {/* Foto Placeholder */}
                      <td className="p-4 text-center">
                        <div className="w-10 h-10 bg-slate-50 group-hover:bg-amber-50 rounded-xl border border-slate-100 group-hover:border-amber-200/50 flex items-center justify-center transition-colors mx-auto shadow-inner">
                          {renderItemIcon(item.icon)}
                        </div>
                      </td>
                      
                      {/* Nombre del Repuesto */}
                      <td className="p-4 font-semibold text-slate-800 text-sm group-hover:text-amber-600 transition-colors">
                        {item.name}
                      </td>
                      
                      {/* Categoría */}
                      <td className="p-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200/40">
                          {item.cat}
                        </span>
                      </td>
                      
                      {/* Local de Origen */}
                      <td className="p-4">
                        <span className="inline-flex items-center text-xs font-semibold text-slate-500 gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                          {item.local}
                        </span>
                      </td>
                      
                      {/* Stock con indicador animado de Stock Bajo */}
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className={`text-sm font-bold ${item.stock < 10 ? 'text-red-600' : 'text-slate-700'}`}>
                            {item.stock}
                          </span>
                          {item.stock < 10 && (
                            <motion.span 
                              animate={{ opacity: [1, 0.4, 1] }}
                              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-red-50 text-red-600 border border-red-200/60 shadow-sm shadow-red-500/5"
                            >
                              <AlertTriangle className="w-2.5 h-2.5 stroke-[2.5]" />
                              STOCK BAJO
                            </motion.span>
                          )}
                        </div>
                      </td>
                      
                      {/* Precio */}
                      <td className="p-4 text-right font-bold text-slate-800 text-sm pr-6">
                        Bs. {item.price.toFixed(2)}
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <motion.tr variants={itemVariants}>
                    <td colSpan="6" className="p-12 text-center text-slate-400 font-medium">
                      No se encontraron repuestos con los filtros aplicados.
                    </td>
                  </motion.tr>
                )}
              </AnimatePresence>
            </motion.tbody>
          </table>
        </div>
      </div>

      {/* Modal para Agregar Repuesto */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />

            {/* Ventana Modal */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-10"
            >
              
              {/* Header Modal */}
              <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-amber-500 rounded-lg text-slate-950">
                    <Plus className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <h3 className="font-bold text-lg">Agregar Nuevo Repuesto</h3>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Formulario */}
              <form onSubmit={handleAddRepuesto} className="p-6 space-y-4">
                
                {/* Nombre */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">
                    Nombre del Repuesto
                  </label>
                  <div className="relative">
                    <input 
                      type="text" 
                      required
                      placeholder="Ej. Batería iPad Air 4, Display iPhone 13"
                      value={newRepuesto.name}
                      onChange={(e) => setNewRepuesto({...newRepuesto, name: e.target.value})}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-semibold text-slate-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Categoría */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">
                      Categoría
                    </label>
                    <select 
                      value={newRepuesto.cat}
                      onChange={(e) => setNewRepuesto({...newRepuesto, cat: e.target.value})}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 cursor-pointer transition-all font-semibold text-slate-700"
                    >
                      <option value="Pantallas">📱 Pantallas</option>
                      <option value="Baterías">🔋 Baterías</option>
                      <option value="Herramientas">🛠️ Herramientas</option>
                      <option value="Partes Pequeñas">⚡ Partes Pequeñas</option>
                    </select>
                  </div>

                  {/* Local de Origen */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">
                      Local de Origen
                    </label>
                    <select 
                      value={newRepuesto.local}
                      onChange={(e) => setNewRepuesto({...newRepuesto, local: e.target.value})}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 cursor-pointer transition-all font-semibold text-slate-700"
                    >
                      <option value="Local Pantallas">📱 Local Pantallas</option>
                      <option value="Local Baterías">🔋 Local Baterías</option>
                      <option value="Local Herramientas">🛠️ Local Herramientas</option>
                      <option value="Partes Pequeñas">⚡ Partes Pequeñas</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Stock */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider flex items-center gap-1">
                      <Package className="w-3.5 h-3.5 text-slate-400" />
                      Cantidad (Stock)
                    </label>
                    <input 
                      type="number" 
                      required
                      min="0"
                      placeholder="Ej. 15"
                      value={newRepuesto.stock}
                      onChange={(e) => setNewRepuesto({...newRepuesto, stock: e.target.value})}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-semibold text-slate-700"
                    />
                  </div>

                  {/* Precio */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider flex items-center gap-1">
                      <span className="text-slate-400 font-bold text-xs">Bs.</span>
                      Precio de Venta (Bs.)
                    </label>
                    <input 
                      type="number" 
                      required
                      min="0"
                      step="0.01"
                      placeholder="Ej. 120.00"
                      value={newRepuesto.price}
                      onChange={(e) => setNewRepuesto({...newRepuesto, price: e.target.value})}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-semibold text-slate-700"
                    />
                  </div>
                </div>

                {/* Acciones */}
                <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 text-slate-500 hover:bg-slate-100 rounded-xl font-bold text-xs transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-md shadow-amber-500/10 border border-amber-400/20 cursor-pointer"
                  >
                    Guardar Repuesto
                  </button>
                </div>
              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
