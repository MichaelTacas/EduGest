package com.idat.edugest.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
public class Usuario {
    @Column(nullable = false, columnDefinition = "boolean default true")
    public boolean activo = true;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(nullable = false)
    public String nombre;
    @Column(nullable = false, unique = true)
    public String email;
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @Column(nullable = false)
    public String password;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    public Role rol;
}
