import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductosService } from '../../services/productos.service';
import { CardproductoTarjeta } from '../cardproducto-tarjeta/cardproducto-tarjeta';

// 1. ESTA IMPORTACIÓN ES TOTALMENTE OBLIGATORIA
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-cardbuscador',
  // 2. DEBES AGREGAR "CommonModule" DENTRO DE ESTE ARRAY DE IMPORTS
  imports: [CardproductoTarjeta, CommonModule], 
  templateUrl: './cardbuscador.html',
  styleUrl: './cardbuscador.css',
})
export class cardbuscador implements OnInit {

  productos:any[] = [];
  termino:string='';

  constructor( private activatedRoute:ActivatedRoute,
               private _productosService: ProductosService ) {

  }

  ngOnInit() {
    this.activatedRoute.params.subscribe( params =>{
      this.termino = params['termino'];
      this.productos = this._productosService.buscarProductos( params['termino'] );
      console.log( this.productos );
    });
  }
}