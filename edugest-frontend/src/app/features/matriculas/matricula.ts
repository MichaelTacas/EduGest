export interface Matricula {
  id: number;
  estudianteId: number;
  estudianteNombre: string;
  asignacionId: number;
  cursoNombre: string;
  docenteNombre: string;
  seccionNombre: string;
  fechaMatricula: string;
  activo?: boolean;
}

export interface MatriculaRequest {
  estudianteId: number;
  asignacionId: number;
}