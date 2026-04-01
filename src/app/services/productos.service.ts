// ================================================
// SERVICIO: ProductosService
// ================================================

import { Injectable } from "@angular/core";
import { Producto } from "../models/producto";   

@Injectable({ providedIn: 'root' })
export class ProductosService {

  constructor() {
    console.log('El servicio ya está listo para su uso');
  }

  // Array de productos
  private productos: Producto[] = [
    {
      nombre: 'Audifonos',
      img: 'img/img1.webp',
      precio: 150
    },
    {
      nombre: 'Tenis',
      img: 'img/img2.webp',
      precio: 450
    },
    {
      nombre: 'Reloj',
      img: 'img/img3.webp',
      precio: 250
    }
  ];

  getProductos(): Producto[] {
    return this.productos;
  }

  getProducto(id: number) {
    return this.productos[id];
  }

  buscarProductos(termino: string): Producto[] {
    let productosArray: Producto[] = [];
    termino = termino.toLowerCase();

    for (let i = 0; i < this.productos.length; i++) {
      let producto = this.productos[i];
      let nombre = producto.nombre.toLowerCase();
      if (nombre.indexOf(termino) >= 0) {
        productosArray.push(producto);
      }
    }

    return productosArray;
  }
}