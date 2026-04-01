import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Acercade } from './pages/acercade/acercade';
import { ProductosPage } from './pages/productos-page/productos-page';
import { Cardproductos } from './components/cardproductos/cardproductos';
import { Cardproducto } from './components/cardproducto/cardproducto';

export const routes: Routes = [
    {path:"inicio", component:Inicio},
    {path:"acercade", component:Acercade},
    {path:"productos", component:Cardproductos},
    {path:"producto/:id", component:Cardproducto},
    {path:"buscar/:termino", component:Cardproductos},
    {path:"**", component:Inicio},
];