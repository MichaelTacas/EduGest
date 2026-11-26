
package com.idat.edugest.service;

import com.idat.edugest.model.Role;
import com.idat.edugest.model.Usuario;
import com.idat.edugest.repository.UsuarioRepository;
import com.idat.edugest.validator.UsuarioValidator;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
public class UsuarioService {

    private final UsuarioRepository repo;
    private final PasswordEncoder passwords;
    private final UsuarioValidator validator;

    public UsuarioService(
            UsuarioRepository repo,
            PasswordEncoder passwords,
            UsuarioValidator validator
    ) {
        this.repo = repo;
        this.passwords = passwords;
        this.validator = validator;
    }

    public List<Usuario> list() {
        return repo.findAll();
    }

    public Usuario get(Long id) {
        return repo.findById(id).orElseThrow(
                () -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Usuario no encontrado"
                )
        );
    }

    @Transactional
    public Usuario save(Long id, Usuario x) {

        Usuario old = id == null ? null : get(id);

        validator.validar(id, x);

        if (old != null && old.rol != x.rol) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se permite cambiar el rol de un usuario existente"
            );
        }

        Usuario usuario = old == null
                ? new Usuario()
                : old;

        usuario.nombre = x.nombre.trim();
        usuario.email = x.email.trim().toLowerCase(Locale.ROOT);
        usuario.rol = x.rol;

        // Cambiar contraseña únicamente si se proporciona una nueva.
        if (x.password != null && !x.password.isEmpty()) {
            usuario.password = passwords.encode(x.password);
        }

        // Los usuarios nuevos se crean activos.
        if (old == null) {
            usuario.activo = true;
        }

        try {
            return repo.saveAndFlush(usuario);
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Conflicto al guardar los datos del usuario",
                    e
            );
        }
    }

    @Transactional
    public void estado(Long id, boolean activo) {

        Usuario x = get(id);

        if (x.rol == Role.ADMIN && !activo) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede desactivar un administrador"
            );
        }

        x.activo = activo;
        repo.save(x);
    }

    @Transactional
    public void delete(Long id) {

        Usuario usuario = get(id);

        validator.validarEliminacion(usuario);

        try {
            repo.delete(usuario);
            repo.flush();

        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "No se puede eliminar el usuario porque tiene registros relacionados",
                    e
            );
        }
    }
}
