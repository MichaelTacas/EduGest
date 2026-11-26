package com.idat.edugest.model;

import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "nota_curso", uniqueConstraints = @UniqueConstraint(columnNames = {"matricula_id", "numero"}))
public class NotaCurso {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @ManyToOne(optional = false)
    @JoinColumn(name = "matricula_id", nullable = false)
    public Matricula matricula;
    @Column(nullable = false)
    public Integer numero;
    @Column(nullable = false, precision = 4, scale = 2)
    public BigDecimal valor;
}