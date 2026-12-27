import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Api } from '../../../api/api';
import { listarTodos } from '../../../api/fn/pedido-controller/listar-todos';
import { cambiarEstado } from '../../../api/fn/pedido-controller/cambiar-estado';
import { PedidoResponse } from '../../../api/models/pedido-response';

@Component({
  selector: 'app-pedido-admin',
  imports: [DatePipe],
  templateUrl: './pedido-admin.html',
  styleUrl: './pedido-admin.css'
})
export class PedidoAdmin implements OnInit {

  pedidos = signal<PedidoResponse[]>([]);
  error = signal('');

  constructor(private api: Api) {}

  async ngOnInit() {
    await this.cargar();
  }

  async cargar() {
    try {
      this.pedidos.set(await this.api.invoke(listarTodos, {}));
    } catch {
      this.error.set('No se pudieron cargar los pedidos');
    }
  }

  // Cambia el estado del pedido y vuelve a cargar la lista
  async cambiar(id: number, estado: string) {
    try {
      await this.api.invoke(cambiarEstado, { id, estado });
      await this.cargar();
    } catch {
      this.error.set('No se pudo cambiar el estado');
    }
  }
}