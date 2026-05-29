import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, Cpu, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

const CircuitBackground = () => (
  <svg className="absolute inset-0 w-full h-full opacity-35 pointer-events-none z-10" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="circuit-grid" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(245, 158, 11, 0.03)" strokeWidth="1" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#circuit-grid)" />
    {/* Lineas de circuito */}
    <g stroke="rgba(245, 158, 11, 0.2)" strokeWidth="1.5" fill="none" strokeLinecap="round">
      <path d="M-10 100 L120 100 L180 160 L350 160 L400 210" />
      <path d="M50 350 L160 350 L220 410 L220 520" />
      <path d="M300 80 L360 140 L360 260 L420 320" />
      <path d="M220 30 L170 80 L170 200 L110 260" />
      <path d="M350 480 L420 410 L540 410" />
    </g>
    {/* Nodos de circuito */}
    <g fill="#F59E0B">
      <circle cx="120" cy="100" r="3.5" />
      <circle cx="180" cy="160" r="3.5" />
      <circle cx="350" cy="160" r="3.5" />
      <circle cx="400" cy="210" r="4.5" className="animate-pulse" />
      
      <circle cx="160" cy="350" r="3.5" />
      <circle cx="220" cy="410" r="3.5" />
      <circle cx="220" cy="520" r="4.5" className="animate-pulse" />
      
      <circle cx="360" cy="140" r="3.5" />
      <circle cx="360" cy="260" r="3.5" />
      <circle cx="420" cy="320" r="4.5" className="animate-pulse" />
      
      <circle cx="170" cy="80" r="3.5" />
      <circle cx="170" cy="200" r="3.5" />
      <circle cx="110" cy="260" r="4.5" className="animate-pulse" />
      
      <circle cx="420" cy="410" r="3.5" />
      <circle cx="540" cy="410" r="4.5" className="animate-pulse" />
    </g>
  </svg>
);

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const circuitBoardImg = "/circuit_board.png";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await login(email, password);
      if (response.rol === 'ADMINISTRADOR' || response.rol === 'VENDEDOR') {
        navigate('/dashboard');
      } else if (response.rol === 'TECNICO') {
        navigate('/taller');
      } else {
        navigate('/dashboard'); // Fallback
      }
    } catch (err) {
      setError(err.message || 'Error de autenticación');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex w-full bg-slate-50"
    >
      {/* Lado Izquierdo - Panel Oscuro con Imagen de Circuitos */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-16 overflow-hidden bg-[#0A0F1D]">
        {/* Imagen de fondo con overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={circuitBoardImg}
            alt="Circuito electrónico"
            className="w-full h-full object-cover opacity-25 mix-blend-luminosity scale-105"
            onError={(e) => {
              // Fallback en caso de que la imagen aún no esté copiada
              e.target.style.display = 'none';
            }}
          />
          {/* Circuito Vectorial Brillante */}
          <CircuitBackground />
          {/* Degradado oscuro para asegurar legibilidad */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/95 via-[#0A0F1D]/90 to-[#020617]/95 z-20"></div>
        </div>


        {/* Marca superior / Detalles decorativos */}
        <div className="relative z-10 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <Cpu className="w-4 h-4 text-amber-500" />
          </div>
          <span className="text-xs font-semibold tracking-widest text-amber-500 uppercase">
            Importaciones Tecnológicas
          </span>
        </div>

        {/* Contenido Central */}
        <div className="relative z-10 my-auto max-w-lg">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className="text-7xl font-extrabold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-amber-300 via-amber-500 to-amber-600 bg-clip-text text-transparent drop-shadow-sm">
                BITE srl.
              </span>
            </h1>
            <div className="w-16 h-1 bg-amber-500 rounded-full mb-6"></div>
            <p className="text-xl text-slate-300 font-light leading-relaxed tracking-wide">
              Evolución Digital — 25 años de experiencia
            </p>
          </motion.div>
        </div>

        {/* Detalle Inferior / Footer izquierdo */}
        <div className="relative z-10 flex justify-between items-center text-xs text-slate-500 border-t border-slate-800/50 pt-6">
          <p>© {new Date().getFullYear()} BITE srl. Todos los derechos reservados.</p>
          <p className="font-medium text-amber-500/60">Est. 2001</p>
        </div>
      </div>

      {/* Lado Derecho - Formulario sobre fondo blanco puro */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <motion.div
          initial={{ x: 25, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Cabecera del formulario con Logo Animado */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0.8, rotate: -45, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.4 }}
              className="mx-auto w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center border border-amber-200/50 shadow-sm mb-6"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              >
                <Cpu className="w-8 h-8 text-amber-500" />
              </motion.div>
            </motion.div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Bienvenido al Portal</h2>
            <p className="mt-2 text-sm text-slate-500">Ingresa tus credenciales de acceso corporativo</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium border border-red-100 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block shrink-0"></span>
                <span>{error}</span>
              </motion.div>
            )}

            <div className="space-y-5">
              {/* Input de Correo Electrónico con Floating Label */}
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  required
                  placeholder=" "
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full px-4 py-4 pr-12 text-slate-900 bg-white border border-slate-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 peer transition-all duration-300"
                />
                <label
                  htmlFor="email"
                  className="absolute text-slate-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 peer-focus:text-amber-500 pointer-events-none"
                >
                  Correo Electrónico
                </label>
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400 peer-focus:text-amber-500 transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
              </div>

              {/* Input de Contraseña con Floating Label */}
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  required
                  placeholder=" "
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full px-4 py-4 pr-12 text-slate-900 bg-white border border-slate-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 peer transition-all duration-300"
                />
                <label
                  htmlFor="password"
                  className="absolute text-slate-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 peer-focus:text-amber-500 pointer-events-none"
                >
                  Contraseña
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-amber-500 focus:outline-none transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* ¿Olvidaste tu contraseña? */}
            <div className="flex justify-end">
              <a
                href="#forgot"
                className="text-xs font-semibold text-amber-600 hover:text-amber-500 transition-colors"
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            {/* Botón de Ingreso con Efecto Pulso y Hover */}
            <motion.button
              whileHover={{
                scale: 1.01,
                boxShadow: '0 0 20px rgba(245, 158, 11, 0.35)',
              }}
              whileTap={{ scale: 0.99 }}
              animate={{
                boxShadow: [
                  '0 0 0px rgba(245, 158, 11, 0)',
                  '0 0 8px rgba(245, 158, 11, 0.2)',
                  '0 0 0px rgba(245, 158, 11, 0)',
                ],
              }}
              transition={{
                boxShadow: {
                  repeat: Infinity,
                  duration: 2,
                  ease: 'easeInOut',
                },
              }}
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-xl text-sm font-bold text-white bg-amber-500 hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all duration-300 disabled:opacity-70 cursor-pointer shadow-md shadow-amber-500/10"
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <LogIn className="w-5 h-5 mr-2" />
                  Ingresar
                </>
              )}
            </motion.button>

            {/* Pistas y Registro */}
            <div className="text-center mt-6 space-y-3">
              <p className="text-sm text-slate-500">
                ¿No tienes cuenta?{' '}
                <Link to="/register" className="font-semibold text-amber-600 hover:text-amber-500 transition-colors">
                  Regístrate aquí
                </Link>
              </p>
              <div className="inline-block px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[11px] text-slate-400">
                  <span className="font-medium text-slate-500">Credenciales demo:</span> <code className="bg-slate-100 px-1 py-0.5 rounded text-amber-700">admin@bitesrl.com</code> / <code className="bg-slate-100 px-1 py-0.5 rounded text-amber-700">admin123</code>
                </p>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
}
