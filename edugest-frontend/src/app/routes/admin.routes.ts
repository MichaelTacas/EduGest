import { Routes } from "@angular/router";
import { roleGuard } from "../core/guards";

export const adminRoutes: Routes = [
  {
    path: "usuarios",
    canActivate: [roleGuard],
    data: { roles: ["ADMIN"] },
    loadComponent: () =>
      import("../features/usuarios").then(
        (m) => m.UsuariosPage
      ),
  },
  {
    path: "cursos",
    canActivate: [roleGuard],
    data: { roles: ["ADMIN"] },
    loadComponent: () =>
      import("../features/cursos").then(
        (m) => m.CursosPage
      ),
  },
  {
    path: "secciones",
    canActivate: [roleGuard],
    data: { roles: ["ADMIN"] },
    loadComponent: () =>
      import("../features/secciones/secciones.component").then(
        (m) => m.SeccionesComponent
      ),
  },
  {
    path: "asignaciones",
    canActivate: [roleGuard],
    data: { roles: ["ADMIN"] },
    loadComponent: () =>
      import("../features/asignaciones/asignaciones.component").then(
        (m) => m.AsignacionesComponent
      ),
  },
  {
    path: "matriculas",
    canActivate: [roleGuard],
    data: { roles: ["ADMIN"] },
    loadComponent: () =>
      import("../features/matriculas/matriculas").then(
        (m) => m.MatriculasPage
      ),
  },
];