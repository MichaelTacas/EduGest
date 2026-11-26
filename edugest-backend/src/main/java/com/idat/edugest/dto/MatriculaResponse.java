package com.idat.edugest.dto;

import java.time.LocalDate;

public record MatriculaResponse(

        Long id,

        Long estudianteId,
        String estudianteNombre,

        Long asignacionId,

        Long cursoId,
        String cursoNombre,

        Long docenteId,
        String docenteNombre,

        Long seccionId,
        String seccionNombre,

        LocalDate fechaMatricula, boolean activo

) {
}