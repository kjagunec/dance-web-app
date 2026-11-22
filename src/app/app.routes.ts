import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./main/main').then(({ Main }) => Main) },
  { path: 'plesovi', loadComponent: () => import('./dances/dances').then(({ Dances }) => Dances) },
  { path: 'o-nama', loadComponent: () => import('./about/about').then(({ About }) => About) },
  { path: 'tecajevi', loadComponent: () => import('./courses/courses').then(({ Courses }) => Courses) },
  { path: 'kontakt', loadComponent: () => import('./contact/contact').then(({ Contact }) => Contact) },
];
