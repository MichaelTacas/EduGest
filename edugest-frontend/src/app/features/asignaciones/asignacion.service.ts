import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

import { Asignacion, AsignacionRequest } from "./asignacion";
import { API } from "../../core/auth";

@Injectable({
  providedIn: "root",
})
export class AsignacionService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${API}/asignaciones`;

  listar(): Observable<Asignacion[]> {

    return this.http.get<Asignacion[]>(
      this.apiUrl
    );
  }

  buscarPorId(id: number): Observable<Asignacion> {

    return this.http.get<Asignacion>(
      `${this.apiUrl}/${id}`
    );
  }

  registrar(
    asignacion: AsignacionRequest
  ): Observable<Asignacion> {

    return this.http.post<Asignacion>(
      this.apiUrl,
      asignacion
    );
  }

  actualizar(
    id: number,
    asignacion: AsignacionRequest
  ): Observable<Asignacion> {

    return this.http.put<Asignacion>(
      `${this.apiUrl}/${id}`,
      asignacion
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