import { Routes } from '@angular/router';
import { ListaCategorias } from './features/admin/categorias/lista-categorias/lista-categorias';
import { FormCategoria } from './features/admin/categorias/form-categoria/form-categoria';
import { ListaMarcas } from './features/admin/marcas/lista-marcas/lista-marcas';
import { FormMarca } from './features/admin/marcas/form-marca/form-marca';
import { ListaProductos } from './features/admin/productos/lista-productos/lista-productos';
import { FormProducto } from './features/admin/productos/form-producto/form-producto';
import { AdminLayout } from './core/layouts/admin-layout/admin-layout';
import { Login } from './features/auth/login/login';
import { Registro } from './features/auth/registro/registro';
import { PublicLayout } from './core/layouts/public-layout/public-layout';
import { Home } from './features/home/home/home';
import { Catalogo } from './features/catalogo/catalogo/catalogo';
import { ProductoDetalle } from './features/catalogo/producto-detalle/producto-detalle';
import { Carrito } from './features/carrito/carrito/carrito';
import { adminGuard } from './core/guards/admin-guard';
import { authGuard } from './core/guards/auth-guard';
import { Checkout } from './features/carrito/checkout/checkout';
import { MisPedidos } from './features/pedidos/mis-pedidos/mis-pedidos';
import { Perfil } from './features/perfil/perfil/perfil';
import { ListaPedidos } from './features/admin/pedidos/lista-pedidos/lista-pedidos';
import { Dashboard } from './features/admin/dashboard/dashboard/dashboard';
import { ListaUsuarios } from './features/admin/usuarios/lista-usuarios/lista-usuarios';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'registro', component: Registro },
    {
        path: 'admin', component: AdminLayout,
        canActivate: [adminGuard],     // solo Administrador
        children: [
            { path: 'dashboard', component: Dashboard, title: 'Dashboard' },
            { path: 'lista-categorias', component: ListaCategorias, title: 'ListaCategorias' },
            { path: 'form-categoria', component: FormCategoria, title: 'FormCategoria' },
            { path: 'lista-marcas', component: ListaMarcas, title: 'ListaMarcas' },
            { path: 'form-marca', component: FormMarca, title: 'FormMarca' },
            { path: 'lista-productos', component: ListaProductos, title: 'ListaProductos' },
            { path: 'form-producto', component: FormProducto, title: 'FormProducto' },
            { path: 'lista-pedidos', component: ListaPedidos, title: 'ListaPedidos' },
            { path: 'lista-usuarios', component: ListaUsuarios, title: 'ListaUsuarios' },
            { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
            { path: '**', redirectTo: 'dashboard'}
        ]
    },

    {
        path: '', component: PublicLayout,
        children: [
            { path: 'catalogo', component: Catalogo, title: 'Catalogo' },
            { path: 'producto/:id', component: ProductoDetalle, title: 'Producto' },
            { path: 'carrito', component: Carrito, title: 'Carrito' },
            { path: 'checkout', component: Checkout, title: 'Checkout', canActivate: [authGuard] },  // hay que iniciar sesión
            { path: 'mis-pedidos', component: MisPedidos, title: 'Mis pedidos', canActivate: [authGuard] },
            { path: 'perfil', component: Perfil, title: 'Mi perfil', canActivate: [authGuard] },
            { path: '', pathMatch: 'full', component: Home, title: 'MetalPoint' }
        ]
    },
    { path: '**', redirectTo: '' }
];