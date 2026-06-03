import { Component, OnInit, inject } from '@angular/core';
import { Productos } from './services/productos';
import { Producto } from './models/producto.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  private productosService = inject(Productos);
  misProductos: Producto[] = [];

  ngOnInit(): void {
    this.productosService.obtenerProductos().subscribe({
      next: (datos) => {
        this.misProductos = datos;
        console.log('¡Conexión exitosa! Productos recibidos:', datos);
      },
      error: (error) => {
        console.error('Error al conectar con la API:', error);
      }
    });
  }
}