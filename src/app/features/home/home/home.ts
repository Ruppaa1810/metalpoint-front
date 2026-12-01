import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageService } from 'primeng/api';
import { finalize } from 'rxjs';
import { CatalogoService } from '../../catalogo/catalogo.service';
import { CategoriasService } from '../../admin/categorias/categorias.service';
import { CarritoService } from '../../../core/services/carrito.service';
import { Categoria } from '../../../core/models/categoria.model';
import { Producto } from '../../../core/models/producto.model';
import { ProductoCard } from '../../../shared/components/producto-card/producto-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ButtonModule, SkeletonModule, ProductoCard],
  templateUrl: './home.html',
  styles: ``,
})
export class Home {
  private catalogoService = inject(CatalogoService);
  private categoriasService = inject(CategoriasService);
  private carritoService = inject(CarritoService);
  private toastService = inject(MessageService);

  protected categorias = signal<Categoria[]>([]);
  protected destacados = signal<Producto[]>([]);
  protected cargando = signal<boolean>(false);
  protected huboError = signal<boolean>(false);

  ngOnInit() {
    this.obtenerDatos();
  }

  obtenerDatos() {
    this.huboError.set(false);
    this.obtenerCategorias();
    this.obtenerDestacados();
  }

  obtenerCategorias() {
    this.categoriasService.obtenerCategorias().subscribe({
      next: (data: Categoria[]) => {
        // Solo las categorías principales
        this.categorias.set(data.filter(c => c.categoria_padre_id == null));
      },
      error: () => {
        this.huboError.set(true);
      }
    });
  }

  obtenerDestacados() {
    this.cargando.set(true);

    this.catalogoService.obtenerProductos({ solo_disponibles: 1 }).pipe(
      finalize(() => { this.cargando.set(false) })
    ).subscribe({
      next: (data: Producto[]) => {
        // Los primeros 4 productos disponibles
        this.destacados.set(data.slice(0, 4));
      },
      error: () => {
        this.huboError.set(true);
      }
    });
  }

  /**
   * Método que se ejecuta cuando el hijo (ProductoCard) emite el evento agregarCarrito
   */
  sumarAlCarrito(producto: Producto) {
    const error = this.carritoService.agregar(producto);

    if (error) {
      this.toastService.add({ severity: 'warn', summary: error, life: 3000 });
    } else {
      this.toastService.add({ severity: 'success', summary: 'Producto añadido', detail: producto.nombre, life: 3000 });
    }
  }
}
