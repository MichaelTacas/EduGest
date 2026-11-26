package com.idat.edugest.service;

import com.idat.edugest.dto.AsignacionCursoRequest;
import com.idat.edugest.dto.AsignacionCursoResponse;

import java.util.List;

public interface AsignacionCursoService {

    List<AsignacionCursoResponse> listar();

    AsignacionCursoResponse buscarPorId(Long id);

    AsignacionCursoResponse registrar(
            AsignacionCursoRequest request
    );

    AsignacionCursoResponse actualizar(
            Long id,
            AsignacionCursoRequest request
    );

    void eliminar(Long id);
}