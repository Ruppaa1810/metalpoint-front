import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { FiltroCategorias } from './filtro-categorias/filtro-categorias';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { CategoriasService } from '../categorias.service';
import { Categoria } from '../../../../core/models/categoria.model';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-lista-categorias',
  imports: [ButtonModule, TableModule, SkeletonModule, TagModule, FiltroCategorias, PageHeader],
  templateUrl: './lista-categorias.html',
  styles: ``,
})
export class ListaCategorias {
  private categoriasService = inject(CategoriasService);
  private router = inject(Router);

  private confirmationService = inject(ConfirmationService);
  private toastService = inject(MessageService);

  protected categorias = signal<Categoria[]>([]);

  // Lo que escribieron en el filtro (componente hijo) y la lista ya filtrada
  protected busqueda = signal<string>('');
  protected categoriasFiltradas = computed(() =>
    this.categorias().filter(categoria => categoria.nombre.toLowerCase().includes(this.busqueda().toLowerCase()))
  );

  // Primera fila que muestra la tabla (para volver a la página 1 al filtrar)
  protected first = signal<number>(0);

  ngOnInit() {
    this.obtenerCategorias();
  }

  /**
   * Se ejecuta cuando el hijo (el filtro) emite el evento filtrar
   */
  filtrar(busqueda: string) {
    this.busqueda.set(busqueda);
    this.first.set(0);
  }

  obtenerCategorias() {
    this.categoriasService.obtenerCategorias().subscribe({
      next: (data) => {
        this.categorias.set(data);
      },
      error: () => {
        this.toastService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las categorías' });
      }
    })
  }

  editarCategoria(categoria: Categoria) {
    this.categoriasService.setCategoriaEditar(categoria);
    this.router.navigate(['/admin/form-categoria']);
  }

  nuevaCategoria() {
    this.categoriasService.setCategoriaEditar(null);
    this.router.navigate(['/admin/form-categoria']);
  }

  eliminarCategoria(categoria_id: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de eliminar la categoria?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.categoriasService.eliminarCategoria(categoria_id).subscribe({
          next: () => {
            this.obtenerCategorias();
            this.toastService.add({ severity: 'success', summary: 'Categoria eliminada' });
          },
          error: () => {
            this.toastService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar la categoría' });
          }
        })
      }
    });
  }
}