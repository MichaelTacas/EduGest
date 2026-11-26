package com.idat.edugest.repository;

import com.idat.edugest.model.Matricula;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MatriculaRepository
        extends JpaRepository<Matricula, Long> {

    boolean existsByEstudiante_IdAndAsignacion_Id(
            Long estudianteId,
            Long asignacionId
    );

    boolean existsByEstudiante_IdAndAsignacion_IdAndIdNot(
            Long estudianteId,
            Long asignacionId,
            Long id
    );

    boolean existsByEstudiante_Id(Long estudianteId);

    boolean existsByAsignacion_Id(Long asignacionId);

    List<Matricula> findByEstudiante_Id(
            Long estudianteId
    );

    List<Matricula> findByAsignacion_Id(
            Long asignacionId
    );

    List<Matricula> findByAsignacion_Docente_Id(
            Long docenteId
    );
}