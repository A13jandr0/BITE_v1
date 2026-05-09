import React, { useState } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Truck, 
  Wrench, 
  Globe, 
  Settings, 
  Search, 
  Bell, 
  User,
  ChevronDown,
  Menu,
  X,
  LogOut,
  BarChart2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const getPageTitle = () => {
    const path = location.pathname.split('/')[1];
    const titles = {
      dashboard: 'Resumen Gerencial',
      pos: 'Nueva Venta',
      'sales-history': 'Historial de Ventas',
      'sales-reports': 'Reportes de Ventas',
      'cash-register': 'Caja y Cierre del Día',
      returns: 'Devoluciones y Garantías',
      quotes: 'Presupuestos y Cotizaciones',
      customers: 'Directorio de Clientes',
      'client-profile': 'Perfil del Cliente',
      inventory: 'Catálogo de Repuestos',
      locations: 'Gestión de Locales',
      dispatch: 'Nuevo Despacho',
      tracking: 'Control de Encomiendas',
      'delivery-map': 'Mapa de Entregas',
      reception: 'Recepción de Equipos',
      kanban: 'Tablero de Reparaciones',
      services: 'Servicios y Precios',
      imports: 'Registro de Importaciones',
      suppliers: 'Directorio de Proveedores',
      expenses: 'Gastos Operativos',
      kardex: 'Kardex de Inventario',
      staff: 'Gestión de Personal',
      security: 'Historial de Accesos',
      notifications: 'Centro de Notificaciones',
      'local-profitability': 'Rentabilidad por Local'
    };
    return titles[path] || 'BITE srl.';
  };

  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
    { name: 'Ventas', icon: <ShoppingCart size={20} />, 
      subItems: [
        { name: 'Punto de Venta', path: '/pos' },
        { name: 'Historial', path: '/sales-history' },
        { name: 'Reportes', path: '/sales-reports' },
        { name: 'Caja', path: '/cash-register' },
        { name: 'Devoluciones', path: '/returns' },
        { name: 'Cotizaciones', path: '/quotes' },
        { name: 'Clientes', path: '/customers' }
      ]
    },
    { name: 'Inventario', icon: <Package size={20} />,
      subItems: [
        { name: 'Catálogo', path: '/inventory' },
        { name: 'Locales', path: '/locations' },
        { name: 'Kardex', path: '/kardex' }
      ]
    },
    { name: 'Logística', icon: <Truck size={20} />,
      subItems: [
        { name: 'Despachar', path: '/dispatch' },
        { name: 'Rastreo', path: '/tracking' },
        { name: 'Mapa de Entregas', path: '/delivery-map' }
      ]
    },
    { name: 'Servicio Técnico', icon: <Wrench size={20} />,
      subItems: [
        { name: 'Recepción', path: '/reception' },
        { name: 'Tablero Kanban', path: '/kanban' },
        { name: 'Servicios', path: '/services' }
      ]
    },
    { name: 'Importaciones', icon: <Globe size={20} />,
      subItems: [
        { name: 'Registro', path: '/imports' },
        { name: 'Proveedores', path: '/suppliers' },
        { name: 'Gastos', path: '/expenses' }
      ]
    },
    { name: 'Reportes', icon: <BarChart2 size={20} />,
      subItems: [
        { name: 'Rentabilidad', path: '/local-profitability' }
      ]
    },
    { name: 'Configuración', icon: <Settings size={20} />,
      subItems: [
        { name: 'Personal y Roles', path: '/staff' },
        { name: 'Seguridad', path: '/security' }
      ]
    }
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 260, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="h-full bg-[#0F172A] text-slate-300 flex flex-col shadow-xl z-20 flex-shrink-0"
          >
            <div className="h-16 flex items-center justify-between px-6 bg-[#0F172A] border-b border-slate-800">
              <span className="text-xl font-bold text-amber-500 tracking-wider">BITE srl.</span>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto py-4 scrollbar-thin scrollbar-thumb-slate-800">
              <nav className="px-3 space-y-1">
                {navItems.map((item, idx) => (
                  <div key={idx} className="mb-2">
                    {item.subItems ? (
                      <div className="space-y-1">
                        <div className="flex items-center px-3 py-2 text-sm font-medium text-slate-400 uppercase tracking-wider mt-4 mb-2">
                          {item.icon}
                          <span className="ml-3">{item.name}</span>
                        </div>
                        {item.subItems.map((sub, sIdx) => (
                          <NavLink
                            key={sIdx}
                            to={sub.path}
                            className={({ isActive }) =>
                              `group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors pl-11 ${
                                isActive 
                                  ? 'bg-amber-500/10 text-amber-500' 
                                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                              }`
                            }
                          >
                            {sub.name}
                          </NavLink>
                        ))}
                      </div>
                    ) : (
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                            isActive 
                              ? 'bg-amber-500/10 text-amber-500' 
                              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                          }`
                        }
                      >
                        {item.icon}
                        <span className="ml-3">{item.name}</span>
                      </NavLink>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white shadow-sm z-10 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center">
            {!sidebarOpen && (
              <button 
                onClick={() => setSidebarOpen(true)}
                className="mr-4 text-slate-500 hover:text-slate-700 focus:outline-none"
              >
                <Menu size={24} />
              </button>
            )}
            <h1 className="text-xl font-semibold text-slate-800">{getPageTitle()}</h1>
          </div>

          <div className="flex items-center space-x-6">
            <div className="relative hidden md:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-64 pl-10 pr-3 py-2 border border-slate-200 rounded-full text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50"
                placeholder="Buscar..."
              />
            </div>

            <NavLink to="/notifications" className="relative text-slate-400 hover:text-slate-600 transition-colors block">
              <Bell size={20} />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </NavLink>

            <div className="relative">
              <div 
                className="flex items-center space-x-3 cursor-pointer group"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold border border-amber-200">
                  A
                </div>
                <div className="hidden md:block text-sm">
                  <p className="font-medium text-slate-700 group-hover:text-amber-600 transition-colors">Admin</p>
                  <p className="text-xs text-slate-500">Central</p>
                </div>
                <ChevronDown size={16} className={`text-slate-400 hidden md:block transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
              </div>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden z-50"
                  >
                    <div className="p-3 border-b border-slate-50">
                      <p className="text-sm font-bold text-slate-800">Administrador</p>
                      <p className="text-xs text-slate-500">admin@bitesrl.com</p>
                    </div>
                    <div className="p-1">
                      <button 
                        onClick={() => navigate('/login')}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg flex items-center transition-colors"
                      >
                        <LogOut size={16} className="mr-2" />
                        Cerrar Sesión
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-slate-50 p-4 lg:p-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
