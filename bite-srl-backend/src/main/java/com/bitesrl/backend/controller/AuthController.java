package com.bitesrl.backend.controller;

import com.bitesrl.backend.dto.AuthRequest;
import com.bitesrl.backend.dto.AuthResponse;
import com.bitesrl.backend.model.Usuario;
import com.bitesrl.backend.repository.UsuarioRepository;
import com.bitesrl.backend.security.CustomUserDetailsService;
import com.bitesrl.backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import com.bitesrl.backend.dto.RegisterRequest;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public ResponseEntity<?> createAuthenticationToken(@RequestBody AuthRequest authRequest) throws Exception {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getCorreo(), authRequest.getPassword())
            );
        } catch (Exception e) {
            throw new Exception("Incorrect username or password", e);
        }

        final UserDetails userDetails = userDetailsService.loadUserByUsername(authRequest.getCorreo());
        final String jwt = jwtUtil.generateToken(userDetails);
        
        Usuario usuario = usuarioRepository.findByCorreo(authRequest.getCorreo()).orElseThrow();

        return ResponseEntity.ok(new AuthResponse(jwt, usuario.getRol().name()));
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest registerRequest) {
        if (usuarioRepository.findByCorreo(registerRequest.getCorreo()).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "El correo ya está registrado"));
        }
        
        Usuario nuevoUsuario = new Usuario();
        nuevoUsuario.setNombreCompleto(registerRequest.getNombreCompleto());
        nuevoUsuario.setCorreo(registerRequest.getCorreo());
        nuevoUsuario.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        nuevoUsuario.setRol(registerRequest.getRol());
        
        usuarioRepository.save(nuevoUsuario);
        return ResponseEntity.ok(Map.of("message", "Usuario registrado exitosamente"));
    }
}
