package com.idat.edugest.repository;

import com.idat.edugest.model.NotaCurso;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.*;

public interface NotaCursoRepository extends JpaRepository<NotaCurso, Long> {
    List<NotaCurso> findByMatricula_IdOrderByNumero(Long id);

    boolean existsByMatricula_Id(Long id);

    void deleteByMatricula_Id(Long id);
}