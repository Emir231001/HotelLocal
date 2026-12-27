import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../../api/api';
import { listarTodosLosServicios } from '../../../api/fn/servicio-controller/listar-todos-los-servicios';
import { guardarServicio } from '../../../api/fn/servicio-controller/guardar-servicio';
import { eliminarServicio } from '../../../api/fn/servicio-controller/eliminar-servicio';
import { Servicio } from '../../../api/models/servicio';

@Component({
  selector: 'app-servicio-admin',
  imports: [FormsModule],
  templateUrl: './servicio-admin.html',
  styleUrl: './servicio-admin.css'
})
export class ServicioAdmin implements OnInit {

  servicios = signal<Servicio[]>([]);
  error = signal('');

  // Datos del formulario para un servicio nuevo
  nombre = '';
  descripcion = '';
  icono = '';
  tipo = 'PEDIDO';
  iconos = ['🍽️', '🥐', '☕', '🍷', '📅', '🛎️', '🧹', '🧺', '💆', '🏊',
            '🏋️', '🚕', '🅿️', '🛁', '🧖', '🎟️'];
            
  elegirIcono(icono: string) {
    this.icono = icono;
  }
  constructor(private api: Api) {}

  async ngOnInit() {
    await this.cargar();
  }

  async cargar() {
    try {
      this.servicios.set(await this.api.invoke(listarTodosLosServicios, {}));
    } catch {
      this.error.set('No se pudieron cargar los servicios');
    }
  }

  // Crea un servicio nuevo (activo por defecto)
  async agregar() {
    this.error.set('');
    if (!this.nombre) {
      this.error.set('Escribe el nombre del servicio');
      return;
    }
    try {
      await this.api.invoke(guardarServicio, {
        body: {
          nombre: this.nombre,
          descripcion: this.descripcion,
          icono: this.icono,
          tipo: this.tipo,
          activo: true
        }
      });
      this.nombre = '';
      this.descripcion = '';
      this.icono = '';
      await this.cargar();
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo guardar el servicio');
    }
  }

  // Activa o desactiva: si está desactivado, el huésped no lo ve
  async cambiarActivo(servicio: Servicio) {
    try {
      await this.api.invoke(guardarServicio, {
        body: { ...servicio, activo: !servicio.activo }
      });
      await this.cargar();
    } catch {
      this.error.set('No se pudo actualizar el servicio');
    }
  }

  async borrar(id: number) {
    try {
      await this.api.invoke(eliminarServicio, { id });
      await this.cargar();
    } catch {
      this.error.set('No se pudo eliminar. Si tiene productos o solicitudes, desactívalo.');
    }
  }
}