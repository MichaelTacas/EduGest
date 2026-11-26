import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { Auth } from "./auth";
export const authGuard: CanActivateFn = () =>
  inject(Auth).session ? true : inject(Router).parseUrl("/login");
export const loginGuard: CanActivateFn = () =>
  inject(Auth).session ? inject(Router).parseUrl("/dashboard") : true;
export const roleGuard: CanActivateFn = (r) =>
  r.data["roles"].includes(inject(Auth).session?.rol)
    ? true
    : inject(Router).parseUrl("/denegado");
