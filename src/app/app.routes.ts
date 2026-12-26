import { Routes } from '@angular/router';
import {Main} from './main/main';

export const routes: Routes = [
  // Eager loading
  { path: '', component: Main },
  //Lazy loading
  { path: 'plesovi', loadComponent: () => import('./dances/dances').then(({ Dances }) => Dances) },
  { path: 'o-nama', loadComponent: () => import('./about/about').then(({ About }) => About) },
  { path: 'tecajevi', loadComponent: () => import('./courses/courses').then(({ Courses }) => Courses) },
  { path: 'kontakt', loadComponent: () => import('./contact/contact').then(({ Contact }) => Contact) },
  { path: 'login', loadComponent: () => import('./login/login').then(({ Login }) => Login) },
  { path: 'register', loadComponent: () => import('./register/register').then(({ Register }) => Register) },
];
