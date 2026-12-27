import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Api } from '../../../api/api';
import { listarSolicitudes } from '../../../api/fn/solicitud-controller/listar-solicitudes';
import { atenderSolicitud } from '../../../api/fn/solicitud-controller/atender-solicitud';
import { SolicitudResponse } from '../../../api/models/solicitud-response';
import { URL_FOTOS } from '../../../shared/urls';

@Component({
  selector: 'app-solicitud-admin',
  imports: [DatePipe],
  templateUrl: './solicitud-admin.html',
  styleUrl: './solicitud-admin.css'
})
export class SolicitudAdmin implements OnInit {

  solicitudes = signal<SolicitudResponse[]>([]);
  error = signal('');
  urlFotos = URL_FOTOS;

  constructor(private api: Api) {}

  async ngOnInit() {
    await this.cargar();
  }

  async cargar() {
    this.error.set('');
    try {
      this.solicitudes.set(await this.api.invoke(listarSolicitudes, {}));
    } catch {
      this.error.set('No se pudieron cargar las solicitudes');
    }
  }

  // El personal marca la solicitud como atendida
  async atender(id: number) {
    try {
      await this.api.invoke(atenderSolicitud, { id });
      await this.cargar();
    } catch {
      this.error.set('No se pudo marcar la solicitud como atendida');
    }
  }
}