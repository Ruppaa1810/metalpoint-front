import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { debounceTime, forkJoin, tap } from 'rxjs';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageService } from 'primeng/api';
import { DashboardService } from '../dashboard.service';
import { ProductosService } from '../../productos/productos.service';
import { UsuariosService } from '../../usuarios/usuarios.service';
import { CatalogoService } from '../../../catalogo/catalogo.service';
import { PedidosService } from '../../../../core/services/pedidos.service';
import { Pedido } from '../../../../core/models/pedido.model';
import { Producto } from '../../../../core/models/producto.model';
import { Usuario } from '../../../../core/models/usuario.model';
import { PageHeader } from '../../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, CardModule, TableModule, TagModule, ButtonModule, SkeletonModule, PageHeader,
    InputTextModule, ReactiveFormsModule],
  templateUrl: './dashboard.html',
  styles: ``,
})
export class Dashboard {
  private dashboardService = inject(DashboardService);
  private fb = inject(FormBuilder);
  private pedidosService = inject(PedidosService);
  private catalogoService = inject(CatalogoService);
  private productosService = inject(ProductosService);
  private usuariosService = inject(UsuariosService);
  private router = inject(Router);
  private toastService = inject(MessageService);

  protected resumen = signal<any>(null);

  // Resultados de la búsqueda (Notion: RF-PA-004)
  protected pedidos = signal<Pedido[]>([]);
  protected productos = signal<Producto[]>([]);
  protected usuarios = signal<Usuario[]>([]);
  protected buscando = signal<boolean>(false);

  formBusqueda = this.fb.group({
    busqueda: [''],
  });

  ngOnInit() {
    this.obtenerResumen();

    this.formBusqueda.valueChanges.pipe(
      tap(() => { this.buscando.set(true) }),
      debounceTime(400)
    ).subscribe(() => {
      this.buscar();
    });
  }

  // Busca a la vez en pedidos, productos y clientes
  buscar() {
    const texto = this.formBusqueda.value.busqueda?.trim();

    if (!texto) {
      this.buscando.set(false);
      return;
    }

    // forkJoin espera las tres respuestas y las entrega juntas
    forkJoin([
      this.pedidosService.obtenerPedidos({ q: texto }),
      this.catalogoService.obtenerProductos({ q: texto }),
      this.usuariosService.obtenerUsuarios(texto),
    ]).subscribe({
      next: ([pedidos, productos, usuarios]) => {
        // Si mientras tanto escribieron otra cosa, esta respuesta ya no sirve
        if (texto !== this.formBusqueda.value.busqueda?.trim()) {
          return;
        }

        this.pedidos.set(pedidos.slice(0, 5));
        this.productos.set(productos.slice(0, 5));
        this.usuarios.set(usuarios.slice(0, 5));
        this.buscando.set(false);
      },
      error: () => {
        this.buscando.set(false);
        this.toastService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo hacer la búsqueda' });
      }
    });
  }

  verPedido(pedido: Pedido) {
    this.router.navigate(['/admin/lista-pedidos'], { queryParams: { q: pedido.id } });
  }

  verProducto(producto: Producto) {
    this.productosService.setProductoEditar(producto);
    this.router.navigate(['/admin/form-producto']);
  }

  verUsuario(usuario: Usuario) {
    this.router.navigate(['/admin/lista-usuarios'], { queryParams: { q: usuario.email } });
  }

  obtenerResumen() {
    this.dashboardService.obtenerResumen().subscribe({
      next: (data) => {
        this.resumen.set(data);
      },
      error: () => {
        this.toastService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar el resumen' });
      }
    });
  }

  // Al tocar la tarjeta va a la lista de pedidos ya filtrada (Notion: CU-PA-A-001)
  verPedidosPendientes() {
    this.router.navigate(['/admin/lista-pedidos'], { queryParams: { estado: 'Pendiente' } });
  }
}
