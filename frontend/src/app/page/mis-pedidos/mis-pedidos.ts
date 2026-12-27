import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Api } from '../../api/api';
import { buscarPorQr } from '../../api/fn/habitacion-controller/buscar-por-qr';
import { listarPorHabitacion1 } from '../../api/fn/pedido-controller/listar-por-habitacion-1';
import { Habitacion } from '../../api/models/habitacion';
import { PedidoResponse } from '../../api/models/pedido-response';

@Component({
  selector: 'app-mis-pedidos',
  imports: [RouterLink, DatePipe],
  templateUrl: './mis-pedidos.html',
  styleUrl: './mis-pedidos.css'
})
export class MisPedidos implements OnInit {

  codigoQr = '';
  habitacion = signal<Habitacion | null>(null);
  pedidos = signal<PedidoResponse[]>([]);
  error = signal('');

  constructor(private route: ActivatedRoute, private api: Api) {}

  async ngOnInit() {
    this.codigoQr = this.route.snapshot.paramMap.get('codigoQr')!;
    try {
      // 1. Busca la habitación del QR
      this.habitacion.set(await this.api.invoke(buscarPorQr, { codigoQr: this.codigoQr }));
      // 2. Carga sus pedidos
      await this.cargar();
    } catch {
      this.error.set('No se pudieron cargar tus pedidos');
    }
  }

  // Se llama también desde el botón "Actualizar" para ver el estado nuevo
  async cargar() {
  const id = this.habitacion()?.id;
  if (!id) return;

  const lista = await this.api.invoke(listarPorHabitacion1, { habitacionId: id });
  this.pedidos.set(lista);
}
}