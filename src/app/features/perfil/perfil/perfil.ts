import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { SkeletonModule } from 'primeng/skeleton';
import { TagModule } from 'primeng/tag';
import { TextareaModule } from 'primeng/textarea';
import { MessageService } from 'primeng/api';
import { finalize } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { PerfilService } from '../../../core/services/perfil.service';
import { Usuario } from '../../../core/models/usuario.model';

@Component({
  selector: 'app-perfil',
  imports: [RouterLink, ReactiveFormsModule, ButtonModule, DividerModule, SkeletonModule, TagModule, TextareaModule],
  templateUrl: './perfil.html',
  styles: ``,
})
export class Perfil {
  private fb = inject(FormBuilder);
  private perfilService = inject(PerfilService);
  private authService = inject(AuthService);
  private toastService = inject(MessageService);

  protected usuario = signal<Usuario | null>(null);
  protected rol = this.authService.getRole();
  protected isLoading = signal(false);

  formPerfil = this.fb.group({
    direccion: ['', [Validators.minLength(5), Validators.maxLength(255)]],
  });

  ngOnInit() {
    this.obtenerPerfil();
  }

  obtenerPerfil() {
    this.perfilService.obtenerPerfil().subscribe({
      next: (data) => {
        this.usuario.set(data);
        this.formPerfil.patchValue({ direccion: data.direccion ?? '' });
      },
      error: () => {
        this.toastService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar tu perfil' });
      }
    });
  }

  guardarPerfil() {
    if (this.formPerfil.invalid) {
      this.formPerfil.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);

    // Si la dejó vacía mando null, así se borra la dirección guardada
    this.perfilService.actualizarPerfil(this.formPerfil.value.direccion?.trim() || null).pipe(
      finalize(() => { this.isLoading.set(false) })
    ).subscribe({
      next: (data) => {
        this.usuario.set(data.data);
        this.toastService.add({ severity: 'success', summary: data.message });
      },
      error: () => {
        this.toastService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo guardar tu perfil' });
      }
    });
  }
}
