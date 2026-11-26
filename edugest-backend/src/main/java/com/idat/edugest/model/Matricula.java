package com.idat.edugest.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(
        name = "matricula",
        uniqueConstraints = @UniqueConstraint(
                columnNames = {
                        "estudiante_id",
                        "asignacion_id"
                }
        )
)
public class Matricula {
    @Column(nullable = false, columnDefinition = "boolean default true")
    public boolean activo = true;


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "estudiante_id", nullable = false)
    private Usuario estudiante;

    @ManyToOne(optional = false)
    @JoinColumn(name = "asignacion_id", nullable = false)
    private AsignacionCurso asignacion;

    @Column(name = "fecha_matricula", nullable = false)
    private LocalDate fechaMatricula;

    public Matricula() {
    }

    @PrePersist
    public void establecerFecha() {
        if (fechaMatricula == null) {
            fechaMatricula = LocalDate.now();
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Usuario getEstudiante() {
        return estudiante;
    }

    public void setEstudiante(Usuario estudiante) {
        this.estudiante = estudiante;
    }

    public AsignacionCurso getAsignacion() {
        return asignacion;
    }

    public void setAsignacion(AsignacionCurso asignacion) {
        this.asignacion = asignacion;
    }

    public LocalDate getFechaMatricula() {
        return fechaMatricula;
    }

    public void setFechaMatricula(LocalDate fechaMatricula) {
        this.fechaMatricula = fechaMatricula;
    }
}