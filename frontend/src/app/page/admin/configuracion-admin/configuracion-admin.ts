import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../../api/api';
import { obtenerConfiguracion } from '../../../api/fn/configuracion-controller/obtener-configuracion';
import { guardarConfiguracion } from '../../../api/fn/configuracion-controller/guardar-configuracion';
import { HotelConfigService } from '../../../shared/hotel-config.service';

@Component({
  selector: 'app-configuracion-admin',
  imports: [FormsModule],
  templateUrl: './configuracion-admin.html',
  styleUrl: './configuracion-admin.css'
})
export class ConfiguracionAdmin implements OnInit {

  nombre = signal('');
  telefono = signal('');
  informacion = signal('');

  mensaje = signal('');
  error = signal('');

  constructor(private api: Api, private hotelConfig: HotelConfigService) {}

  async ngOnInit() {
    try {
      const config = await this.api.invoke(obtenerConfiguracion, {});
      this.nombre.set(config.nombre ?? '');
      this.telefono.set(config.telefono ?? '');
      this.informacion.set(config.informacion ?? '');
    } catch {
      this.error.set('No se pudo cargar la configuración');
    }
  }

  async guardar() {
    this.mensaje.set('');
    this.error.set('');

    if (!this.nombre().trim()) {
      this.error.set('Escribe el nombre del hotel');
      return;
    }

    try {
      await this.api.invoke(guardarConfiguracion, {
        body: {
          nombre: this.nombre().trim(),
          telefono: this.telefono().trim(),
          informacion: this.informacion()
        }
      });
      this.hotelConfig.actualizarNombre(this.nombre());
      this.mensaje.set('Configuración guardada correctamente.');
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo guardar');
    }
  }
}