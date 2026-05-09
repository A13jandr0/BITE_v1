import 'package:flutter/material.dart';
import 'screens/login_screen.dart';

void main() {
  runApp(const BiteMobileApp());
}

class BiteMobileApp extends StatelessWidget {
  const BiteMobileApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'BITE srl. Mobile',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF1E293B), // Slate 800 / Dark blue
          primary: const Color(0xFFD4AF37),   // Dorado principal
          secondary: const Color(0xFF3B82F6), // Azul de acento
          background: const Color(0xFFF8FAFC), // Fondo limpio
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF0F172A), // Slate 900
          foregroundColor: Colors.white,
          centerTitle: true,
        ),
      ),
      home: const LoginScreen(),
    );
  }
}
