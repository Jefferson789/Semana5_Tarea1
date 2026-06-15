import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductosServices } from '../services/productos.services';
import { IProducto } from '../interfaces/iproducto';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {
  lista: IProducto[] = [];
  private readonly productosServicio = inject(ProductosServices);

  ngOnInit(): void {
    this.cargarProductos();
  }

 
  cargarProductos() {
    this.productosServicio.todos().subscribe({
      next: (productos) => {
        this.lista = productos;
      },
      error: (er) => {
        console.log("No se pudo cargar productos", er);
      }
    });
  }

  eliminarProducto(id: number) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productosServicio.eliminar(id).subscribe({
        next: () => {
          this.cargarProductos(); 
        },
        error: (err) => {
          console.error('Error al eliminar', err);
        }
      });
    }
  }
}