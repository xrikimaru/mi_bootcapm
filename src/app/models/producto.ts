// ================================================
// MODELO DE DATOS: Producto
// Este archivo define la "estructura" o "molde" 
// de cómo se verá cada producto en toda la aplicación.
// ================================================

export class Producto {          // Creamos una clase llamada Producto (se puede usar en cualquier parte)

  nombre: string;                // Propiedad que guardará el nombre del producto (texto)
  img: string;                   // Propiedad que guardará la ruta de la imagen (ej: "img/img1.png")
  precio: number;                // Propiedad que guardará el precio (número)

  // =============================================
  // CONSTRUCTOR: Se ejecuta AUTOMÁTICAMENTE 
  // cada vez que creamos un nuevo producto con "new Producto()"
  // =============================================
  constructor() {
    this.nombre = '';            // Valor por defecto: nombre vacío
    this.img    = '';            // Valor por defecto: imagen vacía
    this.precio = 0;             // Valor por defecto: precio en 0
  }
}