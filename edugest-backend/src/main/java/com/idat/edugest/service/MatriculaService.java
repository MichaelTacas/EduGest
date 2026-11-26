package com.idat.edugest.service;

import com.idat.edugest.dto.*;

import java.util.List;

public interface MatriculaService {
    List<MatriculaResponse> listar();

    MatriculaResponse buscar(Long id);

    MatriculaResponse guardar(Long id, MatriculaRequest x);

    void eliminar(Long id);
}