import { Component, ElementRef, OnInit, ViewChild, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../../api/api';
import { listar } from '../../../api/fn/producto-controller/listar';
import { guardar } from '../../../api/fn/producto-controller/guardar';
import { eliminar } from '../../../api/fn/producto-controller/eliminar';
import { listarTodosLosServicios } from '../../../api/fn/servicio-controller/listar-todos-los-servicios';
import { Producto } from '../../../api/models/producto';
import { Servicio } from '../../../api/models/servicio';
import { ArchivoService } from '../../../shared/archivo-service';
import { URL_FOTOS } from '../../../shared/urls';

@Component({
  selector: 'app-producto-admin',
  imports: [FormsModule],
  templateUrl: './producto-admin.html',
  styleUrl: './producto-admin.css'
})
export class ProductoAdmin implements OnInit {

  productos = signal<Producto[]>([]);
  servicios = signal<Servicio[]>([]);
  error = signal('');
  urlFotos = URL_FOTOS;

  // Datos del formulario para un producto nuevo
  nombre = '';
  precio = 0;
  servicioId = 0;
  archivoFoto: File | null = null;

  @ViewChild('inputFoto') inputFoto!: ElementRef<HTMLInputElement>;

  constructor(private api: Api, private archivoService: ArchivoService) {}

  async ngOnInit() {
    await this.cargar();
  }

  async cargar() {
    try {
      this.productos.set(await this.api.invoke(listar, {}));

      // Solo los servicios de tipo PEDIDO tienen carta de productos
      const todos = await this.api.invoke(listarTodosLosServicios, {});
      this.servicios.set(todos.filter(s => s.tipo === 'PEDIDO'));
    } catch {
      this.error.set('No se pudieron cargar los productos');
    }
  }

  elegirFoto(event: Event) {
    const input = event.target as HTMLInputElement;
    this.archivoFoto = input.files?.[0] ?? null;
  }

  // Crea un producto nuevo; si eligió foto, la sube primero
  async agregar() {
    this.error.set('');
    if (!this.nombre || this.precio <= 0 || !this.servicioId) {
      this.error.set('Escribe un nombre, un precio mayor a 0 y elige un servicio');
      return;
    }
    try {
      let foto: string | undefined;
      if (this.archivoFoto) {
        foto = await this.archivoService.subir(this.archivoFoto);
      }

      await this.api.invoke(guardar, {
        body: {
          nombre: this.nombre,
          precio: this.precio,
          disponible: true,
          foto: foto,
          servicio: { id: Number(this.servicioId) }
        }
      });

      this.nombre = '';
      this.precio = 0;
      this.archivoFoto = null;
      this.inputFoto.nativeElement.value = '';
      await this.cargar();
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo guardar el producto');
    }
  }

  async cambiarFoto(producto: Producto, event: Event) {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];
    if (!archivo) {
      return;
    }
    this.error.set('');
    try {
      const foto = await this.archivoService.subir(archivo);
      await this.api.invoke(guardar, { body: { ...producto, foto: foto } });
      await this.cargar();
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo cambiar la foto');
    }
    input.value = '';
  }

  async cambiarDisponible(producto: Producto) {
    try {
      await this.api.invoke(guardar, {
        body: { ...producto, disponible: !producto.disponible }
      });
      await this.cargar();
    } catch {
      this.error.set('No se pudo actualizar el producto');
    }
  }

  async borrar(id: number) {
    try {
      await this.api.invoke(eliminar, { id });
      await this.cargar();
    } catch {
      this.error.set('No se pudo eliminar. Si ya fue pedido, desactívalo.');
    }
  }
}