import { Component, inject } from "@angular/core";
import { Router, RouterLink, RouterOutlet } from "@angular/router";
import { Auth } from "../core/auth";
import { RolNombre } from "../shared/format";

@Component({
  imports: [RouterLink, RouterOutlet, RolNombre],
  template: `
    <div class="shell">
      <aside>
        <h3>EduGest</h3>

        <small>
          {{ auth.session?.rol || "" | rolNombre }}
        </small>

        <hr />

        <a routerLink="/dashboard">Inicio</a>

        @if (auth.session?.rol === "ADMIN") {
          <a routerLink="/usuarios">Usuarios</a>
        }

        @if (auth.session?.rol === "ADMIN") {
          <a routerLink="/cursos">Cursos</a>
          <a routerLink="/secciones">Secciones</a>
          <a routerLink="/asignaciones">Asignaciones</a>
          <a routerLink="/matriculas">Matrículas</a>
        } @else {
          <a routerLink="/academico">Mi portal académico</a>
        }

        <button class="btn btn-outline-light mt-4" (click)="logout()">
          Cerrar sesión
        </button>
      </aside>

      <main>
        <router-outlet />
      </main>
    </div>
  `,
})
export class Layout {
  auth = inject(Auth);
  router = inject(Router);

  logout() {
    this.auth.logout();
    this.router.navigateByUrl("/login");
  }
}
