export interface Asignacion {
  id: number;
  activo?: boolean;
  disponible?: boolean;

  docenteId: number;
  docenteNombre: string;

  cursoId: number;
  cursoNombre: string;

  seccionId: number;
  seccionNombre: string;
}

export interface AsignacionRequest {
  docenteId: number;
  cursoId: number;
  seccionId: number;
}
