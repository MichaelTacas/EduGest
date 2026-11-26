import { Routes } from "@angular/router";
import { authGuard, loginGuard } from "./core/guards";

export const routes: Routes = [
  {
    path: "login",
    canActivate: [loginGuard],
    loadComponent: () =>
      import("./features/login").then(
        (m) => m.Login
      ),
  },
  {
    path: "",
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    loadComponent: () =>
      import("./features/layout").then(
        (m) => m.Layout
      ),

    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: "dashboard",
      },
      {
        path: "dashboard",
        loadComponent: () =>
          import("./features/dashboard").then(
            (m) => m.Dashboard
          ),
      },

      // Rutas administrativas
      {
        path: "",
        loadChildren: () =>
          import("./routes/admin.routes").then(
            (m) => m.adminRoutes
          ),
      },

      // Rutas académicas
      {
        path: "",
        loadChildren: () =>
          import("./routes/academico.routes").then(
            (m) => m.academicoRoutes
          ),
      },

      {
        path: "denegado",
        loadComponent: () =>
          import("./features/dashboard").then(
            (m) => m.Denegado
          ),
      },
    ],
  },
  {
    path: "**",
    loadComponent: () =>
      import("./features/dashboard").then(
        (m) => m.NotFound
      ),
  },
];