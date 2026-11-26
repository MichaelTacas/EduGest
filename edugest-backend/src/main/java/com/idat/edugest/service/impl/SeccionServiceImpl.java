package com.idat.edugest.service.impl;

import com.idat.edugest.model.Seccion;
import com.idat.edugest.repository.SeccionRepository;
import com.idat.edugest.service.SeccionService;
import com.idat.edugest.validator.SeccionValidator;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.dao.DataIntegrityViolationException;

import java.util.List;

@Service
public class SeccionServiceImpl implements SeccionService {

    private final SeccionRepository repository;
    private final SeccionValidator validator;

    public SeccionServiceImpl(
            SeccionRepository repository,
            SeccionValidator validator
    ) {
        this.repository = repository;
        this.validator = validator;
    }

    @Override
    public List<Seccion> listar() {
        return repository.findAll();
    }

    @Override
    public Seccion buscarPorId(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Sección no encontrada"
                ));
    }

    @Override
    @Transactional
    public Seccion registrar(Seccion seccion) {

        validator.validarNombre(
                null,
                seccion.getNombre()
        );

        seccion.setId(null);
        seccion.setNombre(seccion.getNombre().trim());
        seccion.activo = true;

        return repository.save(seccion);
    }

    @Override
    @Transactional
    public Seccion actualizar(Long id, Seccion seccion) {

        Seccion existente = buscarPorId(id);

        validator.validarNombre(
                id,
                seccion.getNombre()
        );

        existente.setNombre(
                seccion.getNombre().trim()
        );

        existente.setDescripcion(
                seccion.getDescripcion()
        );

        return repository.save(existente);
    }

    @Override
    @Transactional
    public void eliminar(Long id) {

        Seccion existente = buscarPorId(id);

        validator.validarEliminacion(existente);

        try {

            repository.delete(existente);
            repository.flush();

        } catch (DataIntegrityViolationException e) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar la sección porque tiene registros relacionados",
                    e
            );
        }
    }
}