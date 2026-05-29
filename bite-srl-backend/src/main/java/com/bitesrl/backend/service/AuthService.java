package com.bitesrl.backend.service;

import com.bitesrl.backend.dto.AuthRequest;
import com.bitesrl.backend.dto.AuthResponse;
import com.bitesrl.backend.dto.RegisterRequest;
import com.bitesrl.backend.model.Usuario;
import com.bitesrl.backend.repository.UsuarioRepository;
import com.bitesrl.backend.security.CustomUserDetailsService;
import com.bitesrl.backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    /**
     * Autentica al usuario y genera un token JWT.
     */
    public AuthResponse login(AuthRequest authRequest) throws Exception {
        Usuario usuario = usuarioRepository.findByEmail(authRequest.getEmail())
                .orElseThrow(() -> new Exception("Usuario no encontrado"));

        if (usuario.getBloqueadoHasta() != null && usuario.getBloqueadoHasta().isAfter(LocalDateTime.now())) {
            throw new Exception("Cuenta bloqueada por múltiples intentos fallidos. Intente más tarde.");
        }

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getEmail(), authRequest.getPassword())
            );
            
            // Si el login es exitoso, reiniciamos los contadores
            usuario.setIntentosFallidos(0);
            usuario.setBloqueadoHasta(null);
            usuarioRepository.save(usuario);
            
        } catch (Exception e) {
            // Manejo de intentos fallidos
            int intentos = (usuario.getIntentosFallidos() == null ? 0 : usuario.getIntentosFallidos()) + 1;
            usuario.setIntentosFallidos(intentos);
            
            if (intentos >= 5) {
                usuario.setBloqueadoHasta(LocalDateTime.now().plusMinutes(15)); // Bloqueo por 15 minutos
                usuarioRepository.save(usuario);
                throw new Exception("Cuenta bloqueada por múltiples intentos fallidos. Intente más tarde.");
            }
            
            usuarioRepository.save(usuario);
            throw new Exception("Credenciales incorrectas. Intento " + intentos + " de 5.", e);
        }

        final UserDetails userDetails = userDetailsService.loadUserByUsername(authRequest.getEmail());
        final String jwt = jwtUtil.generateToken(userDetails);

        return new AuthResponse(jwt, usuario.getRol().name());
    }

    /**
     * Registra un nuevo usuario en el sistema.
     */
    public Map<String, String> register(RegisterRequest registerRequest) {
        if (usuarioRepository.findByEmail(registerRequest.getEmail()).isPresent()) {
            throw new RuntimeException("El correo ya está registrado");
        }

        Usuario nuevoUsuario = new Usuario();
        nuevoUsuario.setNombre(registerRequest.getNombre());
        nuevoUsuario.setEmail(registerRequest.getEmail());
        nuevoUsuario.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        nuevoUsuario.setRol(registerRequest.getRol());

        usuarioRepository.save(nuevoUsuario);
        return Map.of("message", "Usuario registrado exitosamente");
    }
}
