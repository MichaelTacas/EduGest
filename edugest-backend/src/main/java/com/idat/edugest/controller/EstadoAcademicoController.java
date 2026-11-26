package com.idat.edugest.controller;

import com.idat.edugest.service.EstadoAcademicoService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class EstadoAcademicoController {
    private final EstadoAcademicoService s;

    public EstadoAcademicoController(EstadoAcademicoService s) {
        this.s = s;
    }

    @PatchMapping("/secciones/{id}/estado")
    public void seccion(@PathVariable Long id, @RequestParam boolean activo) {
        s.seccion(id, activo);
    }

    @PatchMapping("/asignaciones/{id}/estado")
    public void asignacion(@PathVariable Long id, @RequestParam boolean activo) {
        s.asignacion(id, activo);
    }

    @PatchMapping("/matriculas/{id}/estado")
    public void matricula(@PathVariable Long id, @RequestParam boolean activo) {
        s.matricula(id, activo);
    }
}