import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../../api/api';
import { obtenerConfiguracion } from '../../api/fn/configuracion-controller/obtener-configuracion';

@Component({
  selector: 'app-recepcion',
  imports: [RouterLink],
  templateUrl: './recepcion.html',
  styleUrl: './recepcion.css'
})
export class Recepcion implements OnInit {

  codigoQr = '';
  telefono = signal('');

  constructor(private route: ActivatedRoute, private api: Api) {}

  async ngOnInit() {
    this.codigoQr = this.route.snapshot.paramMap.get('codigoQr')!;

    // El teléfono lo configura el admin
    try {
      const config = await this.api.invoke(obtenerConfiguracion, {});
      this.telefono.set(config.telefono ?? '');
    } catch {
      this.telefono.set('');
    }
  }
}