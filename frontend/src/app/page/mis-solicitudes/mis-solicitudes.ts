import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Api } from '../../api/api';
import { buscarPorQr } from '../../api/fn/habitacion-controller/buscar-por-qr';
import { listarPorHabitacion1 } from '../../api/fn/pedido-controller/listar-por-habitacion-1';
import { listarPorHabitacion } from '../../api/fn/reserva-controller/listar-por-habitacion';
import { listarSolicitudesPorHabitacion } from '../../api/fn/solicitud-controller/listar-solicitudes-por-habitacion';
import { Habitacion } from '../../api/models/habitacion';
import { PedidoResponse } from '../../api/models/pedido-response';
import { ReservaResponse } from '../../api/models/reserva-response';
import { SolicitudResponse } from '../../api/models/solicitud-response';

@Component({
  selector: 'app-mis-solicitudes',
  imports: [RouterLink, DatePipe],
  templateUrl: './mis-solicitudes.html',
  styleUrl: './mis-solicitudes.css'
})
export class MisSolicitudes implements OnInit {

  codigoQr = '';
  habitacion = signal<Habitacion | null>(null);
  pedidos = signal<PedidoResponse[]>([]);
  reservas = signal<ReservaResponse[]>([]);
  solicitudes = signal<SolicitudResponse[]>([]);
  error = signal('');

  constructor(private route: ActivatedRoute, private api: Api) {}

  async ngOnInit() {
    this.codigoQr = this.route.snapshot.paramMap.get('codigoQr')!;
    try {
      this.habitacion.set(await this.api.invoke(buscarPorQr, { codigoQr: this.codigoQr }));
      await this.cargar();
    } catch {
      this.error.set('No se pudieron cargar tus solicitudes');
    }
  }

  // Trae los pedidos, las reservas y las solicitudes de la habitación
  async cargar() {
    const id = this.habitacion()?.id;
    if (!id) return;

    const [listaPedidos, listaReservas, listaSolicitudes] = await Promise.all([
      this.api.invoke(listarPorHabitacion1, { habitacionId: id }),
      this.api.invoke(listarPorHabitacion, { habitacionId: id }),
      this.api.invoke(listarSolicitudesPorHabitacion, { habitacionId: id })
    ]);

    this.pedidos.set(listaPedidos);
    this.reservas.set(listaReservas);
    this.solicitudes.set(listaSolicitudes);
  }
}