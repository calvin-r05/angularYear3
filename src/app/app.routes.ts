import { Routes } from '@angular/router';
import {  } from './cars/car.service';
import { CarsComponent } from './cars/cars.component';
import { HomeComponent } from './home/home.component';
import { SubmitcarComponent } from './submitcar/submitcar.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'home', redirectTo: '/'},
    {path: 'car-list', component: CarsComponent},
    {path: 'car-form', component: SubmitcarComponent}
    ];

