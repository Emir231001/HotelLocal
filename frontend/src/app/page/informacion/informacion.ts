import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../../api/api';
import { obtenerConfiguracion } from '../../api/fn/configuracion-controller/obtener-configuracion';

@Component({
  selector: 'app-informacion',
  imports: [RouterLink],
  templateUrl: './informacion.html',
  styleUrl: './informacion.css'
})
export class Informacion implements OnInit {

  codigoQr = '';
  informacion = signal('');

  constructor(private route: ActivatedRoute, private api: Api) {}

  async ngOnInit() {
    this.codigoQr = this.route.snapshot.paramMap.get('codigoQr')!;

    // El texto lo escribe el admin en Configuración
    try {
      const config = await this.api.invoke(obtenerConfiguracion, {});
      this.informacion.set(config.informacion ?? '');
    } catch {
      this.informacion.set('');
    }
  }
}