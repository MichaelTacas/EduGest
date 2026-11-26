package com.idat.edugest.controller;

import com.idat.edugest.dto.*;
import com.idat.edugest.service.*;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;

import java.util.List;

@RestController
@RequestMapping("/api/academico")
public class AcademicoController {
    private final AcademicoService s;

    public AcademicoController(AcademicoService s) {
        this.s = s;
    }

    private Long uid(Jwt jwt) {
        return ((Number) jwt.getClaim("uid")).longValue();
    }

    @GetMapping("/profesor")
    public List<AcademicoResponse> profesor(@AuthenticationPrincipal Jwt jwt) {
        return s.listar(uid(jwt), true);
    }

    @GetMapping("/estudiante")
    public List<AcademicoResponse> estudiante(@AuthenticationPrincipal Jwt jwt) {
        return s.listar(uid(jwt), false);
    }

    @PutMapping("/profesor/{id}/notas")
    public AcademicoResponse notas(@AuthenticationPrincipal Jwt jwt, @PathVariable Long id, @Valid @RequestBody NotasRequest x) {
        return s.guardar(uid(jwt), id, x);
    }
}