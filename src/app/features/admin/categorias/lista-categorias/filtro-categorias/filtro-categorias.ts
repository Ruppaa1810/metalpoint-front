import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabel } from 'primeng/floatlabel';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-filtro-categorias',
  imports: [InputTextModule, FloatLabel, IconFieldModule, InputIconModule, ButtonModule, ReactiveFormsModule],
  templateUrl: './filtro-categorias.html',
  styles: ``,
})
export class FiltroCategorias {
  private fb = inject(FormBuilder);

  // OUTPUT: le avisa a la lista (componente padre) qué escribieron en el buscador
  filtrar = output<string>();

  formFiltro = this.fb.group({
    busqueda: [''],
  });

  ngOnInit() {
    this.formFiltro.valueChanges.subscribe(filtro => {
      this.filtrar.emit(filtro.busqueda ?? '');
    });
  }
}
