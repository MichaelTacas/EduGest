import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Seccion } from "./seccion";
import { API } from "../../core/auth";

@Injectable({
  providedIn: "root",
})
export class SeccionService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${API}/secciones`;

  listar(): Observable<Seccion[]> {
    return this.http.get<Seccion[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<Seccion> {
    return this.http.get<Seccion>(
      `${this.apiUrl}/${id}`
    );
  }

  registrar(seccion: Seccion): Observable<Seccion> {
    return this.http.post<Seccion>(
      this.apiUrl,
      seccion
    );
  }

  actualizar(
    id: number,
    seccion: Seccion
  ): Observable<Seccion> {

    return this.http.put<Seccion>(
      `${this.apiUrl}/${id}`,
      seccion
    );
  }

  eliminar(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  cambiarEstado(
    id: number,
    activo: boolean
  ): Observable<void> {

    return this.http.patch<void>(
      `${this.apiUrl}/${id}/estado`,
      {},
      {
        params: {
          activo: String(activo),
        },
      }
    );
  }
}