import { Component, inject } from "@angular/core";
import { Auth } from "../core/auth";
import { RolNombre } from "../shared/format";
import { RouterLink } from "@angular/router";
@Component({
  imports: [RolNombre, RouterLink],
  template: `<h1>Panel academico</h1>
    <p>Bienvenido, {{ auth.session?.nombre }}</p>
    <div class="card p-4">
      <h3>{{ auth.session?.rol || "" | rolNombre }}</h3>
      <p>Consulta tu información académica.</p>
      @if (auth.session?.rol === "ADMIN") {
        <a routerLink="/cursos">Gestionar cursos</a
        ><a routerLink="/usuarios">Gestionar usuarios</a>
      } @else {
        <a routerLink="/academico">Mi portal académico</a>
      }
    </div>`,
})
export class Dashboard {
  auth = inject(Auth);
}
@Component({
  imports: [RouterLink],
  template: '<h1>Acceso denegado</h1><a routerLink="/dashboard">Volver</a>',
})
export class Denegado {}
@Component({
  imports: [RouterLink],
  template:
    '<h1>404 - Pagina no encontrada</h1><a routerLink="/dashboard">Volver</a>',
})
export class NotFound {}
