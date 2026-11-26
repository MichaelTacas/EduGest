package com.idat.edugest.service;

import com.idat.edugest.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.time.Instant;
import java.util.Map;

@Service
public class AuthService {
    private final UsuarioRepository repo;
    private final PasswordEncoder passwords;
    private final JwtEncoder encoder;

    public AuthService(UsuarioRepository r, PasswordEncoder p, JwtEncoder e) {
        repo = r;
        passwords = p;
        encoder = e;
    }

    public Map<String, Object> login(String email, String password) {
        var u = repo.findByEmail(email).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciales invalidas"));
        if (!u.activo || !passwords.matches(password, u.password))
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciales invalidas");
        var now = Instant.now();
        var claims = JwtClaimsSet.builder().subject(u.email).issuedAt(now).expiresAt(now.plusSeconds(3600)).claim("rol", u.rol.name()).claim("uid", u.id).build();
        var token = encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue();
        return Map.of("token", token, "rol", u.rol, "nombre", u.nombre);
    }
}
