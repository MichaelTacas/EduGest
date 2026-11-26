import {
  Component,
  OnInit,
  inject,
  ViewChild,
} from "@angular/core";

import { CommonModule } from "@angular/common";
import { FormsModule, NgForm } from "@angular/forms";
import { Seccion } from "./seccion";
import { SeccionService } from "./seccion.service";

@Component({
  selector: "app-secciones",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./secciones.component.html",
  styleUrls: ["./secciones.component.css"],
})
export class SeccionesComponent implements OnInit {

  @ViewChild("form") formulario?: NgForm;

  private readonly service = inject(SeccionService);

  secciones: Seccion[] = [];

  seccion: Seccion = {
    nombre: "",
    descripcion: "",
  };

  editando = false;
  guardando = false;
  mensaje = "";
  error = "";

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {

    this.service.listar().subscribe({

      next: (data) => {
        this.secciones = data;
      },

      error: () => {
        this.error = "No se pudieron cargar las secciones.";
      },

    });
  }

  limpiarMensajes(): void {
    this.error = "";
    this.mensaje = "";
  }

  private existeNombre(nombre: string): boolean {

    const nombreNormalizado = nombre.trim().toLowerCase();

    return this.secciones.some(
      (x) =>
        x.id !== this.seccion.id &&
        x.nombre.trim().toLowerCase() === nombreNormalizado
    );
  }

  guardar(): void {

    if (this.guardando) {
      return;
    }

    this.limpiarMensajes();

    const nombre = this.seccion.nombre.trim();
    const descripcion = this.seccion.descripcion?.trim() ?? "";
    const eraEdicion = this.editando;

    if (!nombre) {

      this.error = "El nombre de la sección es obligatorio.";
      return;

    }

    if (this.existeNombre(nombre)) {

      this.error =
        "Ya existe una sección registrada con este nombre.";

      return;
    }

    const datos: Seccion = {
      ...this.seccion,
      nombre,
      descripcion,
    };

    this.guardando = true;

    const peticion =
      eraEdicion && datos.id != null
        ? this.service.actualizar(datos.id, datos)
        : this.service.registrar(datos);

    peticion.subscribe({

      next: () => {

        this.guardando = false;
        this.nuevo();

        this.mensaje = eraEdicion
          ? "Sección actualizada correctamente."
          : "Sección registrada correctamente.";

        this.listar();
      },

      error: (err) => {

        this.guardando = false;

        if (err.status === 409) {

          this.error =
            "Ya existe una sección registrada con este nombre.";

        } else if (err.status === 400) {

          this.error = "Revisa los datos ingresados.";

        } else if (err.status === 403) {

          this.error =
            "No tienes permisos para realizar esta operación.";

        } else if (err.status === 404) {

          this.error = "La sección no existe.";
          this.listar();

        } else if (err.status === 0) {

          this.error = "No se pudo conectar con el servidor.";

        } else {

          this.error = "No se pudo guardar la sección.";

        }
      },

    });
  }

  editar(seccion: Seccion): void {

    if (this.guardando) {
      return;
    }

    this.limpiarMensajes();

    this.seccion = { ...seccion };
    this.editando = true;

    this.formulario?.resetForm(this.seccion);
  }

  nuevo(): void {

    this.limpiarMensajes();

    this.seccion = {
      nombre: "",
      descripcion: "",
    };

    this.editando = false;

    this.formulario?.resetForm(this.seccion);
  }

  cambiarEstado(x: Seccion): void {

    if (x.id == null || this.guardando) {
      return;
    }

    const reactivar = x.activo === false;

    const confirmar = confirm(
      reactivar
        ? `¿Deseas reactivar la sección ${x.nombre}?`
        : `¿Deseas desactivar la sección ${x.nombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.limpiarMensajes();
    this.guardando = true;

    this.service.cambiarEstado(x.id, reactivar).subscribe({

      next: () => {

        this.guardando = false;
        this.nuevo();

        this.mensaje = reactivar
          ? "Sección reactivada correctamente."
          : "Sección desactivada correctamente.";

        this.listar();
      },

      error: (err) => {

        this.guardando = false;

        if (err.status === 409) {

          this.error =
            "No se puede cambiar el estado de la sección debido a una restricción.";

        } else if (err.status === 404) {

          this.error = "La sección no existe.";
          this.listar();

        } else if (err.status === 0) {

          this.error = "No se pudo conectar con el servidor.";

        } else {

          this.error =
            "No se pudo cambiar el estado de la sección.";

        }
      },

    });
  }

  eliminar(x: Seccion): void {

    if (x.id == null || this.guardando) {
      return;
    }

    this.limpiarMensajes();

    if (x.activo !== false) {

      this.error =
        "Debe desactivar la sección antes de eliminarla.";

      return;
    }

    const confirmar = confirm(
      `¿Deseas eliminar permanentemente la sección "${x.nombre}"? Esta acción no se puede deshacer.`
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
          "Sección eliminada correctamente.";

        this.listar();
      },

      error: (err) => {

        this.guardando = false;

        if (err.status === 409) {

          this.error =
            "No se puede eliminar la sección. Verifica que esté inactiva y que no tenga asignaciones relacionadas.";

        } else if (err.status === 404) {

          this.error = "La sección no existe.";
          this.listar();

        } else if (err.status === 403) {

          this.error =
            "No tienes permisos para eliminar esta sección.";

        } else if (err.status === 0) {

          this.error =
            "No se pudo conectar con el servidor.";

        } else {

          this.error =
            "No se pudo eliminar la sección.";

        }
      },

    });
  }
}