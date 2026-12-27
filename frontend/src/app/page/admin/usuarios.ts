import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_URL } from '../../shared/urls';

interface UsuarioItem {
  id: number;
  nombre: string;
  usuario: string;
  rol: string;
}

@Component({
  selector: 'app-usuarios',
  imports: [FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class Usuarios implements OnInit {

  usuarios = signal<UsuarioItem[]>([]);
  nombreInput = signal('');
  usuarioInput = signal('');
  claveInput = signal('');
  rolInput = signal<'RECEPCION' | 'ADMIN'>('RECEPCION');

  error = signal('');
  mensaje = signal('');

  constructor(private http: HttpClient) {}

  async ngOnInit() {
    await this.cargar();
  }

  get usuarioActualId(): number | null {
    const guardado = sessionStorage.getItem('usuario');
    if (!guardado) return null;
    try {
      return JSON.parse(guardado).id ?? null;
    } catch {
      return null;
    }
  }

  async cargar() {
    this.error.set('');
    try {
      const lista = await firstValueFrom(
        this.http.get<UsuarioItem[]>(`${API_URL}/api/usuarios`)
      );
      this.usuarios.set(lista);
    } catch {
      this.error.set('No se pudo cargar la lista de personal');
    }
  }

  async crearUsuario() {
    this.error.set('');
    this.mensaje.set('');

    if (!this.nombreInput().trim() || !this.usuarioInput().trim() || !this.claveInput().trim()) {
      this.error.set('Completa nombre, usuario y contraseña');
      return;
    }

    try {
      await firstValueFrom(
        this.http.post(`${API_URL}/api/usuarios`, {
          nombre: this.nombreInput().trim(),
          usuario: this.usuarioInput().trim(),
          clave: this.claveInput(),
          rol: this.rolInput()
        })
      );
      this.nombreInput.set('');
      this.usuarioInput.set('');
      this.claveInput.set('');
      this.rolInput.set('RECEPCION');
      this.mensaje.set('Cuenta creada correctamente');
      await this.cargar();
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo crear el usuario');
    }
  }

  async eliminarUsuario(id: number) {
    this.error.set('');
    this.mensaje.set('');

    if (id === this.usuarioActualId) {
      this.error.set('No puedes eliminar tu propia sesión activa');
      return;
    }

    try {
      await firstValueFrom(this.http.delete(`${API_URL}/api/usuarios/${id}`));
      this.mensaje.set('Usuario eliminado');
      await this.cargar();
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo eliminar el usuario');
    }
  }
}