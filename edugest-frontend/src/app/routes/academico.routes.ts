import { Routes } from "@angular/router";
import { roleGuard } from "../core/guards";

export const academicoRoutes: Routes = [
  {
    path: "academico",
    canActivate: [roleGuard],
    data: {
      roles: ["PROFESOR", "ESTUDIANTE"],
    },
    loadComponent: () =>
      import("../features/academico/academico").then(
        (m) => m.AcademicoPage
      ),
  },
];