import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TiendaService {
  // Asegúrate de cambiar el puerto (7000) por el que te asigne ASP .NET al correr tu Backend
  private apiUrl = 'https://localhost:7027/api';

  constructor(private http: HttpClient) { }

  // --- MÉTODOS PARA PRODUCTOS ---

  // Obtener todos los productos
  getProductos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/productos`);
  }

  // Buscar productos por nombre
  buscarProductos(nombre: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/productos/buscar?nombre=${encodeURIComponent(nombre)}`);
  }

  // Filtrar productos por el ID de la categoría
  getProductosPorCategoria(categoriaId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/productos/categoria/${categoriaId}`);
  }

  // --- MÉTODOS PARA CATEGORÍAS ---

  // Obtener la lista de categorías para los botones
  getCategorias(): Observable<any> {
    return this.http.get(`${this.apiUrl}/categorias`);
  }
}
