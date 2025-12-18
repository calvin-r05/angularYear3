import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { catchError, Observable } from 'rxjs';
import { CarInterface } from './car.interface';
import { HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';
import { retry } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CarService {

  private http = inject(HttpClient)

    private apiUrl = 'http://localhost:3000/api/v1/cars' 

  getCars(): Observable<CarInterface[]> {
    return this.http.get<CarInterface[]>(this.apiUrl).pipe(
      retry(3),
      catchError(this.handleError)
    )
  }

  getCarById(id: string): Observable<CarInterface> {
    return this.http.get<CarInterface>(`${this.apiUrl}/${id}`);
  }

getCarByRegistration(registration: string): Observable<CarInterface> {
    return this.http.get<CarInterface>(`${this.apiUrl}/registration/${registration}`);
  }

  deleteCar(id: string) {
    let uri = `${this.apiUrl}/${id}`
     const headers = new HttpHeaders({
    'x-api-key': 'test',
    'Content-Type': 'application/json'
  });
    return this.http.delete<CarInterface>(uri, { headers })
      .pipe(
        catchError(this.handleError)
      )
  }
 updateCar(id: string, car: CarInterface): Observable<CarInterface> {
    console.log('subscribing to update/' + id);
    let uri = `${this.apiUrl}/${id}`
     const headers = new HttpHeaders({
    'x-api-key': 'test',
    'Content-Type': 'application/json'
  });
    return this.http.put<CarInterface>(uri, car, { headers })
      .pipe(
        catchError(this.handleError)
      )
  }

    addCar(car: CarInterface): Observable<CarInterface> {

      const headers = new HttpHeaders({
    'x-api-key': 'test',
    'Content-Type': 'application/json'
  });
    return this.http.post<CarInterface>(this.apiUrl, car, { headers })
      .pipe(
        catchError(this.handleError)
      );
  }

  
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';

    if (error.status === 404) {
      errorMessage = 'User not found (404)';
    } else if (error.status === 500) {
      errorMessage = 'Server error (500). Please try again later.';
    } else if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      errorMessage = `Network error: ${error.error.message}`;
    }

    console.error('API Error:', errorMessage, error);
    return throwError(() => new Error(errorMessage));
  }

  constructor() { }
}

  

