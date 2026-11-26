package com.idat.edugest.controller;

import com.idat.edugest.dto.AsignacionCursoRequest;
import com.idat.edugest.dto.AsignacionCursoResponse;
import com.idat.edugest.service.AsignacionCursoService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/asignaciones")
public class AsignacionCursoController {

    private final AsignacionCursoService service;

    public AsignacionCursoController(
            AsignacionCursoService service
    ) {
        this.service = service;
    }

    @GetMapping
    public List<AsignacionCursoResponse> listar() {

        return service.listar();
    }

    @GetMapping("/{id}")
    public AsignacionCursoResponse buscarPorId(
            @PathVariable Long id
    ) {

        return service.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AsignacionCursoResponse registrar(
            @Valid @RequestBody AsignacionCursoRequest request
    ) {

        return service.registrar(request);
    }

    @PutMapping("/{id}")
    public AsignacionCursoResponse actualizar(
            @PathVariable Long id,
            @Valid @RequestBody AsignacionCursoRequest request
    ) {

        return service.actualizar(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {

        service.eliminar(id);
    }
}