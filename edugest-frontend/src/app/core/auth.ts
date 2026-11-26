
import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { tap } from "rxjs";

export interface Session {
  token: string;
  rol: string;
  nombre: string;
}

export const API = "http://localhost:8080/api";

@Injectable({ providedIn: "root" })
export class Auth {
  private http = inject(HttpClient);
  private readonly SESSION_KEY = "session";

  get session(): Session | null {
    try {
      const stored = sessionStorage.getItem(this.SESSION_KEY);

      if (!stored) {
        return null;
      }

      const session = JSON.parse(stored) as Session;

      if (!session.token || !session.rol) {
        this.logout();
        return null;
      }

      if (this.tokenExpirado(session.token)) {
        this.logout();
        return null;
      }

      return session;
    } catch {
      this.logout();
      return null;
    }
  }

  private tokenExpirado(token: string): boolean {
    try {
      const partes = token.split(".");

      if (partes.length !== 3) {
        return true;
      }

      let base64 = partes[1]
        .replace(/-/g, "+")
        .replace(/_/g, "/");

      base64 = base64.padEnd(
        Math.ceil(base64.length / 4) * 4,
        "="
      );

      const payload = JSON.parse(atob(base64));

      if (typeof payload.exp !== "number") {
        return true;
      }

      return payload.exp * 1000 <= Date.now();
    } catch {
      return true;
    }
  }

  login(email: string, password: string) {
    return this.http
      .post<Session>(API + "/auth/login", {
        email,
        password,
      })
      .pipe(
        tap((session) => {
          sessionStorage.setItem(
            this.SESSION_KEY,
            JSON.stringify(session)
          );
        })
      );
  }

  logout() {
    sessionStorage.removeItem(this.SESSION_KEY);
  }
}
