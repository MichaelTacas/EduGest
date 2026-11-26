package com.idat.edugest.dto;

public record AsignacionCursoResponse(

        Long id,

        Long docenteId,
        String docenteNombre,

        Long cursoId,
        String cursoNombre,

        Long seccionId,
        String seccionNombre, boolean activo, boolean disponible

) {
}