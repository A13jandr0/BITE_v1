import 'dart:convert';
import 'package:http/http.dart' as http;

/// Servicio de autenticación para comunicarse con el backend BITE srl.
/// Centraliza las llamadas HTTP de login y register.
class AuthService {
  static const String _baseUrl = 'http://10.0.2.2:8081/api/auth';

  /// Inicia sesión con email y contraseña.
  /// Retorna un mapa con 'jwt' y 'rol' si la autenticación es exitosa.
  static Future<Map<String, dynamic>> login(String email, String password) async {
    final response = await http.post(
      Uri.parse('$_baseUrl/login'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'email': email, 'password': password}),
    );

    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      throw Exception('Credenciales inválidas');
    }
  }

  /// Registra un nuevo usuario en el sistema.
  /// Retorna un mapa con 'message' si el registro es exitoso.
  static Future<Map<String, dynamic>> register({
    required String nombre,
    required String email,
    required String password,
    required String rol,
  }) async {
    final response = await http.post(
      Uri.parse('$_baseUrl/register'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({
        'nombre': nombre,
        'email': email,
        'password': password,
        'rol': rol,
      }),
    );

    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      final errorData = jsonDecode(response.body);
      throw Exception(errorData['message'] ?? 'Error al registrar');
    }
  }
}
