import { computed, Injectable, signal } from '@angular/core';
import { User } from '@app/shared/models/user.type';
import { catchError, find, from, map, Observable, of } from 'rxjs';
import { mockUsers } from '@mock-data/auth-data';

interface AuthResult {
  success: boolean;
  message: string;
  isAdmin?: boolean;
}

export const AUTH_MESSAGES = {
  SUCCESS_ADMIN: $localize`:@@authSuccessAdmin:Successfully logged in as administrator`,
  SUCCESS_USER: $localize`:@@authSuccessUser:Successfully logged in as user`,
  INVALID_CREDENTIALS: $localize`:@@authInvalidCredentials:Incorrect login or password`,
  USER_EXIST: $localize`:@@authUserExist:User with this login already exists`,
  ERROR: $localize`:@@authError:Oops, try again later`,
} as const;

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _authUser = signal<User | null>(this.loadAuth());
  public readonly authUser = this._authUser.asReadonly();

  public readonly isAuthenticated = computed(() => !!this._authUser());
  public readonly isAdmin = computed(() => !!this._authUser()?.isAdmin);

  public authentication(email: string, password: string): Observable<AuthResult> {
    return from(mockUsers).pipe(
      find((user) => user.email === email && user.password === password),

      map((user): AuthResult => {
        if (!user) {
          return {
            success: false,
            message: AUTH_MESSAGES.INVALID_CREDENTIALS,
          };
        }

        this.addAuth(user);

        return {
          success: true,
          message: user.isAdmin ? AUTH_MESSAGES.SUCCESS_ADMIN : AUTH_MESSAGES.SUCCESS_USER,
          isAdmin: user.isAdmin,
        };
      }),

      catchError((error: Error) => {
        return of({
          success: false,
          message: AUTH_MESSAGES.ERROR,
          error: error.message,
        });
      }),
    );
  }

  public registration(email: string, password: string, name: string): Observable<AuthResult> {
    const newUser: User = { name, email, password };

    return from(mockUsers).pipe(
      find((user) => user.email === email),

      map((user): AuthResult => {
        if (!user) {
          this.addAuth(newUser);
          return {
            success: true,
            message: AUTH_MESSAGES.SUCCESS_USER,
          };
        }

        return {
          success: false,
          message: AUTH_MESSAGES.USER_EXIST,
        };
      }),

      catchError((error: Error) => {
        return of({
          success: false,
          message: AUTH_MESSAGES.ERROR,
          error: error.message,
        });
      }),
    );
  }

  public logout() {
    this.addAuth(null);
  }

  private loadAuth(): User | null {
    const json = localStorage.getItem('auth');
    try {
      return json ? JSON.parse(json) : null;
    } catch {
      return null;
    }
  }

  public addAuth(user: User | null): void {
    this._authUser.set(user);
    if (user) {
      const jsonData = JSON.stringify(this._authUser());
      localStorage.setItem('auth', jsonData);
    } else {
      localStorage.removeItem('auth');
    }
  }
}
