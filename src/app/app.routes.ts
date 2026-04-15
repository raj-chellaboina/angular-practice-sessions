import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./home/home.component').then(m => m.HomeComponent),
    }
    ,{
        path: 'increment-test',
        loadComponent: () => import('./increment-test/increment-test.component').then(m => m.IncrementTestComponent),
    }
];
