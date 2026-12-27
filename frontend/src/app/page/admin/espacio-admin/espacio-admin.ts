import { Component, ElementRef, OnInit, ViewChild, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../../api/api';
import { listar1 } from '../../../api/fn/espacio-controller/listar-1';
import { guardar1 } from '../../../api/fn/espacio-controller/guardar-1';
import { eliminar1 } from '../../../api/fn/espacio-controller/eliminar-1';
import { Espacio } from '../../../api/models/espacio';
import { ArchivoService } from '../../../shared/archivo-service';
import { URL_FOTOS } from '../../../shared/urls';

@Component({
  selector: 'app-espacio-admin',
  imports: [FormsModule],
  templateUrl: './espacio-admin.html',
  styleUrl: './espacio-admin.css'
})
export class EspacioAdmin implements OnInit {

  espacios = signal<Espacio[]>([]);
  error = signal('');
  urlFotos = URL_FOTOS;

  nombre = '';
  capacidad = 0;
  archivoFoto: File | null = null;

  @ViewChild('inputFoto') inputFoto!: ElementRef<HTMLInputElement>;

  constructor(private api: Api, private archivoService: ArchivoService) {}

  async ngOnInit() {
    await this.cargar();
  }

  async cargar() {
    try {
      this.espacios.set(await this.api.invoke(listar1, {}));
    } catch {
      this.error.set('No se pudieron cargar los espacios');
    }
  }

  elegirFoto(event: Event) {
    const input = event.target as HTMLInputElement;
    this.archivoFoto = input.files?.[0] ?? null;
  }

  async agregar() {
    this.error.set('');
    if (!this.nombre || this.capacidad <= 0) {
      this.error.set('Escribe un nombre y una capacidad mayor a 0');
      return;
    }
    try {
      let foto: string | undefined;
      if (this.archivoFoto) {
        foto = await this.archivoService.subir(this.archivoFoto);
      }

      await this.api.invoke(guardar1, {
        body: { nombre: this.nombre, capacidad: this.capacidad, foto: foto }
      });

      this.nombre = '';
      this.capacidad = 0;
      this.archivoFoto = null;
      this.inputFoto.nativeElement.value = '';
      await this.cargar();
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo guardar el espacio');
    }
  }

  async cambiarFoto(espacio: Espacio, event: Event) {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];
    if (!archivo) {
      return;
    }
    this.error.set('');
    try {
      const foto = await this.archivoService.subir(archivo);
      await this.api.invoke(guardar1, { body: { ...espacio, foto: foto } });
      await this.cargar();
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo cambiar la foto');
    }
    input.value = '';
  }

  async borrar(id: number) {
    try {
      await this.api.invoke(eliminar1, { id });
      await this.cargar();
    } catch {
      this.error.set('No se pudo eliminar. Puede tener reservas registradas.');
    }
  }
}