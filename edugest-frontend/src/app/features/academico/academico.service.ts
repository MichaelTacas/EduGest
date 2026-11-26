import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { API } from "../../core/auth";
import {
  Registro,
  NotasRequest,
} from "./academico.model";

@Injectable({
  providedIn: "root",
})
export class AcademicoService {
  private readonly http = inject(HttpClient);
  private readonly url = API + "/academico";

  listarProfesor(): Observable<Registro[]> {
    return this.http.get<Registro[]>(
      `${this.url}/profesor`
    );
  }

  listarEstudiante(): Observable<Registro[]> {
    return this.http.get<Registro[]>(
      `${this.url}/estudiante`
    );
  }

  guardarNotas(
    matriculaId: number,
    request: NotasRequest
  ): Observable<Registro> {
    return this.http.put<Registro>(
      `${this.url}/profesor/${matriculaId}/notas`,
      request
    );
  }
}