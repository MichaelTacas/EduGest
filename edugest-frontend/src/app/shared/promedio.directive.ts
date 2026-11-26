import { Directive, input } from "@angular/core";

@Directive({
  selector: "[appPromedio]",
  standalone: true,
  host: {
    "[class.text-success]":
      "appPromedio() !== null && appPromedio()! >= 11",

    "[class.text-danger]":
      "appPromedio() !== null && appPromedio()! < 11",

    "[class.fw-bold]": "true",
  },
})
export class PromedioDirective {

  readonly appPromedio = input.required<number | null>();

}