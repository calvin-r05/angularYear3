import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { CarInterface } from '../cars/car.interface';
import { CarService } from '../cars/car.service';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { input } from '@angular/core';

@Component({
  selector: 'app-submitcar',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './submitcar.component.html',
  styleUrl: './submitcar.component.scss'
})
export class SubmitcarComponent {

  carName = new FormControl('test');
  carForm  = new FormGroup (
  {
    Name: new FormControl(''),
    Make: new FormControl(''),
    Model: new FormControl(''),
    Year: new FormControl(''),
    Registration: new FormControl(''),
    OwnerEmail: new FormControl(''),
    OwnerPhoneNo: new FormControl(''),
    CarImage: new FormControl(''),
  }
)
carService = inject(CarService);
router = inject(Router);
 car = input<CarInterface | undefined>();

updateName() {
    this.carName.setValue(this.carName.value + ' is the greatest');
  }
onSubmit() {
    console.log('forms submitted with ');
    console.table(this.carForm.value);

     const currentCar = this.car();

    if (!currentCar || !currentCar._id) {

      this.createNew(this.carForm.value as CarInterface);
     } else {

       this.updateExisting(currentCar._id, this.carForm.value as CarInterface);
     }
  }

  updateExisting(id: string, updatedValues: CarInterface) {
    this.carService.updateCar(id, { ...updatedValues })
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

  createNew(formValues: CarInterface) {
    this.carService.addCar({ ...formValues })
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

}
