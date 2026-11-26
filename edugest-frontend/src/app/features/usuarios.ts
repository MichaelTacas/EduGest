import { Component, inject, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Usuarios, Usuario } from "../core/api";
import { Auth } from "../core/auth";
import { RolNombre, RequiredDirective } from "../shared/format";

@Component({
  imports: [
    FormsModule,
    RolNombre,
    RequiredDirective,
  ],
  template: `

    <h1>Usuarios</h1>

    @if (error) {
      <div class="alert alert-danger">
        {{ error }}
      </div>
    }

    @if (mensaje) {
      <div class="alert alert-success">
        {{ mensaje }}
      </div>
    }

    @if (auth.session?.rol === "ADMIN") {

      <form
        class="card p-4 mb-4"
        #frm="ngForm"
        (ngSubmit)="save()"
      >

        <h2 class="h5 mb-3">
          {{ form.id ? "Editar usuario" : "Registrar usuario" }}
        </h2>

        <!-- Nombre -->

        <label for="nombre" class="form-label">
          Nombre
        </label>

        <input
          id="nombre"
          class="form-control mb-2"
          required
          appRequired
          maxlength="120"
          name="nombre"
          placeholder="Ingrese el nombre completo"
          [(ngModel)]="form.nombre"
          #nombreCtrl="ngModel"
          (ngModelChange)="limpiarMensajes()"
          [disabled]="guardando"
        />

        @if (nombreCtrl.touched && nombreCtrl.invalid) {

          <small class="text-danger d-block mb-2">
            El nombre es obligatorio.
          </small>

        }

        <!-- Correo electrónico -->

        <label for="email" class="form-label mt-2">
          Correo electrónico
        </label>

        <input
          id="email"
          class="form-control mb-2"
          required
          appRequired
          email
          type="email"
          name="email"
          placeholder="usuario@ejemplo.com"
          [(ngModel)]="form.email"
          #emailCtrl="ngModel"
          (ngModelChange)="limpiarMensajes()"
          [disabled]="guardando"
        />

        @if (emailCtrl.touched && emailCtrl.errors?.["required"]) {

          <small class="text-danger d-block mb-2">
            El correo electrónico es obligatorio.
          </small>

        }

        @if (emailCtrl.touched && emailCtrl.errors?.["email"]) {

          <small class="text-danger d-block mb-2">
            Ingresa un correo electrónico válido.
          </small>

        }

        <!-- Contraseña -->

        <label for="password" class="form-label mt-2">
          Contraseña
        </label>

        <input
          id="password"
          class="form-control mb-2"
          [required]="!form.id"
          [attr.aria-required]="!form.id"
          [minlength]="form.id && !form.password ? 0 : 8"
          name="password"
          [(ngModel)]="form.password"
          type="password"
          autocomplete="new-password"
          #passwordCtrl="ngModel"
          (ngModelChange)="limpiarMensajes()"
          [disabled]="guardando"
          [placeholder]="
            form.id
              ? 'Dejar vacío para conservar contraseña'
              : 'Mínimo 8 caracteres'
          "
        />

        @if (form.id) {

          <small class="text-muted d-block mb-2">
            Completa este campo solo si deseas cambiar la contraseña.
          </small>

        }

        @if (
          passwordCtrl.touched &&
          passwordCtrl.errors?.["required"]
        ) {

          <small class="text-danger d-block mb-2">
            La contraseña es obligatoria.
          </small>

        }

        @if (
          (passwordCtrl.dirty || passwordCtrl.touched) &&
          passwordCtrl.errors?.["minlength"]
        ) {

          <small class="text-danger d-block mb-2">
            La contraseña debe contener al menos 8 caracteres.
          </small>

        }

        <!-- Rol -->

        <label for="rol" class="form-label mt-2">
          Rol
        </label>

        <select
          id="rol"
          class="form-select mb-3"
          required
          appRequired
          [disabled]="!!form.id || guardando"
          name="rol"
          [(ngModel)]="form.rol"
          (ngModelChange)="limpiarMensajes()"
        >

          <option value="ADMIN">
            {{ "ADMIN" | rolNombre }}
          </option>

          <option value="PROFESOR">
            {{ "PROFESOR" | rolNombre }}
          </option>

          <option value="ESTUDIANTE">
            {{ "ESTUDIANTE" | rolNombre }}
          </option>

        </select>

        <!-- Botones del formulario -->

        <div class="d-flex gap-2 mt-2">

          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="frm.invalid || guardando || !form.nombre.trim()"
          >

            {{
              guardando
                ? "Procesando..."
                : form.id
                  ? "Actualizar"
                  : "Guardar"
            }}

          </button>

          <button
            type="button"
            class="btn btn-secondary"
            [disabled]="guardando"
            (click)="reset(); frm.resetForm(form)"
          >
            Nuevo
          </button>

        </div>

      </form>

    }

    <!-- Búsqueda y filtros -->

    <div class="list-tools">

      <input
        class="form-control"
        placeholder="Buscar por nombre o correo..."
        aria-label="Buscar usuarios"
        [(ngModel)]="busqueda"
      />

      <select
        class="form-select"
        aria-label="Filtrar usuarios por estado"
        [(ngModel)]="filtro"
      >

        <option value="todos">Todos los estados</option>
        <option value="activos">Activos</option>
        <option value="inactivos">Inactivos</option>

      </select>

    </div>

    <!-- Listado de usuarios -->

    <div class="card p-3 table-responsive">

      <table class="table table-hover align-middle">

        <thead>

          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>

        </thead>

        <tbody>

          @for (x of filtered; track x.id) {

            <tr>

              <td class="text-nowrap fw-semibold">

                {{
                  x.rol === "PROFESOR"
                    ? "DOC"
                    : x.rol === "ESTUDIANTE"
                      ? "ALU"
                      : "ADM"
                }}-{{ x.id }}

              </td>

              <td>{{ x.nombre }}</td>

              <td>{{ x.email }}</td>

              <!-- Pipe personalizado -->

              <td>{{ x.rol | rolNombre }}</td>

              <td>

                <span
                  class="status"
                  [class.inactive]="x.activo === false"
                >

                  {{ x.activo === false ? "Inactivo" : "Activo" }}

                </span>

              </td>

              <td>

                @if (auth.session?.rol === "ADMIN") {

                  <div class="table-actions">

                    <button
                      type="button"
                      class="btn btn-sm btn-outline-primary"
                      [disabled]="guardando"
                      (click)="edit(x)"
                    >
                      Editar
                    </button>

                    @if (x.rol !== "ADMIN") {

                      <button
                        type="button"
                        class="btn btn-sm"
                        [class.btn-outline-danger]="x.activo !== false"
                        [class.btn-outline-success]="x.activo === false"
                        [disabled]="guardando"
                        (click)="toggle(x)"
                      >

                        {{
                          x.activo === false
                            ? "Reactivar"
                            : "Desactivar"
                        }}

                      </button>

                      @if (x.activo === false) {

                        <button
                          type="button"
                          class="btn btn-sm btn-danger"
                          [disabled]="guardando"
                          (click)="remove(x)"
                        >
                          Eliminar
                        </button>

                      }

                    }

                  </div>

                }

              </td>

            </tr>

          } @empty {

            <tr>

              <td
                colspan="6"
                class="text-center text-muted py-4"
              >
                No se encontraron usuarios.
              </td>

            </tr>

          }

        </tbody>

      </table>

    </div>

  `,
})
export class UsuariosPage implements OnInit {

