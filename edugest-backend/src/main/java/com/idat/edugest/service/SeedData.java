package com.idat.edugest.service;

import com.idat.edugest.model.*;
import com.idat.edugest.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.security.crypto.password.PasswordEncoder;

@Component
public class SeedData implements CommandLineRunner {
    private final UsuarioRepository r;
    private final PasswordEncoder p;

    public SeedData(UsuarioRepository r, PasswordEncoder p) {
        this.r = r;
        this.p = p;
    }

    public void run(String... args) {
        for (var role : Role.values()) {
            String email = role.name().toLowerCase() + "@edugest.test";
            if (r.findByEmail(email).isEmpty()) {
                var u = new Usuario();
                u.nombre = role.name();
                u.email = email;
                u.rol = role;
                u.password = p.encode("Demo1234!");
                r.save(u);
            }
        }
    }
}
