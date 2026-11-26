package com.idat.edugest.service.impl;

import com.idat.edugest.dto.*;
import com.idat.edugest.model.*;
import com.idat.edugest.repository.*;
import com.idat.edugest.service.*;
import com.idat.edugest.validator.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import org.springframework.dao.DataIntegrityViolationException;

import java.util.List;

@Service
@Transactional
public class MatriculaServiceImpl implements MatriculaService {

    private final MatriculaRepository repo;
    private final UsuarioRepository usuarios;
    private final AsignacionCursoRepository asignaciones;
    private final MatriculaValidator validator;

    public MatriculaServiceImpl(
            MatriculaRepository repo,
            UsuarioRepository usuarios,
            AsignacionCursoRepository asignaciones,
            MatriculaValidator validator
    ) {

        this.repo = repo;
        this.usuarios = usuarios;
        this.asignaciones = asignaciones;
        this.validator = validator;
    }

    private Matricula entidad(Long id) {

        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Matrícula no encontrada"
                ));
    }

    public static MatriculaResponse response(Matricula m) {

        var a = m.getAsignacion();

        return new MatriculaResponse(

                m.getId(),

                m.getEstudiante().id,
                m.getEstudiante().nombre,

                a.getId(),

                a.getCurso().id,
                a.getCurso().nombre,

                a.getDocente().id,
                a.getDocente().nombre,

                a.getSeccion().getId(),
                a.getSeccion().getNombre(),

                m.getFechaMatricula(),

                m.activo
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<MatriculaResponse> listar() {

        return repo.findAll()
                .stream()
                .map(MatriculaServiceImpl::response)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public MatriculaResponse buscar(Long id) {

        return response(entidad(id));
    }

    @Override
    public MatriculaResponse guardar(
            Long id,
            MatriculaRequest x
    ) {

        Matricula matricula =
                id == null
                        ? new Matricula()
                        : entidad(id);

        Usuario estudiante = usuarios
                .findById(x.estudianteId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Estudiante no encontrado"
                ));

        AsignacionCurso asignacion = asignaciones
                .findById(x.asignacionId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Asignación no encontrada"
                ));

        validator.validar(
                estudiante,
                x,
                id
        );

        validator.validarDisponibilidad(
                estudiante,
                asignacion
        );

        validator.validarActualizacion(id);

        matricula.setEstudiante(estudiante);
        matricula.setAsignacion(asignacion);

        if (id == null) {

            matricula.activo = true;
        }

        return response(
                repo.save(matricula)
        );
    }

    @Override
    public void eliminar(Long id) {

        Matricula matricula = entidad(id);

        validator.validarEliminacion(matricula);

        try {

            repo.delete(matricula);
            repo.flush();

        } catch (DataIntegrityViolationException e) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar la matrícula porque tiene registros relacionados",
                    e
            );
        }
    }
}