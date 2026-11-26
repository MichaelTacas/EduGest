import {
  Pipe,
  PipeTransform,
  Directive,
  HostBinding,
} from "@angular/core";

@Pipe({
  name: "rolNombre",
  standalone: true,
})
export class RolNombre implements PipeTransform {

  private readonly roles: Record<string, string> = {
    ADMIN: "Administrador",
    PROFESOR: "Profesor",
    ESTUDIANTE: "Estudiante",
  };

  transform(valor: string): string {
    return this.roles[valor] ?? valor;
  }
}

@Directive({
  selector: "[appRequired]",
  standalone: true,
})
export class RequiredDirective {

  @HostBinding("attr.aria-required")
  readonly required = "true";
}