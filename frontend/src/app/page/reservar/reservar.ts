import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Api } from '../../api/api';
import { buscarPorQr } from '../../api/fn/habitacion-controller/buscar-por-qr';
import { listar1 } from '../../api/fn/espacio-controller/listar-1';
import { crear } from '../../api/fn/reserva-controller/crear';
import { Habitacion } from '../../api/models/habitacion';
import { Espacio } from '../../api/models/espacio';
import { URL_FOTOS } from '../../shared/urls';

@Component({
  selector: 'app-reservar',
  imports: [FormsModule, RouterLink],
  templateUrl: './reservar.html',
  styleUrl: './reservar.css'
})
export class Reservar implements OnInit {

  codigoQr = '';
  urlFotos = URL_FOTOS;
  habitacion = signal<Habitacion | null>(null);
  espacios = signal<Espacio[]>([]);
  mensaje = signal('');
  error = signal('');

  // Datos del formulario (se llenan con ngModel)
  espacioId = 0;
  fecha = '';
  horaInicio = '';
  horaFin = '';

  constructor(private route: ActivatedRoute, private api: Api) {}

  async ngOnInit() {
    this.codigoQr = this.route.snapshot.paramMap.get('codigoQr')!;
    try {
      // 1. Busca la habitación del QR y la lista de espacios
      this.habitacion.set(await this.api.invoke(buscarPorQr, { codigoQr: this.codigoQr }));
      this.espacios.set(await this.api.invoke(listar1, {}));
    } catch {
      this.error.set('No se pudo cargar la información');
    }
  }
   // Devuelve el espacio que el huésped eligió en el desplegable
  espacioElegido(): Espacio | undefined {
    return this.espacios().find(e => e.id === Number(this.espacioId));
  }

  // Envía la reserva al backend
  async reservar() {
    this.mensaje.set('');
    this.error.set('');

    if (!this.espacioId || !this.fecha || !this.horaInicio || !this.horaFin) {
      this.error.set('Completa todos los campos');
      return;
    }

    const body = {
      espacioId: Number(this.espacioId),
      habitacionId: this.habitacion()!.id!,
      fecha: this.fecha,
      horaInicio: this.horaInicio,
      horaFin: this.horaFin
    };

    try {
      await this.api.invoke(crear, { body });
      this.mensaje.set('¡Reserva registrada! El personal la confirmará pronto.');
    } catch (e: any) {
      // Aquí llega, por ejemplo, "El espacio ya está reservado en ese horario"
      this.error.set(e.error?.mensaje ?? 'No se pudo crear la reserva');
    }
  }
}