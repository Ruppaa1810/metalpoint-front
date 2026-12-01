import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { debounceTime } from 'rxjs';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { Usuario } from '../../../../core/models/usuario.model';
import { UsuariosService } from '../usuarios.service';

@Component({
  selector: 'app-lista-usuarios',
  imports: [DatePipe, ReactiveFormsModule, TableModule, TagModule, InputTextModule, ButtonModule, DialogModule, PageHeader],
  templateUrl: './lista-usuarios.html',
  styles: ``,
})
export class ListaUsuarios {
  private fb = inject(FormBuilder);
  private usuariosService = inject(UsuariosService);
  private toastService = inject(MessageService);
  private route = inject(ActivatedRoute);

  protected usuarios = signal<Usuario[]>([]);

  // El usuario que se está modificando en el diálogo
  protected usuarioEditar = signal<Usuario | null>(null);
  protected verDialogo = signal<boolean>(false);

  formFiltros = this.fb.group({
    busqueda: [''],
  });

  formUsuario = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)]],
    email: ['', [Validators.required, Validators.email]],
    direccion: ['', [Validators.minLength(5), Validators.maxLength(255)]],
  });

  ngOnInit() {
    // Si viene de la búsqueda del dashboard con ?q=, arranco con ese filtro puesto
    const busqueda = this.route.snapshot.queryParamMap.get('q');
    if (busqueda) {
      this.formFiltros.patchValue({ busqueda: busqueda });
    }

    this.obtenerUsuarios();

    // Cada vez que escriben en el buscador vuelvo a pedir los usuarios (como en Pedidos)
    this.formFiltros.valueChanges.pipe(debounceTime(400)).subscribe(() => {
      this.obtenerUsuarios();
    });
  }

  obtenerUsuarios() {
    this.usuariosService.obtenerUsuarios(this.formFiltros.value.busqueda ?? '').subscribe({
      next: (data) => {
        this.usuarios.set(data);
      },
      error: () => {
        this.toastService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los usuarios' });
      }
    });
  }

  esAdministrador(usuario: Usuario): boolean {
    return usuario.roles?.some(rol => rol.name === 'Administrador') ?? false;
  }

  editarUsuario(usuario: Usuario) {
    this.usuarioEditar.set(usuario);
    this.formUsuario.reset({ name: usuario.name, email: usuario.email, direccion: usuario.direccion ?? '' });
    this.verDialogo.set(true);
  }

  guardarUsuario() {
    if (this.formUsuario.invalid) {
      this.formUsuario.markAllAsTouched();
      return;
    }

    const usuario = {
      name: this.formUsuario.value.name,
      email: this.formUsuario.value.email,
      direccion: this.formUsuario.value.direccion?.trim() || null,
    };

    this.usuariosService.actualizarUsuario(usuario, this.usuarioEditar()!.id).subscribe({
      next: (data) => {
        this.toastService.add({ severity: 'success', summary: data.message });
        this.verDialogo.set(false);
        this.obtenerUsuarios();
      },
      error: (e: HttpErrorResponse) => {
        const mensaje = e.error?.errors?.email ? 'Ya existe un usuario con ese email' : (e.error?.message ?? 'No se pudo modificar el usuario');
        this.toastService.add({ severity: 'error', summary: 'Error', detail: mensaje });
      }
    });
  }
}
