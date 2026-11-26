import { Component, inject, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { forkJoin } from "rxjs";

import { Usuarios, Usuario } from "../../core/api";
import { AsignacionService } from "../asignaciones/asignacion.service";
import { Asignacion } from "../asignaciones/asignacion";
import { Matricula, MatriculaRequest } from "./matricula";
import { MatriculaService } from "./matricula.service";

@Component({
  imports: [FormsModule],
  templateUrl: "./matriculas.html",
})
export class MatriculasPage implements OnInit {

  private readonly service = inject(MatriculaService);
  private readonly usuarios = inject(Usuarios);
  private readonly asignaciones = inject(AsignacionService);

  estudiantes: Usuario[] = [];
  opciones: Asignacion[] = [];
  filas: Matricula[] = [];

  estudianteId: number | null = null;
  asignacionId: number | null = null;
  id: number | null = null;

  mensaje = "";
  error = "";
  ocupado = false;

  ngOnInit(): void {

    this.cargarCatalogos();
    this.listar();
  }

  cargarCatalogos(): void {

    forkJoin({
      u: this.usuarios.list(),
      a: this.asignaciones.listar(),
    }).subscribe({

      next: (d) => {

        this.estudiantes = d.u.filter(
          (u) =>
            u.rol === "ESTUDIANTE" &&
            u.activo !== false
        );

        this.opciones = d.a.filter(
          (a) =>
            a.activo !== false &&
            a.disponible !== false
        );
      },

      error: () => {

        this.error =
          "No se pudieron cargar los catálogos.";
      },

    });
  }

  listar(): void {

    this.service.listar().subscribe({

      next: (d) => {

        this.filas = d;
      },

      error: () => {

        this.error =
          "No se pudieron listar las matrículas.";
      },

    });
  }

  limpiarMensajes(): void {

    this.error = "";
    this.mensaje = "";
  }

  private existeDuplicado(): boolean {

    return this.filas.some(
      (m) =>
        m.id !== this.id &&
        m.estudianteId === this.estudianteId &&
        m.asignacionId === this.asignacionId
    );
  }

  guardar(): void {

    if (this.ocupado) {
      return;
    }

    this.limpiarMensajes();

    if (!this.estudianteId || !this.asignacionId) {

      this.error = "Complete todos los campos.";
      return;
    }

    if (this.existeDuplicado()) {

      this.error =
        "El estudiante ya se encuentra matriculado en esta asignación académica.";

      return;
    }

    const editando = this.id !== null;

    const request: MatriculaRequest = {

      estudianteId: this.estudianteId,
      asignacionId: this.asignacionId,

    };

    this.ocupado = true;

    const peticion =
      this.id === null
        ? this.service.registrar(request)
        : this.service.actualizar(this.id, request);

    peticion.subscribe({

      next: () => {

        this.ocupado = false;

        this.nuevo();

        this.mensaje = editando
          ? "Matrícula actualizada correctamente."
          : "Matrícula registrada correctamente.";

        this.listar();
      },

      error: (e) => {

        this.ocupado = false;

        if (e.status === 409) {

          this.error = editando
            ? "No se pudo actualizar. Verifica que no existan duplicados, recursos inactivos o calificaciones registradas."
            : "No se pudo registrar. Verifica que la matrícula no esté duplicada y que los recursos estén disponibles.";

        } else if (e.status === 400) {

          this.error =
            "Revise los datos seleccionados.";

        } else if (e.status === 404) {

          this.error =
            "El registro seleccionado no existe.";

          this.cargarCatalogos();
          this.listar();

        } else if (e.status === 403) {

          this.error =
            "No tienes permisos para realizar esta operación.";

        } else if (e.status === 0) {

          this.error =
            "No se pudo conectar con el servidor.";

        } else {

          this.error =
            "No se pudo guardar la matrícula.";
        }
      },

    });
  }

  editar(m: Matricula): void {

    if (this.ocupado) {
      return;
    }

    this.limpiarMensajes();

    this.id = m.id;
    this.estudianteId = m.estudianteId;
    this.asignacionId = m.asignacionId;
  }

  nuevo(): void {

    this.id = null;
    this.estudianteId = null;
    this.asignacionId = null;

    this.limpiarMensajes();
  }

  eliminar(m: Matricula): void {

    if (this.ocupado || m.id == null) {
      return;
    }

    this.limpiarMensajes();

    if (m.activo !== false) {

      this.error =
        "Debe desactivar la matrícula antes de eliminarla.";

      return;
    }

    const confirmar = confirm(
      `¿Deseas eliminar permanentemente la matrícula de "${m.estudianteNombre}" en el curso "${m.cursoNombre}"? Esta acción no se puede deshacer.`
    );

    if (!confirmar) {
      return;
    }

    this.ocupado = true;

    this.service.eliminar(m.id).subscribe({

      next: () => {

        this.ocupado = false;

        this.nuevo();

        this.mensaje =
          "Matrícula eliminada correctamente.";

        this.listar();
      },

      error: (e) => {

        this.ocupado = false;

        if (e.status === 409) {

          this.error =
            "No se puede eliminar la matrícula. Verifica que esté inactiva y que no tenga calificaciones registradas.";

        } else if (e.status === 404) {

          this.error =
            "La matrícula no existe.";

          this.listar();

        } else if (e.status === 403) {

          this.error =
            "No tienes permisos para eliminar esta matrícula.";

        } else if (e.status === 0) {

          this.error =
            "No se pudo conectar con el servidor.";

        } else {

          this.error =
            "No se pudo eliminar la matrícula.";
        }
      },

    });
  }

  cambiarEstado(x: Matricula): void {

    if (this.ocupado || x.id == null) {
      return;
    }

    const activar = x.activo === false;

    const confirmar = confirm(
      activar
        ? `¿Deseas reactivar la matrícula de ${x.estudianteNombre}?`
        : `¿Deseas desactivar la matrícula de ${x.estudianteNombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.limpiarMensajes();

    this.ocupado = true;

    this.service.cambiarEstado(x.id, activar).subscribe({

      next: () => {

        this.ocupado = false;

        this.nuevo();

        this.mensaje = activar
          ? "Matrícula reactivada correctamente."
          : "Matrícula desactivada correctamente.";

        this.listar();
      },

      error: (e) => {

        this.ocupado = false;

        if (e.status === 409) {

          this.error =
            "No se puede cambiar el estado de la matrícula debido a una restricción académica.";

        } else if (e.status === 404) {

          this.error =
            "La matrícula no existe.";

          this.listar();

        } else if (e.status === 403) {

          this.error =
            "No tienes permisos para cambiar el estado.";

        } else if (e.status === 0) {

          this.error =
            "No se pudo conectar con el servidor.";

        } else {

          this.error =
            "No se pudo cambiar el estado de la matrícula.";
        }
      },

    });
  }
}