import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { SkeletonModule } from 'primeng/skeleton';
import { TagModule } from 'primeng/tag';
import { Router } from '@angular/router';
import { FiltroProductos } from './filtro-productos/filtro-productos';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { ProductosService } from '../productos.service';
import { CategoriasService } from '../../categorias/categorias.service';
import { Categoria } from '../../../../core/models/categoria.model';
import { Producto } from '../../../../core/models/producto.model';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-lista-productos',
  imports: [CurrencyPipe, ButtonModule, FiltroProductos, TableModule, SkeletonModule, TagModule, PageHeader],
  templateUrl: './lista-productos.html',
  styles: ``,
})
export class ListaProductos {
  private productosService = inject(ProductosService);
  private categoriasService = inject(CategoriasService);
  private router = inject(Router);

  private confirmationService = inject(ConfirmationService);
  private toastService = inject(MessageService);

  protected products = signal<Producto[]>([]);
  protected categorias = signal<Categoria[]>([]);

  // Los filtros que eligieron en FiltroProductos (componente hijo)
  protected filtros = signal<any>({});

  // La lista ya filtrada: se vuelve a calcular sola cuando cambian los productos o los filtros
  protected productosFiltrados = computed(() => {
    const busqueda = (this.filtros().busqueda ?? '').toLowerCase();
    const categoria = this.filtros().categoria;
    const estado = this.filtros().estado;

    return this.products().filter(producto =>
      (producto.nombre.toLowerCase().includes(busqueda) || (producto.marca?.nombre ?? '').toLowerCase().includes(busqueda))
      // Si es una categoría principal también entran los productos de sus subcategorías
      && (categoria == null || producto.categoria_id == categoria || producto.categoria?.categoria_padre_id == categoria)
      && (estado == null || this.getStatus(producto.stock) == estado)
    );
  });

  // Primera fila que muestra la tabla (para volver a la página 1 al filtrar)
  protected first = signal<number>(0);

  ngOnInit() {
    this.obtenerProductos();
    this.obtenerCategorias();
  }

  /**
   * Se ejecuta cuando el hijo (FiltroProductos) emite el evento filtrar
   */
  filtrar(filtros: any) {
    this.filtros.set(filtros);
    this.first.set(0);
  }

  obtenerCategorias() {
    this.categoriasService.obtenerCategorias().subscribe(
      (data) => {
        this.categorias.set(data);
      }
    )
  }

  obtenerProductos() {
    this.productosService.obtenerProductos().subscribe({
      next: (data) => {
        this.products.set(data);
      },
      error: () => {
        this.toastService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los productos' });
      }
    })
  }

  // El estado se calcula según el stock
  getStatus(stock: number) {
    if (stock == 0) {
      return 'Agotado';
    } else if (stock <= 5) {
      return 'Stock Bajo';
    } else {
      return 'En Stock';
    }
  }

  getSeverity(status: string) {
    switch (status) {
      case 'En Stock':
        return 'success';
      case 'Stock Bajo':
        return 'warn';
      case 'Agotado':
        return 'danger';
      default:
        return 'success';
    }
  }

  editarProducto(producto: Producto) {
    this.productosService.setProductoEditar(producto);
    this.router.navigate(['/admin/form-producto']);
  }

  nuevoProducto() {
    this.productosService.setProductoEditar(null);
    this.router.navigate(['/admin/form-producto']);
  }

  eliminarProducto(producto_id: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de eliminar el producto?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.productosService.eliminarProducto(producto_id).subscribe({
          next: () => {
            this.obtenerProductos();
            this.toastService.add({ severity: 'success', summary: 'Producto eliminado' });
          },
          error: () => {
            this.toastService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar. Si el producto ya se vendió, podés ponerlo Inactivo', life: 6000 });
          }
        })
      }
    });
  }
}
