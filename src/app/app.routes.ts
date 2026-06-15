import { Routes } from '@angular/router';
import { Productos } from './productos/productos';
import { InsertarProductos } from './productos/insertar-productos/insertar-productos';
import { EliminarProductos } from './productos/eliminar-productos/eliminar-productos';
import { EditarProductos } from './productos/editar-productos/editar-productos';

export const routes: Routes = [
    {
        path:'',
        component: Productos,
        pathMatch:"full"
    },
      {
        path:'insertar',
        component: InsertarProductos,
        pathMatch:"full"
    },
      {
        path:'editar',
        component: EditarProductos,
        pathMatch:"full"
    },  
      {
        path:'eliminar',
        component: EliminarProductos,
        pathMatch:"full"
    },
];
