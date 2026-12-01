import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Usuario } from '../models/usuario.model';

@Injectable({
  providedIn: 'root',
})
export class PerfilService {
  private httpClient = inject(HttpClient);

  private apiURL = `${environment.apiURL}`;

  // La API sabe quién soy por el token que agrega el interceptor
  obtenerPerfil() {
    return this.httpClient.get<Usuario>(`${this.apiURL}user`);
  }

  actualizarPerfil(direccion: string | null) {
    return this.httpClient.put<any>(`${this.apiURL}perfil`, { direccion });
  }
}
