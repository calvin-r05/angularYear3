import { Component } from '@angular/core';
import { CarService } from './car.service';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CarInterface } from './car.interface';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './cars.component.html',
  styleUrl: './cars.component.scss'
})
export class CarsComponent {
  service = inject(CarService)
  router = inject(Router);
  private dataService = inject(CarService);
  cars$: Observable<CarInterface[]> = this.service.getCars();

    ngOnInit() {
    this.loadCars();          
  }

  loadCars() {
    this.cars$ = this.service.getCars();
  }
updateExisting(id: string, updatedValues: CarInterface) {
    this.service.updateCar(id, { ...updatedValues })
      .subscribe({
        next: response => {
          this.router.navigateByUrl('/car-list')
        },
        error: (err: Error) => {
          console.log(err.message);
          // this.message = err
        }
      })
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
