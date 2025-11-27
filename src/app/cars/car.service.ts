import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CarInterface } from './car.interface';

@Injectable({
  providedIn: 'root'
})
export class CarService {

  private http = inject(HttpClient)

    private apiUrl = 'http://localhost:3000/api/v1/cars'  // for now - we should read this from an env variable

  getCars(): Observable<CarInterface[]> {
    return this.http.get<CarInterface[]>(this.apiUrl)
  }
  constructor() { }
}

  

