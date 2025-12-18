import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../environments/environment';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthCustomService } from './auth-custom.service';
import { MatSnackBar } from '@angular/material/snack-bar';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthCustomService);
  const snackBar = inject(MatSnackBar);
  const apiUri = environment.apiUri;


  const jwt = localStorage.getItem('accessToken');

 
  let authRequest = req;

  if (req.url.startsWith(apiUri)) {
    const headers: Record<string, string> = {
      'x-api-key': environment.apiKey
    };

    if (jwt) {
      headers['Authorization'] = `Bearer ${jwt}`;
    }

    authRequest = req.clone({ setHeaders: headers });
  }

  return next(authRequest).pipe(
    catchError((err) => {
      console.log('Request failed ' + err.status);

      if (err.status === 401 || err.status === 403) {
        authService.logout();
        router.navigate(['/login']);
       snackBar.open('Please login to access these features', 'Dismiss', {
          duration: 15000,
          panelClass: ['error-snackbar'],
        });
      }

      return throwError(() => err);
    })
  );
};
