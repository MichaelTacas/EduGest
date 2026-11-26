import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { forkJoin, map } from "rxjs";

export interface OpcionCatalogo {
  id: number;
  activo?: boolean;
  nombre: string;
}

interface UsuarioCatalogo extends OpcionCatalogo {
  rol: string;
}

@Injectable({
  providedIn: "root",
})
export class AsignacionCatalogoService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = "http://localhost:8080/api";

  cargarCatalogos() {
    return forkJoin({
      docentes: this.http
        .get<UsuarioCatalogo[]>(`${this.apiUrl}/usuarios`)
        .pipe(
          map((usuarios) =>
            usuarios.filter((u) => u.rol === "PROFESOR" && u.activo !== false),
          ),
        ),

      cursos: this.http
        .get<OpcionCatalogo[]>(`${this.apiUrl}/cursos`)
        .pipe(map((xs) => xs.filter((x) => x.activo !== false))),

      secciones: this.http
        .get<OpcionCatalogo[]>(`${this.apiUrl}/secciones`)
        .pipe(map((xs) => xs.filter((x) => x.activo !== false))),
    });
  }
}
