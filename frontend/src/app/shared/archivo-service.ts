import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ApiConfiguration } from '../api/api-configuration';

@Injectable({ providedIn: 'root' })
export class ArchivoService {

  constructor(private http: HttpClient, private config: ApiConfiguration) {}

  // Sube la imagen y devuelve su nombre (ej. "a3f9...c1.jpg")
  async subir(archivo: File): Promise<string> {
    const formData = new FormData();
    formData.append('archivo', archivo);

    const respuesta = await firstValueFrom(
      this.http.post<{ nombre: string }>(this.config.rootUrl + '/api/archivos', formData)
    );
    return respuesta.nombre;
  }
}