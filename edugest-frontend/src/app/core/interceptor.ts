import { inject } from "@angular/core";
import {
  HttpInterceptorFn,
  HttpErrorResponse,
} from "@angular/common/http";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";
import { Auth, API } from "./auth";

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);
  const router = inject(Router);

  const esApi = req.url.startsWith(API + "/");
  const esLogin = req.url === API + "/auth/login";

  if (!esApi || esLogin) {
    return next(req);
  }

  const token = auth.session?.token;

  const request = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      })
    : req;

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          auth.logout();
          router.navigateByUrl("/login");
          break;

        case 403:
          router.navigateByUrl("/denegado");
          break;
      }

      return throwError(() => error);
    })
  );
};