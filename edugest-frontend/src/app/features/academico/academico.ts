import { Component, inject, OnInit } from "@angular/core";
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";

import { Auth } from "../../core/auth";
import { PromedioDirective } from "../../shared/promedio.directive";
import { Registro, NotasRequest } from "./academico.model";
import { AcademicoService } from "./academico.service";

@Component({
  imports: [
    ReactiveFormsModule,
    PromedioDirective,
  ],
  templateUrl: "./academico.html",
})
export class AcademicoPage implements OnInit {
  private readonly service = inject(AcademicoService);
  private readonly auth = inject(Auth);

  profesor = this.auth.session?.rol === "PROFESOR";

  filas: Registro[] = [];
  seleccionado: Registro | null = null;

  error = "";
  mensaje = "";
  ocupado = false;

  form = new FormGroup({
    notas: new FormArray<FormControl<number | null>>([]),
  });

  get notas(): FormArray<FormControl<number | null>> {
    return this.form.controls.notas;
  }

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    const peticion = this.profesor
      ? this.service.listarProfesor()
      : this.service.listarEstudiante();

    peticion.subscribe({
      next: (d) => {
        this.filas = d;
      },
      error: () => {
        this.error = "No se pudo cargar el portal.";
      },
    });
  }

  editar(r: Registro): void {
    this.error = "";
    this.mensaje = "";

    this.seleccionado = r;
    this.notas.clear();

    r.notas.forEach((n) => this.agregar(n));

    if (!r.notas.length) {
      this.agregar();
    }
  }

  agregar(n: number | null = null): void {
    if (this.notas.length >= 3) return;

    this.notas.push(
      new FormControl(n, [
        Validators.required,
        Validators.min(0),
        Validators.max(20),
      ])
    );
  }

  guardar(): void {
    if (
      !this.profesor ||
      !this.seleccionado ||
      this.form.invalid ||
      this.ocupado
    ) {
      return;
    }

    this.error = "";
    this.mensaje = "";

    const valores = this.notas.getRawValue();

    if (
      !valores.every(
        (n): n is number =>
          typeof n === "number" &&
          Number.isFinite(n) &&
          n >= 0 &&
          n <= 20
      )
    ) {
      this.error = "Las notas deben estar entre 0 y 20.";
      return;
    }

    const request: NotasRequest = {
      notas: valores,
    };

    this.ocupado = true;

    this.service
      .guardarNotas(
        this.seleccionado.matricula.id,
        request
      )
      .subscribe({
        next: () => {
          this.ocupado = false;
          this.seleccionado = null;
          this.mensaje = "Notas guardadas correctamente.";
          this.listar();
        },
        error: (e) => {
          this.ocupado = false;

          if (e.status === 400) {
            this.error = "Revise las calificaciones ingresadas.";
          } else if (e.status === 403) {
            this.error = "No tiene permiso para modificar estas notas.";
          } else if (e.status === 409) {
            this.error = "La matrícula no se encuentra disponible.";
          } else {
            this.error = "No se pudieron guardar las notas.";
          }
        },
      });
  }

  imprimir(): void {
    window.print();
  }
}