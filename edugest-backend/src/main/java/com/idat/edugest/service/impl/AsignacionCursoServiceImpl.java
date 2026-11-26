package com.idat.edugest.service.impl;

import com.idat.edugest.dto.AsignacionCursoRequest;
import com.idat.edugest.dto.AsignacionCursoResponse;
import com.idat.edugest.model.*;
import com.idat.edugest.repository.*;
import com.idat.edugest.service.AsignacionCursoService;
import com.idat.edugest.validator.AsignacionCursoValidator;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.dao.DataIntegrityViolationException;

import java.util.List;

@Service
@Transactional
public class AsignacionCursoServiceImpl
        implements AsignacionCursoService {

    private final AsignacionCursoRepository repository;
    private final UsuarioRepository usuarioRepository;
    private final CursoRepository cursoRepository;
    private final SeccionRepository seccionRepository;
    private final AsignacionCursoValidator validator;

    public AsignacionCursoServiceImpl(
            AsignacionCursoRepository repository,
            UsuarioRepository usuarioRepository,
            CursoRepository cursoRepository,
            SeccionRepository seccionRepository,
            AsignacionCursoValidator validator
    ) {

        this.repository = repository;
        this.usuarioRepository = usuarioRepository;
        this.cursoRepository = cursoRepository;
        this.seccionRepository = seccionRepository;
        this.validator = validator;
    }

    @Override
    @Transactional(readOnly = true)
    public List<AsignacionCursoResponse> listar() {

        return repository.findAll()
                .stream()
                .map(this::convertirResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public AsignacionCursoResponse buscarPorId(Long id) {

        return convertirResponse(
                buscarEntidad(id)
        );
    }

    @Override
    public AsignacionCursoResponse registrar(
            AsignacionCursoRequest request
    ) {

        AsignacionCurso asignacion = new AsignacionCurso();

        cargarDatos(asignacion, request);

        validator.validarDuplicado(request, null);

        asignacion.activo = true;

        return convertirResponse(
                repository.save(asignacion)
        );
    }

    @Override
    public AsignacionCursoResponse actualizar(
            Long id,
            AsignacionCursoRequest request
    ) {

        AsignacionCurso asignacion = buscarEntidad(id);

        validator.validarDuplicado(request, id);

        cargarDatos(asignacion, request);

        return convertirResponse(
                repository.save(asignacion)
        );
    }

    @Override
    public void eliminar(Long id) {

        AsignacionCurso asignacion = buscarEntidad(id);

        validator.validarEliminacion(asignacion);

        try {

            repository.delete(asignacion);

            repository.flush();

        } catch (DataIntegrityViolationException e) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar la asignación porque tiene registros relacionados",
                    e
            );
        }
    }

    private AsignacionCurso buscarEntidad(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Asignación no encontrada"
                ));
    }

    private void cargarDatos(
            AsignacionCurso asignacion,
            AsignacionCursoRequest request
    ) {

        Usuario docente = usuarioRepository
                .findById(request.docenteId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Docente no encontrado"
                ));

        validator.validarDocente(docente);

        Curso curso = cursoRepository
                .findById(request.cursoId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Curso no encontrado"
                ));

        Seccion seccion = seccionRepository
                .findById(request.seccionId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Sección no encontrada"
                ));

        if (
                !docente.activo ||
                        !curso.activo ||
                        !seccion.activo
        ) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Recurso no disponible"
            );
        }

        asignacion.setDocente(docente);
        asignacion.setCurso(curso);
        asignacion.setSeccion(seccion);
    }

    private AsignacionCursoResponse convertirResponse(
            AsignacionCurso asignacion
    ) {

        return new AsignacionCursoResponse(

                asignacion.getId(),

                asignacion.getDocente().id,
                asignacion.getDocente().nombre,

                asignacion.getCurso().id,
                asignacion.getCurso().nombre,

                asignacion.getSeccion().getId(),
                asignacion.getSeccion().getNombre(),

                asignacion.activo,

                asignacion.activo &&
                        asignacion.getDocente().activo &&
                        asignacion.getCurso().activo &&
                        asignacion.getSeccion().activo
        );
    }
}