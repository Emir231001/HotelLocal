import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../../api/api';
import { buscarPorQr } from '../../api/fn/habitacion-controller/buscar-por-qr';
import { listarServiciosActivos } from '../../api/fn/servicio-controller/listar-servicios-activos';
import { Habitacion } from '../../api/models/habitacion';
import { Servicio } from '../../api/models/servicio';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  codigoQr = '';
  habitacion = signal<Habitacion | null>(null);
  servicios = signal<Servicio[]>([]);
  error = signal('');

  constructor(private route: ActivatedRoute, private api: Api) {}

  async ngOnInit() {
    this.codigoQr = this.route.snapshot.paramMap.get('codigoQr')!;

    try {
      // 1. Busca la habitación del QR
      this.habitacion.set(await this.api.invoke(buscarPorQr, { codigoQr: this.codigoQr }));
      // 2. Carga los servicios que el hotel tiene activos
      this.servicios.set(await this.api.invoke(listarServiciosActivos, {}));
    } catch (e) {
      console.error('Error al cargar el inicio:', e);
      this.error.set('Código QR no válido');
    }
  }

  // Según el tipo del servicio, decide a qué pantalla lleva la tarjeta
  ruta(servicio: Servicio): any[] {
    if (servicio.tipo === 'PEDIDO') {
      return ['/pedir', this.codigoQr, servicio.id];
    }
    if (servicio.tipo === 'RESERVA') {
      return ['/reservar', this.codigoQr];
    }
    return ['/solicitar', this.codigoQr, servicio.id];
  }
}