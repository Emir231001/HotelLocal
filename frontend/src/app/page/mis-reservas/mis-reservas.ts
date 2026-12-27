import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../../api/api';
import { buscarPorQr } from '../../api/fn/habitacion-controller/buscar-por-qr';
import { listarPorHabitacion } from '../../api/fn/reserva-controller/listar-por-habitacion';
import { Habitacion } from '../../api/models/habitacion';
import { ReservaResponse } from '../../api/models/reserva-response';

@Component({
  selector: 'app-mis-reservas',
  imports: [RouterLink],
  templateUrl: './mis-reservas.html',
  styleUrl: './mis-reservas.css'
})
export class MisReservas implements OnInit {

  codigoQr = '';
  habitacion = signal<Habitacion | null>(null);
  reservas = signal<ReservaResponse[]>([]);
  error = signal('');

  constructor(private route: ActivatedRoute, private api: Api) {}

  async ngOnInit() {
    this.codigoQr = this.route.snapshot.paramMap.get('codigoQr')!;
    try {
      this.habitacion.set(await this.api.invoke(buscarPorQr, { codigoQr: this.codigoQr }));
      await this.cargar();
    } catch {
      this.error.set('No se pudieron cargar tus reservas');
    }
  }

  async cargar() {
    const lista = await this.api.invoke(listarPorHabitacion, {
      habitacionId: this.habitacion()!.id!
    });
    this.reservas.set(lista);
    const id = this.habitacion()?.id;
      if (!id) return;
  }
}