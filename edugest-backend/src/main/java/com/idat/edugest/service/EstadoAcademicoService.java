package com.idat.edugest.service;

import com.idat.edugest.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
@Transactional
public class EstadoAcademicoService {
    private final SeccionRepository s;
    private final AsignacionCursoRepository a;
    private final MatriculaRepository m;

    public EstadoAcademicoService(SeccionRepository s, AsignacionCursoRepository a, MatriculaRepository m) {
        this.s = s;
        this.a = a;
        this.m = m;
    }

    private ResponseStatusException falta() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND);
    }

    public void seccion(Long id, boolean activo) {
        var x = s.findById(id).orElseThrow(this::falta);
        x.activo = activo;
    }

    public void asignacion(Long id, boolean activo) {
        var x = a.findById(id).orElseThrow(this::falta);
        if (activo && (!x.getDocente().activo || !x.getCurso().activo || !x.getSeccion().activo))
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        x.activo = activo;
    }

    public void matricula(Long id, boolean activo) {
        var x = m.findById(id).orElseThrow(this::falta);
        var y = x.getAsignacion();
        if (activo && (!x.getEstudiante().activo || !y.activo || !y.getDocente().activo || !y.getCurso().activo || !y.getSeccion().activo))
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        x.activo = activo;
    }
}