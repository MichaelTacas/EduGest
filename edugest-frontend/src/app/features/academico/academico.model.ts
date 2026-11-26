import { Matricula } from "../matriculas/matricula";

export interface Registro {
  matricula: Matricula;
  notas: number[];
  promedio: number | null;
}

export interface NotasRequest {
  notas: number[];
}