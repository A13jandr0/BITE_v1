import React from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit, Eye } from 'lucide-react';

export default function Suppliers() {
  const suppliers = [
    { id: 1, name: 'Shenzhen Tech Electronics', country: 'China', product: 'Displays y Táctiles', contact: 'Wei Chen', phone: '+86 138 0013 8000' },
    { id: 2, name: 'Guangzhou Mobile Parts', country: 'China', product: 'Baterías y Flex', contact: 'Li Wei', phone: '+86 139 1234 5678' },
    { id: 3, name: 'Miami Cellular Supply', country: 'USA', product: 'Repuestos Apple', contact: 'John Smith', phone: '+1 305 555 0199' },
    { id: 4, name: 'EuroParts GmbH', country: 'Alemania', product: 'Herramientas de Precisión', contact: 'Hans Müller', phone: '+49 151 2345 6789' },
    { id: 5, name: 'Foxconn Components', country: 'Taiwan', product: 'Circuitos Integrados', contact: 'Lin Mei', phone: '+886 912 345 678' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Buscar proveedor..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
        </div>
        <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg flex items-center font-medium transition-colors shadow-sm">
          <Plus size={18} className="mr-2" />
          Agregar Proveedor
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200">
              <th className="p-4 font-medium">Nombre del Proveedor</th>
              <th className="p-4 font-medium">País</th>
              <th className="p-4 font-medium">Producto Principal</th>
              <th className="p-4 font-medium">Contacto</th>
              <th className="p-4 font-medium">Correo/WhatsApp</th>
              <th className="p-4 font-medium text-center">Acciones</th>
            </tr>
          </thead>
          <motion.tbody 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
            className="divide-y divide-slate-100"
          >
            {suppliers.map((sup, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={sup.id} 
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="p-4 font-bold text-slate-800">{sup.name}</td>
                <td className="p-4 text-slate-600 flex items-center">
                  {sup.country === 'China' && '🇨🇳'}
                  {sup.country === 'USA' && '🇺🇸'}
                  {sup.country === 'Alemania' && '🇩🇪'}
                  {sup.country === 'Taiwan' && '🇹🇼'}
                  <span className="ml-2">{sup.country}</span>
                </td>
                <td className="p-4 text-slate-600 text-sm">{sup.product}</td>
                <td className="p-4 text-slate-600">{sup.contact}</td>
                <td className="p-4 text-slate-500 text-sm font-mono">{sup.phone}</td>
                <td className="p-4 flex justify-center space-x-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Eye size={18} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
                    <Edit size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </div>
  );
}
