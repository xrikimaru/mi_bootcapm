import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos.service';           //importamos las herramientas de busqueda

@Component({
  selector: 'app-cardproducto',
  imports: [RouterLink],
  templateUrl: './cardproducto.html',
  styleUrl: './cardproducto.css',
})
export class Cardproducto implements OnInit {
producto: any = {};
constructor(
  private activatedRoute: ActivatedRoute,
  private productosService: ProductosService
){}

ngOnInit(): void {
  const id= this.activatedRoute.snapshot.paramMap.get('id') || '';
  console.log('valor del id: '+id);
  this.producto=this.productosService.getProducto(parseInt(id));
  console.log(this.producto);
}
}
