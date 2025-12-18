import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { User } from './users/user.interface';
import { inject } from '@angular/core';
import { environment } from '../environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})

export class AuthCustomService {
readonly currentUser$ : BehaviorSubject<User | null> ;
  readonly isAuthenticated$ : BehaviorSubject<boolean>;
  private router = inject(Router);
  private http = inject(HttpClient)

  constructor() {this.currentUser$ = new BehaviorSubject<User | null> 
    (JSON.parse(localStorage.getItem('user') || '{}'));

    const token = localStorage.getItem('token') || '';

    // if there is a token we need to check if it has
    // expired.
    
   if (token != "") {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expires = payload.exp *1000
    if (expires > Date.now()){
      this.isAuthenticated$ = new BehaviorSubject<boolean>(true)
      this.startAuthenticateTimer(expires);
    }
    else{
       this.isAuthenticated$ = new BehaviorSubject<boolean>(false) 
    }
  }
  else{
      this.isAuthenticated$ = new BehaviorSubject<boolean>(false)
    }
  }
  private Uri = `${environment.apiUri}`;
  private authenticateTimeout?: any;

  public logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
    this.currentUser$.next(null);
    this.isAuthenticated$.next(false);
     this.router.navigate(['/login']);
  }

   public login(email: string, password: string): Observable<any> {
    return this.http
      .post<any>(`${this.Uri}/auth`, { email: email, password: password })
      .pipe(
        map((body) => {
          const payload = JSON.parse(atob(body.accessToken.split('.')[1]));
          const expires = payload.exp *1000
          localStorage.setItem('accessToken', body.accessToken);
          localStorage.setItem('user', JSON.stringify(payload));
          this.currentUser$.next(payload as User);
        //  this.token$.next(body.accessToken);
          this.isAuthenticated$.next(true);
          this.startAuthenticateTimer(expires);
          return;
        })
      );
  }

private startAuthenticateTimer(expires: number) {

    // set a timeout to re-authenticate with the api one minute before the token expires

    const timeout = expires - Date.now() - (60 * 1000);

    this.authenticateTimeout = setTimeout(() => {
      if (this.isAuthenticated$.value){
      
      // refresh tokens are not implmented yet so we logout instead.

      //this.getNewAccessToken().subscribe();
      this.logout();
      }
    }, timeout);
  }

 }

 

