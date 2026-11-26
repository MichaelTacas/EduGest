package com.idat.edugest.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record MatriculaRequest(

        @NotNull(message = "El estudiante es obligatorio")
        @Positive
        Long estudianteId,

        @NotNull(message = "La asignación es obligatoria")
        @Positive
        Long asignacionId

) {
}