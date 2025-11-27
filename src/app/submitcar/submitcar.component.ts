import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { FormGroup } from '@angular/forms';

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


updateName() {
    this.carName.setValue(this.carName.value + ' is the greatest');
  }
onSubmit() {
    console.log('forms submitted with ');
    console.table(this.carForm.value);
  }

}
