import { Component, OnInit, signal } from '@angular/core'; // Importamos signal
import { CommonModule } from '@angular/common';
import { TiendaService } from '../../services/tienda';
import { ListadoProductosComponent } from '../listado-productos/listado-productos';
import { BuscadorComponent } from '../buscador/buscador';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, ListadoProductosComponent, BuscadorComponent],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class ProductosComponent implements OnInit {
  // 1. Declaramos la lista como un Signal
  productos = signal<any[]>([]);

  constructor(private service: TiendaService) {}

  ngOnInit() {
    this.cargarTodos();
  }

  cargarTodos() {
    this.service.getProductos().subscribe({
      // 2. Usamos .set() para actualizar el valor inmediatamente
      next: (data) => this.productos.set(data ?? []),
      error: (err) => console.error('Error al cargar productos:', err),
    });
  }

  handleBuscar(nombre: string) {
    if (!nombre.trim()) {
      this.cargarTodos();
      return;
    }
    this.service.buscarProductos(nombre).subscribe({
      next: (data) => this.productos.set(data ?? []),
      error: (err) => console.error('Error al buscar productos:', err),
    });
  }

  handleFiltrar(id: number) {
    if (id === 0) {
      this.cargarTodos();
    } else {
      this.service.getProductosPorCategoria(id).subscribe({
        next: (data) => this.productos.set(data ?? []),
        error: (err) => console.error('Error al filtrar productos:', err),
      });
    }
  }
}
