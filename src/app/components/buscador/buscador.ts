import { Component, EventEmitter, Output, OnInit, signal } from '@angular/core'; // Importamos signal
import { CommonModule } from '@angular/common';
import { TiendaService } from '../../services/tienda';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './buscador.html',
  styleUrl: './buscador.css',
})
export class BuscadorComponent implements OnInit {
  // 1. Convertimos las propiedades a Signals
  categorias = signal<any[]>([]);
  categoriaSeleccionada = signal<number>(0);

  @Output() buscar = new EventEmitter<string>();
  @Output() filtrar = new EventEmitter<number>();

  constructor(private service: TiendaService) {}

  ngOnInit() {
    this.service.getCategorias().subscribe({
      // 2. Llenamos las categorías usando .set()
      next: (data) => this.categorias.set(data ?? []),
      error: (err) => console.error('Error al cargar categorías:', err),
    });
  }

  onBuscar(event: Event) {
    const valor = (event.target as HTMLInputElement).value;
    this.buscar.emit(valor);
  }

  onFiltrar(id: number) {
    // 3. Cambiamos el estado visual inmediatamente
    this.categoriaSeleccionada.set(id);
    this.filtrar.emit(id);
  }
}
