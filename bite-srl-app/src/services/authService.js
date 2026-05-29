const API_BASE_URL = 'http://localhost:8081/api/auth';

/**
 * Servicio de autenticación para comunicarse con el backend.
 * Centraliza todas las llamadas HTTP relacionadas con auth.
 */
const authService = {

  /**
   * Inicia sesión con email y contraseña.
   * @param {string} email - Correo electrónico del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<{jwt: string, rol: string}>} Token JWT y rol del usuario
   */
  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      throw new Error('Credenciales inválidas');
    }

    return await response.json();
  },

  /**
   * Registra un nuevo usuario en el sistema.
   * @param {Object} userData - Datos del usuario a registrar
   * @param {string} userData.nombre - Nombre completo del usuario
   * @param {string} userData.email - Correo electrónico
   * @param {string} userData.password - Contraseña
   * @param {string} userData.rol - Rol del usuario (ADMINISTRADOR, VENDEDOR, TECNICO, CLIENTE)
   * @returns {Promise<{message: string}>} Mensaje de confirmación
   */
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error al registrar el usuario');
    }

    return await response.json();
  }
};

export default authService;
