package com.idat.edugest.controller;

import com.idat.edugest.model.*;
import com.idat.edugest.service.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {
    private final UsuarioService s;

    public UsuarioController(UsuarioService s) {
        this.s = s;
    }

    @GetMapping
    public Object list() {
        return s.list();
    }

    @GetMapping("/{id}")
    public Object get(@PathVariable Long id) {
        return s.get(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Object create(@RequestBody Usuario x) {
        return s.save(null, x);
    }

    @PutMapping("/{id}")
    public Object update(@PathVariable Long id, @RequestBody Usuario x) {
        return s.save(id, x);
    }

    @PatchMapping("/{id}/estado")
    public void estado(@PathVariable Long id, @RequestParam boolean activo){s.estado(id,activo);}

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        s.delete(id);
    }
}
