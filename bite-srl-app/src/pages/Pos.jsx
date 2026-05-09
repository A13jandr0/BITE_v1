import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Plus, Minus, X, AlertCircle } from 'lucide-react';

export default function Pos() {
  const [cart, setCart] = useState([]);
  const [shippingRequired, setShippingRequired] = useState(false);

  const products = [
    { id: 1, name: 'Pantalla Samsung A52', price: 350, stock: 5, img: 'https://images.unsplash.com/photo-1541560052-5e137f229371?w=150&q=80' },
    { id: 2, name: 'Batería iPhone 11', price: 180, stock: 12, img: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=150&q=80' },
    { id: 3, name: 'Flex Carga Moto G9', price: 45, stock: 8, img: 'https://images.unsplash.com/photo-1551283669-e0921473ae59?w=150&q=80' },
    { id: 4, name: 'Cámara Xiaomi Redmi 9', price: 120, stock: 2, img: 'https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=150&q=80' },
  ];

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const total = subtotal; // No discount implemented here

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-8rem)] gap-6">
      {/* Left Panel: Products */}
      <div className="w-full lg:w-[60%] flex flex-col bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar repuesto por nombre o código..." 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-auto p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {products.map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -4, boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                onClick={() => addToCart(product)}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="h-32 bg-slate-100 relative">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover mix-blend-multiply opacity-80" />
                  {product.stock < 10 && (
                    <span className="absolute top-2 right-2 bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded border border-red-200 shadow-sm flex items-center">
                      <AlertCircle size={12} className="mr-1" />
                      Quedan {product.stock}
                    </span>
                  )}
                </div>
                <div className="p-3 flex-1 flex flex-col justify-between">
                  <h3 className="font-medium text-slate-800 text-sm mb-2">{product.name}</h3>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-slate-500 text-xs">Stock: {product.stock}</span>
                    <span className="font-bold text-amber-600">Bs. {product.price}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel: Cart */}
      <div className="w-full lg:w-[40%] flex flex-col bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-[#0F172A] text-white flex items-center justify-between">
          <h2 className="font-semibold text-lg flex items-center">
            <ShoppingCart className="mr-2 text-amber-500" size={20} />
            Resumen de Venta
          </h2>
          <span className="bg-amber-500 text-slate-900 text-xs font-bold px-2 py-1 rounded-full">{cart.length} ítems</span>
        </div>
        
        <div className="flex-1 overflow-auto p-4">
          <AnimatePresence>
            {cart.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col items-center justify-center text-slate-400">
                <ShoppingCart size={48} className="mb-4 opacity-20" />
                <p>El carrito está vacío</p>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-800 text-sm truncate pr-2">{item.name}</h4>
                      <div className="text-amber-600 font-bold text-sm mt-1">Bs. {item.price * item.qty}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button onClick={() => updateQty(item.id, -1)} className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600">
                        {item.qty === 1 ? <X size={14} className="text-red-500" /> : <Minus size={14} />}
                      </button>
                      <span className="w-6 text-center font-medium text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600">
                        <Plus size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-lg border border-slate-200">
            <span className="text-sm font-medium text-slate-700">¿Requiere Envío Nacional?</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={shippingRequired} onChange={() => setShippingRequired(!shippingRequired)} />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
            </label>
          </div>

          <AnimatePresence>
            {shippingRequired && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mb-4 overflow-hidden"
              >
                <input type="text" placeholder="Ciudad de Destino" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Subtotal</span>
              <span>Bs. {subtotal}</span>
            </div>
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Descuento (0%)</span>
              <span>Bs. 0</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-slate-800 pt-2 border-t border-slate-200">
              <span>Total</span>
              <span className="text-amber-600">Bs. {total}</span>
            </div>
          </div>

          <button className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg shadow-sm transition-colors flex items-center justify-center">
            <ShoppingCart className="mr-2" size={20} />
            Procesar Venta y Cobrar
          </button>
        </div>
      </div>
    </div>
  );
}
