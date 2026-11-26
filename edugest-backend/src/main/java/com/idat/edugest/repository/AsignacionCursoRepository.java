package com.idat.edugest.repository;

import com.idat.edugest.model.AsignacionCurso;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AsignacionCursoRepository
        extends JpaRepository<AsignacionCurso, Long> {

    boolean existsByDocente_IdAndCurso_IdAndSeccion_Id(
            Long docenteId,
            Long cursoId,
            Long seccionId
    );

    boolean existsByDocente_IdAndCurso_IdAndSeccion_IdAndIdNot(
            Long docenteId,
            Long cursoId,
            Long seccionId,
            Long id
    );

    List<AsignacionCurso> findByDocente_Id(Long docenteId);

    boolean existsByCurso_Id(Long cursoId);

    boolean existsByDocente_Id(Long docenteId);

    boolean existsBySeccion_Id(Long seccionId);
}