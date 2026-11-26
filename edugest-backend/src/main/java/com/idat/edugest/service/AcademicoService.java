package com.idat.edugest.service;

import com.idat.edugest.dto.*;
import com.idat.edugest.model.*;
import com.idat.edugest.repository.*;
import com.idat.edugest.service.impl.MatriculaServiceImpl;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.*;
import java.math.*;

@Service
@Transactional
public class AcademicoService {
    private final MatriculaRepository matriculas;
    private final NotaCursoRepository notas;

    public AcademicoService(MatriculaRepository m, NotaCursoRepository n) {
        matriculas = m;
        notas = n;
    }

    public List<AcademicoResponse> listar(Long uid, boolean profesor) {
        return (profesor ? matriculas.findByAsignacion_Docente_Id(uid) : matriculas.findByEstudiante_Id(uid)).stream().map(this::response).toList();
    }

    public AcademicoResponse guardar(Long uid, Long id, NotasRequest x) {
        var m = matriculas.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        if (!m.activo) throw new ResponseStatusException(HttpStatus.CONFLICT, "Matricula anulada");
        if (!m.getAsignacion().getDocente().id.equals(uid)) throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        notas.deleteByMatricula_Id(id);
        notas.flush();
        int i = 1;
        for (var valor : x.notas()) {
            var n = new NotaCurso();
            n.matricula = m;
            n.numero = i++;
            n.valor = valor;
            notas.save(n);
        }
        return response(m);
    }

    private AcademicoResponse response(Matricula m) {
        var valores = notas.findByMatricula_IdOrderByNumero(m.getId()).stream().map(n -> n.valor).toList();
        var promedio = valores.isEmpty() ? null : valores.stream().reduce(BigDecimal.ZERO, BigDecimal::add).divide(BigDecimal.valueOf(valores.size()), 2, RoundingMode.HALF_UP);
        return new AcademicoResponse(MatriculaServiceImpl.response(m), valores, promedio);
    }
}