  private readonly api = inject(Usuarios);
  readonly auth = inject(Auth);

  rows: Usuario[] = [];

  form: Usuario = {
    nombre: "",
    email: "",
    password: "",
    rol: "ESTUDIANTE",
  };

  error = "";
  mensaje = "";
  busqueda = "";
  filtro = "todos";
  guardando = false;

  ngOnInit(): void {
    this.load();
  }

  get filtered(): Usuario[] {

    const texto = this.busqueda.trim().toLowerCase();

    return this.rows.filter(
      (x) =>
        (
          x.nombre.toLowerCase().includes(texto) ||
          x.email.toLowerCase().includes(texto)
        ) &&
        (
          this.filtro === "todos" ||
          (this.filtro === "activos") === (x.activo !== false)
        )
    );
  }

  limpiarMensajes(): void {

    this.error = "";
    this.mensaje = "";
  }

  load(): void {

    this.api.list().subscribe({

      next: (x) => {
        this.rows = x;
      },

      error: () => {
        this.error = "Error al consultar la API.";
      },

    });
  }

  reset(): void {

    this.limpiarMensajes();

    this.form = {
      nombre: "",
      email: "",
      password: "",
      rol: "ESTUDIANTE",
    };
  }

  edit(x: Usuario): void {

    if (this.guardando) {
      return;
    }

    this.limpiarMensajes();

    this.form = {
      ...x,
      password: "",
    };
  }

