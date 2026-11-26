package com.idat.edugest.repository;

import com.idat.edugest.model.Seccion;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SeccionRepository
        extends JpaRepository<Seccion, Long> {

    boolean existsByNombreIgnoreCase(String nombre);

    boolean existsByNombreIgnoreCaseAndIdNot(
            String nombre, Long id
    );
}