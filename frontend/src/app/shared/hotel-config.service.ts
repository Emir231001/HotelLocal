import { Injectable, signal } from '@angular/core';
import { Api } from '../api/api';
import { obtenerConfiguracion } from '../api/fn/configuracion-controller/obtener-configuracion';

@Injectable({ providedIn: 'root' })
export class HotelConfigService {
  nombreHotel = signal('Hotel');

  constructor(private api: Api) {}

  async cargar() {
    try {
      const config = await this.api.invoke(obtenerConfiguracion, {});
      this.nombreHotel.set(config.nombre ?? 'Hotel');
    } catch {
      // Mantiene el nombre por defecto
    }
  }

  actualizarNombre(nombre: string) {
    if (nombre.trim()) {
      this.nombreHotel.set(nombre.trim());
    }
  }
}