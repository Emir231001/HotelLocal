import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../../api/api';
import { listarTodas } from '../../../api/fn/reserva-controller/listar-todas';
import { listarPorFecha } from '../../../api/fn/reserva-controller/listar-por-fecha';
import { confirmar } from '../../../api/fn/reserva-controller/confirmar';
import { ReservaResponse } from '../../../api/models/reserva-response';

@Component({
  selector: 'app-reserva-admin',
  imports: [FormsModule],
  templateUrl: './reserva-admin.html',
  styleUrl: './reserva-admin.css'
})
export class ReservaAdmin implements OnInit {

  // Vacía = muestra todas las reservas. Con una fecha = filtra ese día
  fecha = '';
  reservas = signal<ReservaResponse[]>([]);
  error = signal('');

  constructor(private api: Api) {}

  async ngOnInit() {
    await this.cargar();
  }

  async cargar() {
    this.error.set('');
    try {
      if (this.fecha) {
        this.reservas.set(await this.api.invoke(listarPorFecha, { fecha: this.fecha }));
      } else {
        this.reservas.set(await this.api.invoke(listarTodas, {}));
      }
    } catch {
      this.error.set('No se pudieron cargar las reservas');
    }
  }

  // Quita el filtro y vuelve a mostrar todas
  async verTodas() {
    this.fecha = '';
    await this.cargar();
  }

  async confirmarReserva(id: number) {
    try {
      await this.api.invoke(confirmar, { id });
      await this.cargar();
    } catch {
      this.error.set('No se pudo confirmar la reserva');
    }
  }
}