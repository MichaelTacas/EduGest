import { Component, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { Auth } from "../core/auth";
@Component({
  imports: [FormsModule],
  template: `<div class="login">
    <form class="card p-4 shadow-sm" (ngSubmit)="submit()">
      <h1>EduGest</h1>
      <p class="text-secondary">Sistema de gestion academica</p>
      <label>Correo</label
      ><input
        class="form-control mb-3"
        name="email"
        type="email"
        required
        [(ngModel)]="email"
      /><label>Contrasena</label
      ><input
        class="form-control mb-3"
        name="password"
        type="password"
        required
        [(ngModel)]="password"
      /><button class="btn btn-primary">Ingresar</button>
      <p class="text-danger mt-2">{{ error }}</p>
    </form>
  </div>`,
})
export class Login {
  auth = inject(Auth);
  router = inject(Router);
  email = "";
  password = "";
  error = "";
  submit() {
    this.auth
      .login(this.email, this.password)
      .subscribe({
        next: () => this.router.navigateByUrl("/dashboard"),
        error: () =>
          (this.error =
            "No se pudo iniciar sesion. Verifica tus credenciales y el servidor."),
      });
  }
}
