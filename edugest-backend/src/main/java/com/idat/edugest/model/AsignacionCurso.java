package com.idat.edugest.model;

import jakarta.persistence.*;

@Entity
@Table(
        name = "asignacion_curso",
        uniqueConstraints = @UniqueConstraint(
                columnNames = {
                        "docente_id",
                        "curso_id",
                        "seccion_id"
                }
        )
)
public class AsignacionCurso {
    @Column(nullable = false, columnDefinition = "boolean default true")
    public boolean activo = true;


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "docente_id", nullable = false)
    private Usuario docente;

    @ManyToOne(optional = false)
    @JoinColumn(name = "curso_id", nullable = false)
    private Curso curso;

    @ManyToOne(optional = false)
    @JoinColumn(name = "seccion_id", nullable = false)
    private Seccion seccion;

    public AsignacionCurso() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Usuario getDocente() {
        return docente;
    }

    public void setDocente(Usuario docente) {
        this.docente = docente;
    }

    public Curso getCurso() {
        return curso;
    }

    public void setCurso(Curso curso) {
        this.curso = curso;
    }

    public Seccion getSeccion() {
        return seccion;
    }

    public void setSeccion(Seccion seccion) {
        this.seccion = seccion;
    }
}