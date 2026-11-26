package com.idat.edugest.validator;

import com.idat.edugest.model.Role;
import com.idat.edugest.model.Usuario;
import com.idat.edugest.repository.UsuarioRepository;
import com.idat.edugest.repository.AsignacionCursoRepository;
import com.idat.edugest.repository.MatriculaRepository;

import org.springframework.stereotype.Component;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;

@Component
public class UsuarioValidator {

    private final UsuarioRepository repo;
    private final AsignacionCursoRepository asignaciones;
    private final MatriculaRepository matriculas;

    public UsuarioValidator(
            UsuarioRepository repo,
            AsignacionCursoRepository asignaciones,
            MatriculaRepository matriculas
    ) {
        this.repo = repo;
        this.asignaciones = asignaciones;
        this.matriculas = matriculas;
    }

    public void validar(Long id, Usuario usuario) {

        validarNombre(usuario.nombre);
        validarCorreo(id, usuario.email);
        validarPassword(id, usuario.password);

        if (usuario.rol == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El rol es obligatorio"
            );
        }
    }

    private void validarNombre(String nombre) {

        if (nombre == null || nombre.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El nombre es obligatorio"
            );
        }

        if (nombre.trim().length() > 120) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El nombre no debe superar los 120 caracteres"
            );
        }
    }

    private void validarCorreo(Long id, String email) {

        if (email == null || email.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El correo es obligatorio"
            );
        }

        email = email.trim();

        if (!email.matches("[^\\s@]+@[^\\s@]+\\.[^\\s@]+")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El correo electrónico no es válido"
            );
        }

        boolean duplicado = id == null
                ? repo.existsByEmailIgnoreCase(email)
                : repo.existsByEmailIgnoreCaseAndIdNot(email, id);

        if (duplicado) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "El correo electrónico ya está registrado"
            );
        }
    }

    private void validarPassword(Long id, String password) {

        boolean vacia = password == null || password.isEmpty();

        if (vacia) {

            if (id == null) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "La contraseña es obligatoria"
                );
            }

            return;
        }

        if (password.isBlank() || password.length() < 8) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "La contraseña debe contener al menos 8 caracteres"
            );
        }

        if (password.getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "La contraseña no debe superar los 72 bytes"
            );
        }
    }

    public void validarEliminacion(Usuario usuario) {

        // Proteger las cuentas de administrador.
        if (usuario.rol == Role.ADMIN) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar un administrador"
            );
        }

        // Solo permitir la eliminación de usuarios inactivos.
        if (usuario.activo) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Debe desactivar el usuario antes de eliminarlo"
            );
        }

        // Proteger las asignaciones académicas.
        if (asignaciones.existsByDocente_Id(usuario.id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar un usuario con asignaciones académicas"
            );
        }

        // Proteger las matrículas registradas.
        if (matriculas.existsByEstudiante_Id(usuario.id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar un usuario con matrículas registradas"
            );
        }
    }
}