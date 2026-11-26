package com.idat.edugest.service;

import com.idat.edugest.model.Seccion;

import java.util.List;

public interface SeccionService {

    List<Seccion> listar();

    Seccion buscarPorId(Long id);

    Seccion registrar(Seccion seccion);

    Seccion actualizar(Long id, Seccion seccion);

    void eliminar(Long id);
}