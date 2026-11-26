package com.idat.edugest.validator;

import com.idat.edugest.model.*;
import com.idat.edugest.repository.*;
import com.idat.edugest.dto.*;

import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Component
public class MatriculaValidator {

    private final MatriculaRepository repo;
    private final NotaCursoRepository notas;

    public MatriculaValidator(
            MatriculaRepository repo,
            NotaCursoRepository notas
    ) {
        this.repo = repo;
        this.notas = notas;
    }

    public void validar(
            Usuario estudiante,
            MatriculaRequest request,
            Long id
    ) {

        if (estudiante.rol != Role.ESTUDIANTE) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Debe ser estudiante"
            );
        }

        boolean duplicada = id == null

                ? repo.existsByEstudiante_IdAndAsignacion_Id(
                request.estudianteId(),
                request.asignacionId()
        )

                : repo.existsByEstudiante_IdAndAsignacion_IdAndIdNot(
                request.estudianteId(),
                request.asignacionId(),
                id
        );

        if (duplicada) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Matrícula duplicada"
            );
        }
    }

    public void validarDisponibilidad(
            Usuario estudiante,
            AsignacionCurso asignacion
    ) {

        if (
                !estudiante.activo ||
                        !asignacion.activo ||
                        !asignacion.getDocente().activo ||
                        !asignacion.getCurso().activo ||
                        !asignacion.getSeccion().activo
        ) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Recurso no disponible"
            );
        }
    }

    public void validarActualizacion(Long id) {

        if (id != null && notas.existsByMatricula_Id(id)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede modificar una matrícula con calificaciones"
            );
        }
    }

    public void validarEliminacion(Matricula matricula) {

        if (matricula.activo) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Debe desactivar la matrícula antes de eliminarla"
            );
        }

        if (notas.existsByMatricula_Id(matricula.getId())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar una matrícula con calificaciones registradas"
            );
        }
    }
}