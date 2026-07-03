import { Component, input } from '@angular/core'; // Importamos 'input' en minúsculas
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listado-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado-productos.html',
  styleUrl: './listado-productos.css',
})
export class ListadoProductosComponent {
  // Declaramos un Signal Input reactivo
  productos = input<any[]>([]);
}
