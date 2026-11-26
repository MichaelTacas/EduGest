package com.idat.edugest.validator;

import com.idat.edugest.model.Curso;
import com.idat.edugest.repository.CursoRepository;
import com.idat.edugest.repository.AsignacionCursoRepository;

import org.springframework.stereotype.Component;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Component
public class CursoValidator {

    private final CursoRepository repository;
    private final AsignacionCursoRepository asignaciones;

    public CursoValidator(
            CursoRepository repository,
            AsignacionCursoRepository asignaciones
    ) {
        this.repository = repository;
        this.asignaciones = asignaciones;
    }

    public void validarNombre(Long id, String nombre) {

        if (nombre == null || nombre.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El nombre del curso es obligatorio"
            );
        }

        boolean existe = id == null
                ? repository.existsByNombreIgnoreCase(nombre.trim())
                : repository.existsByNombreIgnoreCaseAndIdNot(
                nombre.trim(), id
        );

        if (existe) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Ya existe un curso registrado con este nombre"
            );
        }
    }

    public void validarEliminacion(Curso curso) {

        if (curso.activo) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Debe desactivar el curso antes de eliminarlo"
            );
        }

        if (asignaciones.existsByCurso_Id(curso.id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar un curso con asignaciones relacionadas"
            );
        }
    }
}