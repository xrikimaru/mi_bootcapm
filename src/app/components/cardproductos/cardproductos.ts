import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos.service';
import { Router } from '@angular/router';
import { CardproductoTarjeta } from '../cardproducto-tarjeta/cardproducto-tarjeta';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-cardproductos',
  imports: [CardproductoTarjeta, CommonModule],
  templateUrl: './cardproductos.html',
  styleUrl: './cardproductos.css',
})
export class Cardproductos implements OnInit {

  productos:Producto[] = [];

  constructor( private _productosService:ProductosService,
               private router:Router
             ) { // console.log("constructor");
             }

  ngOnInit() {
    this.productos = this._productosService.getProductos();
    console.log("lista productos");
     console.log( this.productos );
  }

  verProducto( idx:number ) {
    this.router.navigate( ['/producto', idx] );
  }
}