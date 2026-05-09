import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart2, Download, TrendingUp, TrendingDown, DollarSign, ShoppingCart, UserCheck, Calendar } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, 
  BarChart, Bar 
} from 'recharts';

// Animated Counter Helper
const AnimatedCounter = ({ value, prefix = '', duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime;
    const updateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);
      const easeOutExpo = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
      setCount(Math.floor(easeOutExpo * value));
      if (percentage < 1) requestAnimationFrame(updateCount);
    };
    requestAnimationFrame(updateCount);
  }, [value, duration]);
  return <span>{prefix}{count.toLocaleString('es-BO')}</span>;
};

export default function SalesReports() {
  const [period, setPeriod] = useState('Este Mes');
  const [showCustomRange, setShowCustomRange] = useState(false);
  const periods = ['Hoy', 'Esta Semana', 'Este Mes', 'Este Año', 'Rango Personalizado'];

  const handlePeriodChange = (p) => {
    setPeriod(p);
    setShowCustomRange(p === 'Rango Personalizado');
  };

  // Mock Data based on period (to trigger re-animation)
  const getKpis = () => {
    const factor = period === 'Hoy' ? 1 : period === 'Esta Semana' ? 7 : period === 'Este Mes' ? 30 : 365;
    return [
      { title: 'Total Vendido (Bs.)', value: 14520 * factor, prev: '+12%', isUp: true, icon: <DollarSign size={20} className="text-amber-500" />, color: 'bg-amber-100' },
      { title: 'Número de Transacciones', value: 86 * factor, prev: '+5%', isUp: true, icon: <ShoppingCart size={20} className="text-blue-500" />, color: 'bg-blue-100' },
      { title: 'Ticket Promedio (Bs.)', value: 168, prev: '-2%', isUp: false, icon: <BarChart2 size={20} className="text-purple-500" />, color: 'bg-purple-100' },
      { title: 'Vendedor del Período', value: 'Ana Valdez', isAvatar: true, prev: 'Top Performance', isUp: true, icon: <UserCheck size={20} className="text-green-500" />, color: 'bg-green-100' }
    ];
  };

  const getLineData = () => {
    return [
      { date: '01', ventas: Math.random() * 5000 + 1000 },
      { date: '05', ventas: Math.random() * 5000 + 2000 },
      { date: '10', ventas: Math.random() * 5000 + 3000 },
      { date: '15', ventas: Math.random() * 5000 + 2500 },
      { date: '20', ventas: Math.random() * 5000 + 4000 },
      { date: '25', ventas: Math.random() * 5000 + 4500 },
      { date: '30', ventas: Math.random() * 5000 + 5500 },
    ];
  };

  const pieData = [
    { name: 'Pantallas', value: 4500, color: '#F59E0B' }, // Gold
    { name: 'Baterías', value: 3200, color: '#3B82F6' }, // Blue
    { name: 'Herramientas', value: 1500, color: '#8B5CF6' }, // Purple
    { name: 'Accesorios', value: 800, color: '#10B981' }, // Green
    { name: 'Servicio Técnico', value: 2000, color: '#0F172A' }, // Slate
  ];

  const barData = [
    { name: 'Ana Valdez', ventas: 45000 },
    { name: 'Carlos T.', ventas: 38000 },
    { name: 'Admin', ventas: 25000 },
    { name: 'Miguel R.', ventas: 15000 },
  ];

  const transactions = [
    { id: 'V-10023', date: '25 Oct 2026', client: 'Juan Perez', items: 'Pantalla S21, Batería', seller: 'Ana V.', total: 450 },
    { id: 'V-10024', date: '25 Oct 2026', client: 'Maria Gomez', items: 'Cambio de Pin', seller: 'Carlos T.', total: 120 },
    { id: 'V-10025', date: '24 Oct 2026', client: 'Empresa Alpha', items: 'Microscopio, Pinzas', seller: 'Admin', total: 2890 },
    { id: 'V-10026', date: '24 Oct 2026', client: 'Luis Torres', items: 'Batería iPhone 11', seller: 'Ana V.', total: 180 },
    { id: 'V-10027', date: '23 Oct 2026', client: 'Sofia Castro', items: 'Funda S22, Mica', seller: 'Miguel R.', total: 95 },
  ];

  return (
    <div className="space-y-6 pb-10">
      {/* Top: Filter Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col xl:flex-row justify-between items-center gap-4">
        <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1 rounded-lg">
          {periods.map(p => (
            <button 
              key={p}
              onClick={() => handlePeriodChange(p)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${period === p ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 items-center w-full xl:w-auto">
          <AnimatePresence>
            {showCustomRange && (
              <motion.div 
                initial={{ opacity: 0, width: 0 }} 
                animate={{ opacity: 1, width: 'auto' }} 
                exit={{ opacity: 0, width: 0 }}
                className="flex items-center gap-2"
              >
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="date" className="pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:ring-amber-500 focus:outline-none" />
                </div>
                <span className="text-slate-400">-</span>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="date" className="pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:ring-amber-500 focus:outline-none" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button className="flex-1 xl:flex-none px-4 py-2 bg-white border border-green-500 text-green-600 hover:bg-green-50 rounded-lg flex items-center justify-center font-medium transition-colors">
            <Download size={18} className="mr-2" />
            Exportar a Excel
          </button>
          <button className="flex-1 xl:flex-none px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center justify-center font-medium transition-colors shadow-sm">
            <BarChart2 size={18} className="mr-2" />
            Generar Reporte
          </button>
        </div>
      </div>

      {/* Section 1: KPI Summary Cards */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={period} 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {getKpis().map((kpi, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${kpi.color}`}>
                  {kpi.icon}
                </div>
                <div className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${kpi.isUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {kpi.isUp ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
                  {kpi.prev}
                </div>
              </div>
              <h3 className="text-slate-500 text-sm font-medium mb-1">{kpi.title}</h3>
              <div className="text-2xl font-bold text-slate-800 flex items-center">
                {kpi.isAvatar && (
                  <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-sm mr-2 border border-amber-200">
                    A
                  </div>
                )}
                {kpi.isAvatar ? kpi.value : <AnimatedCounter value={kpi.value} />}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Section 2: Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          key={`line-${period}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl shadow-sm border border-slate-100 p-6"
        >
          <h3 className="text-lg font-bold text-slate-800 mb-6">Evolución de Ingresos</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={getLineData()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v) => `Bs. ${v}`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => [`Bs. ${Math.round(value)}`, 'Ingresos']}
                />
                <Area type="monotone" dataKey="ventas" stroke="#F59E0B" strokeWidth={3} fillOpacity={1} fill="url(#colorGold)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          key={`pie-${period}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl shadow-sm border border-slate-100 p-6"
        >
          <h3 className="text-lg font-bold text-slate-800 mb-6">Ventas por Categoría</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  animationDuration={1000}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => `Bs. ${value}`} 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Section 3: Bar Chart Full Width */}
      <motion.div 
        key={`bar-${period}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border border-slate-100 p-6"
      >
        <h3 className="text-lg font-bold text-slate-800 mb-6">Comparativo de Ventas por Vendedor</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 13, fontWeight: 500 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v) => `Bs. ${v/1000}k`} />
              <Tooltip 
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                formatter={(value) => [`Bs. ${value}`, 'Total Ventas']}
              />
              <Bar dataKey="ventas" fill="#F59E0B" radius={[6, 6, 0, 0]} barSize={50} animationDuration={1000} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Section 4: Detailed Transactions Table */}
      <motion.div 
        key={`table-${period}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden"
      >
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-800">Detalle de Transacciones del Período</h3>
          <span className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
            {transactions.length} registros
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                <th className="p-4 font-medium">Fecha</th>
                <th className="p-4 font-medium">ID Venta</th>
                <th className="p-4 font-medium">Cliente</th>
                <th className="p-4 font-medium">Productos</th>
                <th className="p-4 font-medium">Vendedor</th>
                <th className="p-4 font-medium text-right">Total (Bs.)</th>
              </tr>
            </thead>
            <motion.tbody 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.05 }}
              className="divide-y divide-slate-50"
            >
              {transactions.map((row, idx) => (
                <motion.tr 
                  key={row.id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="hover:bg-amber-50/50 transition-colors group cursor-default"
                >
                  <td className="p-4 text-slate-500 text-sm whitespace-nowrap">{row.date}</td>
                  <td className="p-4 font-bold text-slate-700">{row.id}</td>
                  <td className="p-4 font-medium text-slate-800">{row.client}</td>
                  <td className="p-4 text-slate-600 text-sm">{row.items}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                      {row.seller}
                    </span>
                  </td>
                  <td className="p-4 text-right font-bold text-amber-600 whitespace-nowrap">Bs. {row.total.toLocaleString()}</td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-white">
          <p className="text-sm text-slate-500">Mostrando 1 a 5 de {transactions.length * 3} transacciones</p>
          <div className="flex space-x-1">
            <button className="px-3 py-1 border border-slate-200 rounded text-slate-500 hover:bg-slate-50 text-sm">Anterior</button>
            <button className="px-3 py-1 border border-amber-500 bg-amber-50 text-amber-600 font-medium rounded text-sm">1</button>
            <button className="px-3 py-1 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded text-sm">2</button>
            <button className="px-3 py-1 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded text-sm">3</button>
            <button className="px-3 py-1 border border-slate-200 rounded text-slate-500 hover:bg-slate-50 text-sm">Siguiente</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
