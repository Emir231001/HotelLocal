
import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import QRCode from 'qrcode';

import { Api } from '../../../api/api';
import { obtenerResumen } from '../../../api/fn/dashboard-controller/obtener-resumen';
import { listar2 } from '../../../api/fn/habitacion-controller/listar-2';
import { listarTodos } from '../../../api/fn/pedido-controller/listar-todos';
import { listarTodas } from '../../../api/fn/reserva-controller/listar-todas';
import { listarSolicitudes } from '../../../api/fn/solicitud-controller/listar-solicitudes';

import { DashboardResponse } from '../../../api/models/dashboard-response';
import { Habitacion } from '../../../api/models/habitacion';
import { PedidoResponse } from '../../../api/models/pedido-response';
import { ReservaResponse } from '../../../api/models/reserva-response';
import { SolicitudResponse } from '../../../api/models/solicitud-response';

import { HotelConfigService } from '../../../shared/hotel-config.service';
import { cambiarEstado } from '../../../api/fn/pedido-controller/cambiar-estado';
import { confirmar } from '../../../api/fn/reserva-controller/confirmar';
import { atenderSolicitud } from '../../../api/fn/solicitud-controller/atender-solicitud';
import { API_URL, URL_FOTOS } from '../../../shared/urls';

@Component({
  selector: 'app-admin',
  imports: [FormsModule, DatePipe],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin implements OnInit, OnDestroy {

  resumen = signal<DashboardResponse | null>(null);
  habitaciones = signal<Habitacion[]>([]);
  pedidos = signal<PedidoResponse[]>([]);
  reservas = signal<ReservaResponse[]>([]);
  solicitudes = signal<SolicitudResponse[]>([]);

  // Fechas editables en el modal para check-in / estancia
  fechaIngresoInput = signal('');
  fechaSalidaInput = signal('');
  nombreHuespedInput = signal('');
  dniInput = signal('');

  filtro = signal<'TODAS' | 'OCUPADA' | 'DISPONIBLE' | 'PENDIENTES'>('TODAS');
  nuevoNumero = signal('');
  error = signal('');
  urlFotos = URL_FOTOS;

  // Modal de habitación seleccionada y vista previa de su QR propio
  seleccionada = signal<Habitacion | null>(null);
  qrImagen = signal('');

  // IP de tu PC en la red Wi-Fi para que el celular abra el QR
  urlBaseQr = signal(localStorage.getItem('urlBaseQr') || window.location.origin);

  private intervalo: any;

  constructor(
    private api: Api,
    private http: HttpClient,
    private hotelConfig: HotelConfigService
  ) {}

  // Lee el rol de la sesión actual para mostrar funciones solo a ADMIN
  get esAdmin(): boolean {
    const guardado = sessionStorage.getItem('usuario');
    if (!guardado) return false;
    try {
      return JSON.parse(guardado).rol === 'ADMIN';
    } catch {
      return false;
    }
  }

  async ngOnInit() {
    await this.cargarTodo();

    // Refresca cada 8 segundos para detectar pedidos o solicitudes nuevas
    this.intervalo = setInterval(() => this.cargarTodo(), 8000);
  }

  ngOnDestroy() {
    if (this.intervalo) clearInterval(this.intervalo);
  }

  async cargarTodo() {
    try {
      const [resumen, habs, peds, resvs, sols] = await Promise.all([
        this.api.invoke(obtenerResumen, {}),
        this.api.invoke(listar2, {}),
        this.api.invoke(listarTodos, {}),
        this.api.invoke(listarTodas, {}),
        this.api.invoke(listarSolicitudes, {})
      ]);

      this.resumen.set(resumen);
      this.habitaciones.set(habs);
      this.pedidos.set(peds);
      this.reservas.set(resvs);
      this.solicitudes.set(sols);

      if (this.seleccionada()) {
        const actualizada = habs.find(
          h => h.id === this.seleccionada()!.id
        ) ?? null;

        this.seleccionada.set(actualizada);
      }

    } catch {
      this.error.set('No se pudo actualizar el panel');
    }
  }

  // --- Alertas por número de habitación ---

  pedidosActivos(numero: string) {
    return this.pedidos().filter(
      p => p.habitacion === numero && p.estado !== 'ENTREGADO'
    );
  }

  solicitudesPendientes(numero: string) {
    return this.solicitudes().filter(
      s => s.habitacion === numero && s.estado === 'PENDIENTE'
    );
  }

  reservasActivas(numero: string) {
    return this.reservas().filter(
      r => r.habitacion === numero && r.estado !== 'CANCELADA'
    );
  }

  tienePendientes(numero: string): boolean {
    return this.pedidosActivos(numero).length > 0 ||
           this.solicitudesPendientes(numero).length > 0;
  }

  habitacionesFiltradas(): Habitacion[] {
    const f = this.filtro();

    return this.habitaciones().filter(h => {
      if (f === 'PENDIENTES') {
        return this.tienePendientes(h.numero!);
      }

      if (f === 'OCUPADA' || f === 'DISPONIBLE') {
        return h.estado === f;
      }

      return true;
    });
  }

  // --- Gestión de habitaciones ---

  async agregarHabitacion() {
    this.error.set('');
    const limpio = this.nuevoNumero().trim().replace(/^hab\.?\s*/i, '');
    if (!limpio) return;
    try {
      await firstValueFrom(
        this.http.post(`${API_URL}/api/habitaciones`, { numero: limpio })
      );
      this.nuevoNumero.set('');
      await this.cargarTodo();
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo agregar la habitación');
    }
  }

  // Devuelve YYYY-MM-DD en hora local
  private hoyIso(): string {
    const ahora = new Date();

    const y = ahora.getFullYear();
    const m = String(ahora.getMonth() + 1).padStart(2, '0');
    const d = String(ahora.getDate()).padStart(2, '0');

    return `${y}-${m}-${d}`;
  }

  // Devuelve la fecha de mañana en hora local
  private mananaIso(): string {
    const manana = new Date();

    manana.setDate(manana.getDate() + 1);

    const y = manana.getFullYear();
    const m = String(manana.getMonth() + 1).padStart(2, '0');
    const d = String(manana.getDate()).padStart(2, '0');

    return `${y}-${m}-${d}`;
  }

  // Comprueba si una habitación ocupada tiene salida hoy
  saleHoy(h: Habitacion): boolean {
    return h.estado === 'OCUPADA' &&
           !!h.fechaSalida &&
           h.fechaSalida === this.hoyIso();
  }

  // Cambiar estado de habitación y guardar fechas de estancia
  async cambiarEstado(habitacion: Habitacion, estado: string) {
    this.error.set('');

    try {
      let query = `estado=${estado}`;

      if (estado === 'OCUPADA') {
        const ing = this.fechaIngresoInput() || habitacion.fechaIngreso || this.hoyIso();
        const sal = this.fechaSalidaInput() || habitacion.fechaSalida || this.mananaIso();
        const nombre = encodeURIComponent(this.nombreHuespedInput().trim());
        const dni = encodeURIComponent(this.dniInput().trim());

        query += `&fechaIngreso=${ing}&fechaSalida=${sal}&nombreHuesped=${nombre}&dni=${dni}`;
      }

      await firstValueFrom(
        this.http.put(
          `${API_URL}/api/habitaciones/${habitacion.id}/estado?${query}`,
          {}
        )
      );

      this.nombreHuespedInput.set('');
      this.dniInput.set('');
      await this.cargarTodo();

    } catch (e: any) {
      this.error.set(
        e.error?.mensaje ?? e.error?.message ?? 'No se pudo cambiar el estado'
      );
    }
  }

  // --- Atención directa desde el modal de la habitación ---

  async cambiarEstadoPedido(id: number, estado: string) {
    try {
      await this.api.invoke(cambiarEstado, { id, estado });
      await this.cargarTodo();

    } catch {
      this.error.set('No se pudo actualizar el pedido');
    }
  }

  async confirmarUnaReserva(id: number) {
    try {
      await this.api.invoke(confirmar, { id });
      await this.cargarTodo();

    } catch {
      this.error.set('No se pudo confirmar la reserva');
    }
  }

  async atenderUnaSolicitud(id: number) {
    try {
      await this.api.invoke(atenderSolicitud, { id });
      await this.cargarTodo();

    } catch {
      this.error.set('No se pudo marcar la solicitud como atendida');
    }
  }

  // --- Generación de tarjeta QR única por habitación ---

  urlCompletaQr(h: Habitacion): string {
    const base = this.urlBaseQr().replace(/\/+$/, '');

    return `${base}/home/${h.codigoQr}`;
  }

  // Dibuja un PNG con el diseño del hotel, número de habitación y QR
  private async crearTarjetaQr(h: Habitacion): Promise<string> {
    const canvas = document.createElement('canvas');

    canvas.width = 420;
    canvas.height = 530;

    const ctx = canvas.getContext('2d')!;

    // Fondo azul marino y barra inferior coral
    ctx.fillStyle = '#0b1a33';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#e8805f';
    ctx.fillRect(0, canvas.height - 26, canvas.width, 26);

    // Encabezado con nombre del hotel y número de habitación
    ctx.textAlign = 'center';

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';

    ctx.fillText(
      this.hotelConfig.nombreHotel().toUpperCase(),
      canvas.width / 2,
      46
    );

    ctx.fillStyle = '#e8805f';
    ctx.font = 'bold 30px sans-serif';

    ctx.fillText(
      `HABITACIÓN ${h.numero}`,
      canvas.width / 2,
      86
    );

    ctx.fillStyle = '#ffffff';
    ctx.font = '15px sans-serif';

    ctx.fillText(
      'ESCANEA PARA PEDIDOS Y RESERVAS',
      canvas.width / 2,
      118
    );

    // Genera el QR único de esta habitación
    const qrCanvas = document.createElement('canvas');

    await QRCode.toCanvas(
      qrCanvas,
      this.urlCompletaQr(h),
      { width: 300, margin: 2 }
    );

    ctx.drawImage(
      qrCanvas,
      (canvas.width - 300) / 2,
      140
    );

    // Código de referencia debajo del QR
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '14px monospace';

    ctx.fillText(
      h.codigoQr ?? '',
      canvas.width / 2,
      474
    );

    return canvas.toDataURL('image/png');
  }

  // Abrir detalle e inicializar fechas de ingreso y salida
  async abrirDetalle(h: Habitacion) {
    this.error.set('');
    this.seleccionada.set(h);
    this.fechaIngresoInput.set(h.fechaIngreso || this.hoyIso());
    this.fechaSalidaInput.set(h.fechaSalida || this.mananaIso());
    this.nombreHuespedInput.set('');
    this.dniInput.set('');

    await this.generarQr(h);
  }

  cerrarDetalle() {
    this.seleccionada.set(null);
    this.qrImagen.set('');
  }

  async generarQr(h: Habitacion) {
    localStorage.setItem('urlBaseQr', this.urlBaseQr());

    this.qrImagen.set(
      await this.crearTarjetaQr(h)
    );
  }

  // Descarga el PNG de la habitación seleccionada
  descargarQr() {
    const h = this.seleccionada();

    if (!h || !this.qrImagen()) return;

    this.bajarImagen(
      this.qrImagen(),
      `QR-Habitacion-${h.numero}.png`
    );
  }

  // Descarga una tarjeta PNG distinta por cada habitación
  async descargarTodosLosQrs() {
    localStorage.setItem('urlBaseQr', this.urlBaseQr());

    for (const h of this.habitaciones()) {
      const imagen = await this.crearTarjetaQr(h);

      this.bajarImagen(
        imagen,
        `QR-Habitacion-${h.numero}.png`
      );

      // Pausa breve para evitar que Chrome bloquee descargas
      await new Promise(r => setTimeout(r, 250));
    }
  }

  private bajarImagen(dataUrl: string, nombreArchivo: string) {
    const enlace = document.createElement('a');

    enlace.href = dataUrl;
    enlace.download = nombreArchivo;

    enlace.click();
  }
}
