package com.idat.edugest.service;

import com.idat.edugest.model.Curso;
import com.idat.edugest.repository.CursoRepository;
import com.idat.edugest.validator.CursoValidator;

import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
public class CursoService {

    private final CursoRepository repo;
    private final CursoValidator validator;

    public CursoService(
            CursoRepository repo,
            CursoValidator validator
    ) {
        this.repo = repo;
        this.validator = validator;
    }

    public List<Curso> list() {
        return repo.findAll();
    }

    public Curso get(Long id) {
        return repo.findById(id).orElseThrow(
                () -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Curso no encontrado"
                )
        );
    }

    public Curso save(Long id, Curso x) {

        Curso old = id == null ? null : get(id);

        validator.validarNombre(id, x.nombre);

        x.nombre = x.nombre.trim();
        x.activo = old == null || old.activo;
        x.id = id;

        return repo.save(x);
    }

    public void estado(Long id, boolean activo) {
        Curso x = get(id);
        x.activo = activo;
        repo.save(x);
    }

    public void delete(Long id) {
        get(id);
        repo.deleteById(id);
    }
}