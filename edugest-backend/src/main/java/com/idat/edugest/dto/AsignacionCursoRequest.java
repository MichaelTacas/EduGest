package com.idat.edugest.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record AsignacionCursoRequest(

        @NotNull(message = "El docente es obligatorio")
        @Positive
        Long docenteId,

        @NotNull(message = "El curso es obligatorio")
        @Positive
        Long cursoId,

        @NotNull(message = "La sección es obligatoria")
        @Positive
        Long seccionId

) {
}