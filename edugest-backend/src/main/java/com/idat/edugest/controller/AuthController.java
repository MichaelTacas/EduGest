package com.idat.edugest.controller;

import com.idat.edugest.service.AuthService;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService service;

    public AuthController(AuthService s) {
        service = s;
    }

    public record Login(@Email @NotBlank String email, @NotBlank String password) {
    }

    @PostMapping("/login")
    public Object login(@Valid @RequestBody Login x) {
        return service.login(x.email(), x.password());
    }
}
