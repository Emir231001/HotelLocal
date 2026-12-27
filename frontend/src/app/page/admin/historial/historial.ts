import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_URL } from '../../../shared/urls';

interface Estancia {
  id: number;
  habitacion: { id: number; numero: string };
  nombreHuesped: string;
  dni: string;
  fechaIngreso: string;
  fechaSalida: string;
  estado: 'ACTIVA' | 'FINALIZADA';
}

@Component({
  selector: 'app-historial',
  imports: [FormsModule],
  templateUrl: './historial.html',
  styleUrl: './historial.css'
})
export class Historial implements OnInit {
  estancias = signal<Estancia[]>([]);
  busqueda = signal('');
  filtroEstado = signal<'TODAS' | 'ACTIVA' | 'FINALIZADA'>('TODAS');
  error = signal('');

  constructor(private http: HttpClient) {}

  async ngOnInit() {
    await this.cargar();
  }

  async cargar() {
    this.error.set('');
    try {
      const lista = await firstValueFrom(
        this.http.get<Estancia[]>(`${API_URL}/api/estancias`)
      );
      this.estancias.set(lista);
    } catch {
      this.error.set('No se pudo cargar el historial de estancias');
    }
  }

  estanciasFiltradas(): Estancia[] {
    const texto = this.busqueda().trim().toLowerCase();
    const estado = this.filtroEstado();

    return this.estancias().filter(e => {
      const coincideEstado = estado === 'TODAS' || e.estado === estado;
      const coincideTexto =
        !texto ||
        e.nombreHuesped.toLowerCase().includes(texto) ||
        e.dni.toLowerCase().includes(texto) ||
        e.habitacion.numero.toLowerCase().includes(texto);

      return coincideEstado && coincideTexto;
    });
  }

  imprimir() {
    window.print();
  }
}