  save(): void {

    if (this.guardando) {
      return;
    }

    this.limpiarMensajes();

    const nombre = this.form.nombre.trim();
    const email = this.form.email.trim().toLowerCase();
    const password = this.form.password ?? "";
    const editando = !!this.form.id;

    if (!nombre) {

      this.error = "El nombre es obligatorio.";
      return;
    }

    if (nombre.length > 120) {

      this.error = "El nombre no debe superar los 120 caracteres.";
      return;
    }

    if (!email) {

      this.error = "El correo electrónico es obligatorio.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

      this.error = "Ingresa un correo electrónico válido.";
      return;
    }

    if (!editando && !password.trim()) {

      this.error = "La contraseña es obligatoria.";
      return;
    }

    if (
      password !== "" &&
      (password.length < 8 || !password.trim())
    ) {

      this.error =
        "La contraseña debe contener al menos 8 caracteres.";

      return;
    }

    if (new TextEncoder().encode(password).length > 72) {

      this.error = "La contraseña no debe superar los 72 bytes.";
      return;
    }

    const correoDuplicado = this.rows.some(
      (x) =>
        x.id !== this.form.id &&
        x.email.trim().toLowerCase() === email
    );

    if (correoDuplicado) {

      this.error = "El correo electrónico ya está registrado.";
      return;
    }

    const usuario: Usuario = {
      ...this.form,
      nombre,
      email,
      password,
    };

    this.guardando = true;

    this.api.save(usuario).subscribe({

      next: () => {

        this.guardando = false;

        this.reset();

        this.mensaje = editando
          ? "Usuario actualizado correctamente."
          : "Usuario registrado correctamente.";

        this.load();
      },

      error: (err) => {

        this.guardando = false;

        if (err.status === 409) {

          this.error =
            "Conflicto con los datos. Verifica que el correo no esté registrado.";

        } else if (err.status === 400) {

          this.error = "Revisa los datos ingresados.";

        } else if (err.status === 403) {

          this.error =
            "No tienes permisos para realizar esta operación.";

        } else if (err.status === 0) {

          this.error = "No se pudo conectar con el servidor.";

        } else {

          this.error = "No se pudo guardar el usuario.";
        }
      },

    });
  }

  toggle(x: Usuario): void {

    if (this.guardando || x.id == null) {
      return;
    }

    this.limpiarMensajes();

    if (x.rol === "ADMIN") {

      this.error = "No se puede desactivar un administrador.";
      return;
    }

    const reactivar = x.activo === false;

    const confirmar = confirm(
      reactivar
        ? `¿Deseas reactivar al usuario ${x.nombre}?`
        : `¿Deseas desactivar al usuario ${x.nombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.guardando = true;

    this.api.estado(x.id, reactivar).subscribe({

      next: () => {

        this.guardando = false;

        this.reset();

        this.mensaje = reactivar
          ? "Usuario reactivado correctamente."
          : "Usuario desactivado correctamente.";

        this.load();
      },

      error: (err) => {

        this.guardando = false;

        if (err.status === 409) {

          this.error =
            "No se puede cambiar el estado del usuario debido a una restricción.";

        } else if (err.status === 404) {

          this.error = "El usuario no existe.";

          this.load();

        } else {

          this.error = "No se pudo cambiar el estado del usuario.";
        }
      },

    });
  }

  remove(x: Usuario): void {

    if (this.guardando || x.id == null) {
      return;
    }

    this.limpiarMensajes();

    if (x.rol === "ADMIN") {

      this.error = "No se puede eliminar un administrador.";
      return;
    }

    if (x.activo !== false) {

      this.error =
        "Debe desactivar el usuario antes de eliminarlo.";

      return;
    }

    const confirmar = confirm(
      `¿Deseas eliminar permanentemente al usuario "${x.nombre}"? Esta acción no se puede deshacer.`
    );

    if (!confirmar) {
      return;
    }

    this.guardando = true;

    this.api.delete(x.id).subscribe({

      next: () => {

        this.guardando = false;

        this.reset();

        this.mensaje = "Usuario eliminado correctamente.";

        this.load();
      },

      error: (err) => {

        this.guardando = false;

        if (err.status === 409) {

          this.error =
            "No se puede eliminar el usuario. Verifica que esté inactivo y que no tenga asignaciones o matrículas relacionadas.";

        } else if (err.status === 404) {

          this.error = "El usuario no existe.";

          this.load();

        } else if (err.status === 403) {

          this.error =
            "No tienes permisos para eliminar este usuario.";

        } else if (err.status === 0) {

          this.error = "No se pudo conectar con el servidor.";

        } else {

          this.error = "No se pudo eliminar el usuario.";
        }
      },

    });
  }
}