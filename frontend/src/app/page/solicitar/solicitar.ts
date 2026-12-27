import { Component, ElementRef, OnInit, ViewChild, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Api } from '../../api/api';
import { buscarPorQr } from '../../api/fn/habitacion-controller/buscar-por-qr';
import { listarServiciosActivos } from '../../api/fn/servicio-controller/listar-servicios-activos';
import { crearSolicitud } from '../../api/fn/solicitud-controller/crear-solicitud';
import { Habitacion } from '../../api/models/habitacion';
import { Servicio } from '../../api/models/servicio';
import { ArchivoService } from '../../shared/archivo-service';

@Component({
  selector: 'app-solicitar',
  imports: [FormsModule, RouterLink],
  templateUrl: './solicitar.html',
  styleUrl: './solicitar.css'
})
export class Solicitar implements OnInit {

  codigoQr = '';
  servicioId = 0;
  habitacion = signal<Habitacion | null>(null);
  servicio = signal<Servicio | null>(null);
  nota = '';
  mensaje = signal('');
  error = signal('');

  // Foto que el huésped quiere adjuntar
  archivoFoto: File | null = null;
  vistaPrevia = signal('');

  // Referencia al selector de archivo, para limpiarlo después
  @ViewChild('inputFoto') inputFoto!: ElementRef<HTMLInputElement>;

  constructor(
    private route: ActivatedRoute,
    private api: Api,
    private archivoService: ArchivoService
  ) {}

  async ngOnInit() {
    this.codigoQr = this.route.snapshot.paramMap.get('codigoQr')!;
    this.servicioId = Number(this.route.snapshot.paramMap.get('servicioId'));

    try {
      this.habitacion.set(await this.api.invoke(buscarPorQr, { codigoQr: this.codigoQr }));

      // Busca el servicio para mostrar su nombre y su icono
      const servicios = await this.api.invoke(listarServiciosActivos, {});
      this.servicio.set(servicios.find(s => s.id === this.servicioId) ?? null);
    } catch {
      this.error.set('No se pudo cargar la información');
    }
  }

  // Guarda la foto elegida y muestra una vista previa
  elegirFoto(event: Event) {
    const input = event.target as HTMLInputElement;
    this.archivoFoto = input.files?.[0] ?? null;
    this.vistaPrevia.set(this.archivoFoto ? URL.createObjectURL(this.archivoFoto) : '');
  }

  quitarFoto() {
    this.archivoFoto = null;
    this.vistaPrevia.set('');
    this.inputFoto.nativeElement.value = '';
  }

  // Envía la solicitud; si hay foto, la sube primero
  async enviar() {
    this.mensaje.set('');
    this.error.set('');

    try {
      let foto: string | undefined;
      if (this.archivoFoto) {
        foto = await this.archivoService.subir(this.archivoFoto);
      }

      await this.api.invoke(crearSolicitud, {
        body: {
          servicioId: this.servicioId,
          habitacionId: this.habitacion()!.id!,
          nota: this.nota,
          foto: foto
        }
      });

      this.nota = '';
      this.quitarFoto();
      this.mensaje.set('¡Solicitud enviada! El personal la atenderá pronto.');
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo enviar la solicitud');
    }
  }
}