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

    ngOnInit() {
    this.loadCars();          
  }

  loadCars() {
    this.cars$ = this.service.getCars();
  }

  DeleteCar(id: string) {
    this.dataService.deleteCar(id).subscribe({
      next: response => {
        console.log('car deleted', response);
        this.cars$ = this.service.getCars(); // Refresh the list after deletion
      },
      error: err => console.error('Error deleting car', err)
    });
  }
}
