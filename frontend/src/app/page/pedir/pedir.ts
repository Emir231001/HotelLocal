import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../../api/api';
import { buscarPorQr } from '../../api/fn/habitacion-controller/buscar-por-qr';
import { listarDisponibles } from '../../api/fn/producto-controller/listar-disponibles';
import { listarProductosPorServicio } from '../../api/fn/producto-controller/listar-productos-por-servicio';
import { listarServiciosActivos } from '../../api/fn/servicio-controller/listar-servicios-activos';
import { crear1 } from '../../api/fn/pedido-controller/crear-1';
import { Habitacion } from '../../api/models/habitacion';
import { Producto } from '../../api/models/producto';
import { URL_FOTOS } from '../../shared/urls';

interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

@Component({
  selector: 'app-pedir',
  imports: [RouterLink],
  templateUrl: './pedir.html',
  styleUrl: './pedir.css'
})
export class Pedir implements OnInit {

  codigoQr = '';
  titulo = signal('Carta');
  urlFotos = URL_FOTOS;
  habitacion = signal<Habitacion | null>(null);
  productos = signal<Producto[]>([]);
  carrito = signal<ItemCarrito[]>([]);
  mensaje = signal('');
  error = signal('');

  constructor(private route: ActivatedRoute, private api: Api) {}

  async ngOnInit() {
    this.codigoQr = this.route.snapshot.paramMap.get('codigoQr')!;
    const servicioParam = this.route.snapshot.paramMap.get('servicioId');
    const servicioId = servicioParam ? Number(servicioParam) : 0;

    try {
      this.habitacion.set(await this.api.invoke(buscarPorQr, { codigoQr: this.codigoQr }));

      if (servicioId > 0) {
        const servicios = await this.api.invoke(listarServiciosActivos, {});
        this.titulo.set(servicios.find(s => s.id === servicioId)?.nombre ?? 'Carta');
        this.productos.set(await this.api.invoke(listarProductosPorServicio, { servicioId }));
      } else {
        this.titulo.set('Nuestra carta');
        this.productos.set(await this.api.invoke(listarDisponibles, {}));
      }
    } catch {
      this.error.set('No se pudo cargar la carta');
    }
  }

  agregar(producto: Producto) {
    const lista = this.carrito().map(i =>
      i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i
    );
    if (!lista.some(i => i.producto.id === producto.id)) {
      lista.push({ producto, cantidad: 1 });
    }
    this.carrito.set(lista);
  }

  quitar(item: ItemCarrito) {
    const lista = this.carrito()
      .map(i => (i.producto.id === item.producto.id ? { ...i, cantidad: i.cantidad - 1 } : i))
      .filter(i => i.cantidad > 0);
    this.carrito.set(lista);
  }

  total(): number {
    return this.carrito().reduce((suma, item) => suma + (item.producto.precio ?? 0) * item.cantidad, 0);
  }

  async enviar() {
    this.mensaje.set('');
    this.error.set('');

    if (!this.habitacion()?.id) {
      this.error.set('Habitación no válida');
      return;
    }

    const body = {
      habitacionId: this.habitacion()!.id!,
      items: this.carrito().map(i => ({
        productoId: i.producto.id!,
        cantidad: i.cantidad
      }))
    };

    try {
      await this.api.invoke(crear1, { body });
      this.carrito.set([]);
      this.mensaje.set('¡Pedido enviado! Pronto lo llevaremos a tu habitación.');
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo enviar el pedido');
    }
  }
}