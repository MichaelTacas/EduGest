package com.idat.edugest.model;

import jakarta.persistence.*;

@Entity
public class Curso {
    @Column(nullable = false, columnDefinition = "boolean default true")
    public boolean activo = true;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(nullable = false)
    public String nombre;
    public String descripcion;
    public Long profesorId;
}
