import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { API } from "../../core/auth";
import { Matricula, MatriculaRequest } from "./matricula";


@Injectable({
  providedIn: "root",
})
export class MatriculaService {
  private readonly http = inject(HttpClient);
  private readonly url = API + "/matriculas";

  listar(): Observable<Matricula[]> {
    return this.http.get<Matricula[]>(this.url);
  }

  buscar(id: number): Observable<Matricula> {
    return this.http.get<Matricula>(
      `${this.url}/${id}`
    );
  }

  registrar(
    request: MatriculaRequest
  ): Observable<Matricula> {
    return this.http.post<Matricula>(
      this.url,
      request
    );
  }

  actualizar(
    id: number,
    request: MatriculaRequest
  ): Observable<Matricula> {
    return this.http.put<Matricula>(
      `${this.url}/${id}`,
      request
    );
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.url}/${id}`
    );
  }

  cambiarEstado(
    id: number,
    activo: boolean
  ): Observable<void> {
    return this.http.patch<void>(
      `${this.url}/${id}/estado?activo=${activo}`,
      {}
    );
  }
}