import 'package:flutter/material.dart';
import '../services/auth_service.dart';

/// Provider de autenticación que gestiona el estado del usuario.
/// Maneja el token JWT, rol y estado de autenticación.
class AuthProvider extends ChangeNotifier {
  String? _token;
  String? _rol;
  bool _isLoading = false;

  String? get token => _token;
  String? get rol => _rol;
  bool get isLoading => _isLoading;
  bool get isAuthenticated => _token != null;

  /// Inicia sesión y guarda el token JWT y rol.
  Future<void> login(String email, String password) async {
    _isLoading = true;
    notifyListeners();

    try {
      final data = await AuthService.login(email, password);
      _token = data['jwt'];
      _rol = data['rol'];
      notifyListeners();
    } catch (e) {
      _isLoading = false;
      notifyListeners();
      rethrow;
    }

    _isLoading = false;
    notifyListeners();
  }

  /// Registra un nuevo usuario.
  Future<String> register({
    required String nombre,
    required String email,
    required String password,
    required String rol,
  }) async {
    _isLoading = true;
    notifyListeners();

    try {
      final data = await AuthService.register(
        nombre: nombre,
        email: email,
        password: password,
        rol: rol,
      );
      _isLoading = false;
      notifyListeners();
      return data['message'] ?? 'Registro exitoso';
    } catch (e) {
      _isLoading = false;
      notifyListeners();
      rethrow;
    }
  }

  /// Cierra sesión y limpia el estado.
  void logout() {
    _token = null;
    _rol = null;
    notifyListeners();
  }
}
