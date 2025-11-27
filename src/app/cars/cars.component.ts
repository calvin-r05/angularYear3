import { Component } from '@angular/core';
import { CarService } from './car.service';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CarInterface } from './car.interface';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-cars',
  imports: [AsyncPipe],
  templateUrl: './cars.component.html',
  styleUrl: './cars.component.scss'
})
export class CarsComponent {
  service = inject(CarService)
  
  private dataService = inject(CarService);
  cars$: Observable<CarInterface[]> = this.service.getCars();

}
