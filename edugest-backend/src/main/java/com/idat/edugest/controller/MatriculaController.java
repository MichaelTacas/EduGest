package com.idat.edugest.controller;

import com.idat.edugest.dto.*;
import com.idat.edugest.service.*;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

import java.util.List;

@RestController
@RequestMapping("/api/matriculas")
public class MatriculaController {
    private final MatriculaService s;

    public MatriculaController(MatriculaService s) {
        this.s = s;
    }

    @GetMapping
    public List<MatriculaResponse> listar() {
        return s.listar();
    }

    @GetMapping("/{id}")
    public MatriculaResponse buscar(@PathVariable Long id) {
        return s.buscar(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MatriculaResponse registrar(@Valid @RequestBody MatriculaRequest x) {
        return s.guardar(null, x);
    }

    @PutMapping("/{id}")
    public MatriculaResponse actualizar(@PathVariable Long id, @Valid @RequestBody MatriculaRequest x) {
        return s.guardar(id, x);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        s.eliminar(id);
    }
}