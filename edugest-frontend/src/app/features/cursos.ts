import { Component, inject, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Cursos, Curso } from "../core/api";
import { Auth } from "../core/auth";
import { RequiredDirective } from "../shared/format";

@Component({
  imports: [FormsModule, RequiredDirective],
  template: `

    <h1>Cursos</h1>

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
          {{ form.id != null ? "Editar curso" : "Registrar curso" }}
        </h2>

        <!-- Nombre -->

        <label for="nombre" class="form-label">
          Nombre
        </label>

        <input
          id="nombre"
          class="form-control mb-3"
          required
          appRequired
          maxlength="120"
          name="nombre"
          placeholder="Ingrese el nombre del curso"
          [(ngModel)]="form.nombre"
          (ngModelChange)="limpiarMensajes()"
          [disabled]="ocupado"
        />

        <!-- Descripción -->

        <label for="descripcion" class="form-label">
          Descripción
        </label>

        <textarea
          id="descripcion"
          class="form-control mb-3"
          name="descripcion"
          rows="3"
          placeholder="Ingrese la descripción del curso"
          [(ngModel)]="form.descripcion"
          (ngModelChange)="limpiarMensajes()"
          [disabled]="ocupado"
        ></textarea>

        <!-- Botones del formulario -->

        <div class="d-flex gap-2 mt-2">

          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="
              frm.invalid ||
              ocupado ||
              !(form.nombre ?? '').trim()
            "
          >
            {{
              ocupado
                ? "Procesando..."
                : form.id != null
                  ? "Actualizar"
                  : "Guardar"
            }}
          </button>

          <button
            type="button"
            class="btn btn-secondary"
            (click)="reset(); frm.resetForm(form)"
            [disabled]="ocupado"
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
        placeholder="Buscar por nombre..."
        aria-label="Buscar cursos por nombre"
        [(ngModel)]="busqueda"
      />

      <select
        class="form-select"
        aria-label="Filtrar cursos por estado"
        [(ngModel)]="filtro"
      >

        <option value="todos">Todos los estados</option>
        <option value="activos">Activos</option>
        <option value="inactivos">Inactivos</option>

      </select>

    </div>

    <!-- Listado de cursos -->

    <div class="card p-3 table-responsive">

      <table class="table table-hover align-middle">

        <thead>

          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>

        </thead>

        <tbody>

          @for (x of filtered; track x.id) {

            <tr>

              <td class="text-nowrap fw-semibold">
                CUR-{{ x.id }}
              </td>

              <td>
                {{ x.nombre }}
              </td>

              <td>
                {{ x.descripcion || "Sin descripción" }}
              </td>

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
                      [disabled]="ocupado"
                      (click)="edit(x)"
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      class="btn btn-sm"
                      [class.btn-outline-danger]="x.activo !== false"
                      [class.btn-outline-success]="x.activo === false"
                      [disabled]="ocupado"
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
                        [disabled]="ocupado"
                        (click)="remove(x)"
                      >
                        Eliminar
                      </button>

                    }

                  </div>

                }

              </td>

            </tr>

          } @empty {

            <tr>

              <td
                colspan="5"
                class="text-center text-muted py-4"
              >
                No se encontraron cursos.
              </td>

            </tr>

          }

        </tbody>

      </table>

    </div>

  `,
})
export class CursosPage implements OnInit {

  private readonly api = inject(Cursos);
  readonly auth = inject(Auth);

  rows: Curso[] = [];

  form: Curso = {
    nombre: "",
    descripcion: "",
  };

  error = "";
  mensaje = "";
  busqueda = "";
  filtro = "todos";
  ocupado = false;

  get filtered(): Curso[] {

    const texto = this.busqueda.trim().toLowerCase();

    return this.rows.filter(
      (x) =>
        x.nombre.toLowerCase().includes(texto) &&
        (
          this.filtro === "todos" ||
          (this.filtro === "activos") ===
            (x.activo !== false)
        )
    );
  }

  ngOnInit(): void {
    this.load();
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

  limpiarMensajes(): void {

    this.error = "";
    this.mensaje = "";
  }

  reset(): void {

    this.form = {
      nombre: "",
      descripcion: "",
    };

    this.limpiarMensajes();
  }

  edit(x: Curso): void {

    if (this.ocupado) {
      return;
    }

    this.limpiarMensajes();

    this.form = {
      ...x,
      nombre: x.nombre ?? "",
      descripcion: x.descripcion ?? "",
    };
  }

  save(): void {

    if (this.ocupado) {
      return;
    }

    this.limpiarMensajes();

    this.form.nombre = (this.form.nombre ?? "").trim();

    this.form.descripcion =
      (this.form.descripcion ?? "").trim();

    if (!this.form.nombre) {

      this.error = "El nombre del curso es obligatorio.";

      return;
    }

    if (this.form.nombre.length > 120) {

      this.error =
        "El nombre no debe superar los 120 caracteres.";

      return;
    }

    const existe = this.rows.some(
      (x) =>
        x.id !== this.form.id &&
        x.nombre.trim().toLowerCase() ===
          this.form.nombre.toLowerCase()
    );

    if (existe) {

      this.error =
        "Ya existe un curso registrado con este nombre.";

      return;
    }

    const editando = this.form.id != null;

    this.ocupado = true;

    this.api.save(this.form).subscribe({

      next: () => {

        this.ocupado = false;

        this.reset();

        this.mensaje = editando
          ? "Curso actualizado correctamente."
          : "Curso registrado correctamente.";

        this.load();
      },

      error: (err) => {

        this.ocupado = false;

        this.error =
          err.status === 409
            ? "Ya existe un curso registrado con este nombre."
            : "No se pudo guardar el curso.";
      },

    });
  }

  toggle(x: Curso): void {

    if (this.ocupado || x.id == null) {
      return;
    }

    const activar = x.activo === false;

    if (
      !confirm(
        activar
          ? "¿Deseas reactivar este curso?"
          : "¿Deseas desactivar este curso?"
      )
    ) {
      return;
    }

    this.limpiarMensajes();

    this.ocupado = true;

    this.api.estado(x.id, activar).subscribe({

      next: () => {

        this.ocupado = false;

        this.reset();

        this.mensaje = activar
          ? "Curso reactivado correctamente."
          : "Curso desactivado correctamente.";

        this.load();
      },

      error: () => {

        this.ocupado = false;

        this.error = "No se pudo cambiar el estado.";
      },

    });
  }

  remove(x: Curso): void {

    if (this.ocupado || x.id == null) {
      return;
    }

    this.limpiarMensajes();

    if (x.activo !== false) {

      this.error =
        "Debe desactivar el curso antes de eliminarlo.";

      return;
    }

    if (
      !confirm(
        `¿Deseas eliminar permanentemente el curso "${x.nombre}"? Esta acción no se puede deshacer.`
      )
    ) {
      return;
    }

    this.ocupado = true;

    this.api.delete(x.id).subscribe({

      next: () => {

        this.ocupado = false;

        this.reset();

        this.mensaje =
          "Curso eliminado correctamente.";

        this.load();
      },

      error: (err) => {

        this.ocupado = false;

        if (err.status === 409) {

          this.error =
            "No se puede eliminar el curso. Verifique que esté inactivo y que no tenga registros relacionados.";

        } else if (err.status === 404) {

          this.error = "El curso no existe.";

          this.load();

        } else {

          this.error =
            "No se pudo eliminar el curso.";
        }
      },

    });
  }
}