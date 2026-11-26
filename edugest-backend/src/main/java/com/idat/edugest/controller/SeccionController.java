package com.idat.edugest.controller;

import com.idat.edugest.model.Seccion;
import com.idat.edugest.service.SeccionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/secciones")
public class SeccionController {

    private final SeccionService service;

    public SeccionController(SeccionService service) {
        this.service = service;
    }

    @GetMapping
    public List<Seccion> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public Seccion buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Seccion registrar(@Valid @RequestBody Seccion seccion) {
        return service.registrar(seccion);
    }

    @PutMapping("/{id}")
    public Seccion actualizar(
            @PathVariable Long id,
            @Valid @RequestBody Seccion seccion
    ) {
        return service.actualizar(id, seccion);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }
}