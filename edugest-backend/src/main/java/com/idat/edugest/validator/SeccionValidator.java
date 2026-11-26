package com.idat.edugest.validator;

import com.idat.edugest.model.Seccion;
import com.idat.edugest.repository.SeccionRepository;
import com.idat.edugest.repository.AsignacionCursoRepository;

import org.springframework.stereotype.Component;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Component
public class SeccionValidator {

    private final SeccionRepository repository;
    private final AsignacionCursoRepository asignaciones;

    public SeccionValidator(
            SeccionRepository repository,
            AsignacionCursoRepository asignaciones
    ) {
        this.repository = repository;
        this.asignaciones = asignaciones;
    }

    public void validarNombre(Long id, String nombre) {

        if (nombre == null || nombre.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El nombre de la sección es obligatorio"
            );
        }

        String nombreNormalizado = nombre.trim();

        boolean existe = id == null
                ? repository.existsByNombreIgnoreCase(
                nombreNormalizado
        )
                : repository.existsByNombreIgnoreCaseAndIdNot(
                nombreNormalizado, id
        );

        if (existe) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Ya existe una sección registrada con este nombre"
            );
        }
    }

    public void validarEliminacion(Seccion seccion) {

        // Solo eliminar secciones inactivas.
        if (seccion.activo) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Debe desactivar la sección antes de eliminarla"
            );
        }

        // Proteger las asignaciones académicas.
        if (asignaciones.existsBySeccion_Id(seccion.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar una sección con asignaciones relacionadas"
            );
        }
    }
}