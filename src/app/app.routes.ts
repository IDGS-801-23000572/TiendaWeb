import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { ProductosComponent } from './components/productos/productos';

export const routes: Routes = [
    { path: '', component: Inicio }, // Ruta raíz
    { path: 'productos', component: ProductosComponent }, // http://www.mitienda.com.mx/productos
    { path: '**', redirectTo: '', pathMatch: 'full' } // Redirige al inicio si hay error
];
