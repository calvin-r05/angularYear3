import { Routes } from '@angular/router';
import {  } from './cars/car.service';
import { CarsComponent } from './cars/cars.component';
import { HomeComponent } from './home/home.component';
import { SubmitcarComponent } from './submitcar/submitcar.component';
import { UpdateCarComponent } from './updatecar/updatecar.component';
import { Users } from './users/users';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
    {path: '', redirectTo: '/car-list', pathMatch: 'full'},
    {path: 'home', redirectTo: '/'},
    {path: 'car-list', component: CarsComponent},
    {path: 'car-form', component: SubmitcarComponent},
    {path: 'car-form:{_id}', component: SubmitcarComponent},
    {path: 'update-car', component: UpdateCarComponent},
    {path: 'users', component: Users},
    {path: 'login', component: LoginComponent}
    ];

