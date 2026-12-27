import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Api } from '../../api/api';
import { login } from '../../api/fn/usuario-controller/login';

@Component({
  selector: 'app-user-login',
  imports: [FormsModule],
  templateUrl: './user-login.html',
  styleUrl: './user-login.css'
})
export class UserLogin {

  usuario = '';
  clave = '';
  error = signal('');

  constructor(private api: Api, private router: Router) {}

  async entrar() {
    this.error.set('');

    try {
      // 1. Envía usuario y clave al backend
      const respuesta = await this.api.invoke(login, {
        body: { usuario: this.usuario, clave: this.clave }
      });

      // 2. Guarda al usuario en la sesión (lo leen el navbar y los guards)
      sessionStorage.setItem('usuario', JSON.stringify(respuesta));

      // 3. Lo manda al panel
      this.router.navigate(['/admin']);
    } catch (e: any) {
      this.error.set(e.error?.mensaje ?? 'No se pudo iniciar sesión');
    }
  }
}