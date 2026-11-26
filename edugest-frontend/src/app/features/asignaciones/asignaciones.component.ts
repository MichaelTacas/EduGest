import { Component, inject, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { Asignacion, AsignacionRequest } from "./asignacion";
import { AsignacionService } from "./asignacion.service";

import {
  AsignacionCatalogoService,
  OpcionCatalogo,
} from "./asignacion-catalogo.service";

@Component({
  selector: "app-asignaciones",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./asignaciones.component.html",
  styleUrls: ["./asignaciones.component.css"],
})
export class AsignacionesComponent implements OnInit {

  private readonly service = inject(AsignacionService);

  private readonly catalogo = inject(
    AsignacionCatalogoService
  );

  asignaciones: Asignacion[] = [];

  docentes: OpcionCatalogo[] = [];
  cursos: OpcionCatalogo[] = [];
  secciones: OpcionCatalogo[] = [];

  docenteId: number | null = null;
  cursoId: number | null = null;
  seccionId: number | null = null;

  idEdicion: number | null = null;

  guardando = false;
  mensaje = "";
  error = "";

  ngOnInit(): void {

    this.cargarCatalogos();
    this.listar();
  }

  cargarCatalogos(): void {

    this.catalogo.cargarCatalogos().subscribe({

      next: (data) => {

        this.docentes = data.docentes;
        this.cursos = data.cursos;
        this.secciones = data.secciones;

      },

      error: () => {

        this.error =
          "No se pudieron cargar los catálogos.";

      },

    });
  }

  listar(): void {

    this.service.listar().subscribe({

      next: (data) => {

        this.asignaciones = data;

      },

      error: () => {

        this.error =
          "No se pudieron cargar las asignaciones.";

      },

    });
  }

  limpiarMensajes(): void {

    this.error = "";
    this.mensaje = "";
  }

  private existeAsignacion(): boolean {

    return this.asignaciones.some(
      (x) =>
        x.id !== this.idEdicion &&
        x.docenteId === this.docenteId &&
        x.cursoId === this.cursoId &&
        x.seccionId === this.seccionId
    );
  }

  guardar(): void {

    if (this.guardando) {
      return;
    }

    this.limpiarMensajes();

    if (
      !this.docenteId ||
      !this.cursoId ||
      !this.seccionId
    ) {

      this.error = "Complete todos los campos.";
      return;

    }

    if (this.existeAsignacion()) {

      this.error =
        "Ya existe una asignación registrada para este docente, curso y sección.";

      return;

    }

    const request: AsignacionRequest = {

      docenteId: this.docenteId,
      cursoId: this.cursoId,
      seccionId: this.seccionId,

    };

    const eraEdicion = this.idEdicion !== null;

    this.guardando = true;

    const peticion =
      this.idEdicion !== null
        ? this.service.actualizar(
            this.idEdicion,
            request
          )
        : this.service.registrar(request);

    peticion.subscribe({

      next: () => {

        this.guardando = false;

        this.nuevo();

        this.mensaje = eraEdicion
          ? "Asignación actualizada correctamente."
          : "Asignación registrada correctamente.";

        this.listar();

      },

      error: (err) => {

        this.guardando = false;

        if (err.status === 409) {

          this.error =
            "Existe un conflicto con la asignación. Verifica que no esté duplicada y que los recursos estén activos.";

        } else if (err.status === 400) {

          this.error =
            "Revisa los datos seleccionados.";

        } else if (err.status === 404) {

          this.error =
            "No se encontró el docente, curso, sección o asignación.";

        } else if (err.status === 403) {

          this.error =
            "No tienes permisos para realizar esta operación.";

        } else if (err.status === 0) {

          this.error =
            "No se pudo conectar con el servidor.";

        } else {

          this.error =
            "No se pudo guardar la asignación.";

        }
      },

    });
  }

  editar(asignacion: Asignacion): void {

    if (this.guardando) {
      return;
    }

    this.limpiarMensajes();

    this.idEdicion = asignacion.id;

    this.docenteId = asignacion.docenteId;
    this.cursoId = asignacion.cursoId;
    this.seccionId = asignacion.seccionId;
  }

  nuevo(): void {

    this.limpiarMensajes();

    this.idEdicion = null;
    this.docenteId = null;
    this.cursoId = null;
    this.seccionId = null;
  }

  cambiarEstado(x: Asignacion): void {

    if (this.guardando || x.id == null) {
      return;
    }

    const reactivar = x.activo === false;

    const confirmar = confirm(
      reactivar
        ? "¿Deseas reactivar esta asignación?"
        : "¿Deseas desactivar esta asignación?"
    );

    if (!confirmar) {
      return;
    }

    this.limpiarMensajes();

    this.guardando = true;

    this.service
      .cambiarEstado(x.id, reactivar)
      .subscribe({

        next: () => {

          this.guardando = false;

          this.nuevo();

          this.mensaje = reactivar
            ? "Asignación reactivada correctamente."
            : "Asignación desactivada correctamente.";

          this.listar();

        },

        error: (err) => {

          this.guardando = false;

          if (err.status === 409) {

            this.error =
              "No se puede cambiar el estado de la asignación. Verifica que sus recursos estén disponibles.";

          } else if (err.status === 404) {

            this.error =
              "La asignación no existe.";

            this.listar();

          } else if (err.status === 403) {

            this.error =
              "No tienes permisos para cambiar el estado.";

          } else if (err.status === 0) {

            this.error =
              "No se pudo conectar con el servidor.";

          } else {

            this.error =
              "No se pudo cambiar el estado de la asignación.";

          }
        },

      });
  }

  eliminar(x: Asignacion): void {

    if (this.guardando || x.id == null) {
      return;
    }

    this.limpiarMensajes();

    if (x.activo !== false) {

      this.error =
        "Debe desactivar la asignación antes de eliminarla.";

      return;

    }

    const confirmar = confirm(
      `¿Deseas eliminar permanentemente la asignación de "${x.docenteNombre}" para el curso "${x.cursoNombre}" y la sección "${x.seccionNombre}"? Esta acción no se puede deshacer.`
    );

    if (!confirmar) {
      return;
    }

    this.guardando = true;

    this.service.eliminar(x.id).subscribe({

      next: () => {

        this.guardando = false;

        this.nuevo();

        this.mensaje =
          "Asignación eliminada correctamente.";

        this.listar();

      },

      error: (err) => {

        this.guardando = false;

        if (err.status === 409) {

          this.error =
            "No se puede eliminar la asignación. Verifica que esté inactiva y que no tenga matrículas relacionadas.";

        } else if (err.status === 404) {

          this.error =
            "La asignación no existe.";

          this.listar();

        } else if (err.status === 403) {

          this.error =
            "No tienes permisos para eliminar esta asignación.";

        } else if (err.status === 0) {

          this.error =
            "No se pudo conectar con el servidor.";

        } else {

          this.error =
            "No se pudo eliminar la asignación.";

        }
      },

    });
  }
}