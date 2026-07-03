import { Component, OnInit, signal } from '@angular/core'; // 1. Importamos 'signal'
import { CommonModule } from '@angular/common';
import { TiendaService } from '../../services/tienda';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {
  // 2. Convertimos la variable en un Signal vacío por defecto
  productosDestacados = signal<any[]>([]);

  constructor(private service: TiendaService) {}

  ngOnInit() {
    this.service.getProductos().subscribe({
      next: (data) => {
        // 3. Para asignarle valor a un signal usamos .set()
        this.productosDestacados.set((data ?? []).slice(0, 3));
      },
      error: (err) => console.error('Error al cargar productos destacados:', err),
    });
  }
}
