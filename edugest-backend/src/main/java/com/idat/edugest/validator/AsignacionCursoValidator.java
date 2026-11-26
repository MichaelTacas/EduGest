package com.idat.edugest.validator;

import com.idat.edugest.dto.AsignacionCursoRequest;
import com.idat.edugest.model.AsignacionCurso;
import com.idat.edugest.model.Usuario;
import com.idat.edugest.model.Role;
import com.idat.edugest.repository.AsignacionCursoRepository;
import com.idat.edugest.repository.MatriculaRepository;

import org.springframework.stereotype.Component;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Component
public class AsignacionCursoValidator {

    private final AsignacionCursoRepository repository;
    private final MatriculaRepository matriculas;

    public AsignacionCursoValidator(
            AsignacionCursoRepository repository,
            MatriculaRepository matriculas
    ) {
        this.repository = repository;
        this.matriculas = matriculas;
    }

    public void validarDocente(Usuario docente) {

        if (docente.rol != Role.PROFESOR) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El usuario seleccionado debe ser un profesor"
            );
        }
    }

    public void validarDuplicado(
            AsignacionCursoRequest request,
            Long id
    ) {

        boolean existe;

        if (id == null) {

            existe = repository
                    .existsByDocente_IdAndCurso_IdAndSeccion_Id(
                            request.docenteId(),
                            request.cursoId(),
                            request.seccionId()
                    );

        } else {

            existe = repository
                    .existsByDocente_IdAndCurso_IdAndSeccion_IdAndIdNot(
                            request.docenteId(),
                            request.cursoId(),
                            request.seccionId(),
                            id
                    );
        }

        if (existe) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "La asignación ya existe"
            );
        }
    }

    public void validarEliminacion(
            AsignacionCurso asignacion
    ) {

        if (asignacion.activo) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Debe desactivar la asignación antes de eliminarla"
            );
        }

        if (matriculas.existsByAsignacion_Id(
                asignacion.getId()
        )) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar una asignación con matrículas relacionadas"
            );
        }
    }
}