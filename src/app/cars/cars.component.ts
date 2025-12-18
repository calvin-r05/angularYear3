import { Component } from '@angular/core';
import { CarService } from './car.service';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CarInterface } from './car.interface';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';


@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [AsyncPipe,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule],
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

  goToUpdate(id: string) {
  this.router.navigate(['/car-form', id]);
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

  searchMessage = '';
searchSuccess = false;
checkRegistration(reg: string) {
  if (!reg) {
    this.searchSuccess = false;
    this.searchMessage = 'Please enter a registration.';
    return;
  }

  this.service.getCarByRegistration(reg).subscribe({
    next: car => {
      this.searchSuccess = true;
      this.searchMessage = `Registration ${reg.toUpperCase()} is a registered car.`;
      console.log('Found car', car);
    },
    error: err => {
      if (err.status === 404) {
        this.searchSuccess = false;
        this.searchMessage = `Registration ${reg.toUpperCase()} is not a registered car.`;
      } else {
        this.searchSuccess = false;
        this.searchMessage = 'An error occurred while searching. Please try again.';
        console.error('Error searching by registration', err);
      }
    }
  });
}

}
