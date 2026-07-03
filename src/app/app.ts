import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecera } from './components/cabecera/cabecera'; // Importa
import { Footer } from './components/footer/footer';     // Importa

@Component({
  selector: 'app-root',
  standalone: true,
  // Agrégalos aquí en el array de imports
  imports: [RouterOutlet, Cabecera, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'TiendaWeb';
}
