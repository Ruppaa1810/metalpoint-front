import { Component, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabel } from 'primeng/floatlabel';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { Select } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { Categoria } from '../../../../../core/models/categoria.model';

@Component({
  selector: 'app-filtro-productos',
  imports: [InputTextModule, FloatLabel, IconFieldModule, InputIconModule, Select, ButtonModule, ReactiveFormsModule],
  templateUrl: './filtro-productos.html',
  styles: ``,
})
export class FiltroProductos {
  private fb = inject(FormBuilder);

  // INPUT: las categorías las pide la lista (componente padre) y se las pasa al filtro
  categorias = input<Categoria[]>([]);

  // OUTPUT: le avisa a la lista qué filtros eligieron
  filtrar = output<any>();

  // Los mismos textos que devuelve getStatus() en la lista
  protected estado: any[] = [
    { id: 'En Stock', name: 'En stock' },
    { id: 'Stock Bajo', name: 'Stock bajo' },
    { id: 'Agotado', name: 'Agotado' },
  ];

  formFiltro = this.fb.group({
    busqueda: [''],
    categoria: [null as number | null],
    estado: [null as string | null],
  });

  ngOnInit() {
    this.formFiltro.valueChanges.subscribe(filtros => {
      this.filtrar.emit(filtros);
    });
  }

  // true si hay algún filtro cargado (para habilitar el botón Reset)
  hayFiltros(): boolean {
    return Object.values(this.formFiltro.value).some(valor => valor != null && valor !== '');
  }
}
