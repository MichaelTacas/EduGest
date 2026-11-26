package com.idat.edugest.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.util.List;

public record NotasRequest(
        @NotNull @Size(max = 3) List<@NotNull @DecimalMin("0") @DecimalMax("20") @Digits(integer = 2, fraction = 2) BigDecimal> notas) {
}