import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedLayout from './components/layout/ProtectedLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Taller from './pages/Taller';
import Inventory from './pages/Inventory';
import Tracking from './pages/Tracking';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Ruta pública */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Rutas protegidas */}
          <Route path="/" element={<ProtectedLayout />}>
            {/* Redirección por defecto si entran a / */}
            <Route index element={<Navigate to="/dashboard" replace />} />
            
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="taller" element={<Taller />} />
            <Route path="inventario" element={<Inventory />} />
            <Route path="encomiendas" element={<Tracking />} />
            
            {/* Catch-all - Si la ruta no existe, redirigir al inicio correspondiente según el rol */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
