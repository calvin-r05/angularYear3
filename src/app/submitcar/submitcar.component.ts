import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { CarInterface } from '../cars/car.interface';
import { CarService } from '../cars/car.service';
import { inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { input } from '@angular/core';
import { Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-submitcar',
  standalone: true,
  imports: [ReactiveFormsModule,
     MatInputModule,
     MatButtonModule],
  templateUrl: './submitcar.component.html',
  styleUrl: './submitcar.component.scss'
})
export class SubmitcarComponent {

  carName = new FormControl('test');
  carForm  = new FormGroup (
  {
    Name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    Make: new FormControl('', [Validators.required]),
    Model: new FormControl('', [Validators.required]),
    Year: new FormControl('', [Validators.required
      , Validators.pattern(/^(19|20)\d{2}$/)
    ]
    ),
    Registration: new FormControl('',[Validators.required,
      Validators.pattern(/^[0-9]{2,3}[A-Z]{1,2}[0-9]{1,5}$/)]
    ),
    OwnerEmail: new FormControl('', [
    Validators.required,
    Validators.email
  ]),
    OwnerPhoneNo: new FormControl('', [
    Validators.required,
    Validators.pattern(/^08[1-9]\d{7}$/)
  ]),
    CarImage: new FormControl(''),
  }
)
carService = inject(CarService);
router = inject(Router);
route= inject(ActivatedRoute);
 car = input<CarInterface | undefined>();



 

updateName() {
    this.carName.setValue(this.carName.value + ' is the greatest');
  }

 currentCar : CarInterface | undefined;
submitted = false;
onSubmit() {
  console.log(' onSubmit called');
  this.submitted = true;
   if (this.carForm.invalid) {
     console.log(' Form invalid, not submitting', this.carForm.errors, this.carForm.value);
    this.carForm.markAllAsTouched(); 
    return;                           
  }
  console.log(' Form valid, submitting', this.carForm.value);

    if (!this.currentCar || !this.currentCar._id) {

      this.createNew(this.carForm.value as CarInterface);
     } else {

       this.updateExisting(this.currentCar._id, this.carForm.value as CarInterface);
     }
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('_id');
     if (id) {
    this.carService.getCarById(id).subscribe({
      next: (car) => {
        this.currentCar = car;
        this.carForm.patchValue(car);
      },
      error: (err) => {
        console.error('Error loading car for update', err);
      }
    });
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
