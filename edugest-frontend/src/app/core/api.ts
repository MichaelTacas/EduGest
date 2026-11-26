import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { API } from "./auth";
export interface Usuario {
  id?: number;
  activo?: boolean;
  nombre: string;
  email: string;
  password?: string;
  rol: string;
}
export interface Curso {
  id?: number;
  activo?: boolean;
  nombre: string;
  descripcion: string;
  profesorId?: number | null;
}
export class Crud<T> {
  protected http = inject(HttpClient);
  constructor(private path: string) {}
  list() {
    return this.http.get<T[]>(API + "/" + this.path);
  }
  save(x: T & { id?: number }) {
    return x.id
      ? this.http.put<T>(API + "/" + this.path + "/" + x.id, x)
      : this.http.post<T>(API + "/" + this.path, x);
  }
  estado(id: number, activo: boolean) {
    return this.http.patch<void>(
      API + "/" + this.path + "/" + id + "/estado?activo=" + activo,
      {},
    );
  }
  delete(id: number) {
    return this.http.delete<void>(API + "/" + this.path + "/" + id);
  }
}
@Injectable({ providedIn: "root" })
export class Usuarios extends Crud<Usuario> {
  constructor() {
    super("usuarios");
  }
}
@Injectable({ providedIn: "root" })
export class Cursos extends Crud<Curso> {
  constructor() {
    super("cursos");
  }
}
