package com.idat.edugest.dto;

import java.math.BigDecimal;
import java.util.List;

public record AcademicoResponse(MatriculaResponse matricula, List<BigDecimal> notas, BigDecimal promedio) {
}