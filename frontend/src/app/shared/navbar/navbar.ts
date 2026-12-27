import { Component, HostListener, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { HotelConfigService } from '../hotel-config.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {

  // Guarda qué desplegable está abierto ('operaciones', 'administrar' o null)
  menuAbierto = signal<'operaciones' | 'administrar' | null>(null);

  constructor(private router: Router, private hotelConfig: HotelConfigService) {}

  get nombreHotel() {
    return this.hotelConfig.nombreHotel;
  }

  async ngOnInit() {
    await this.hotelConfig.cargar();
  }

  get usuario() {
    const guardado = sessionStorage.getItem('usuario');
    return guardado ? JSON.parse(guardado) : null;
  }

  // Abre el menú elegido o lo cierra si ya estaba abierto
  alternarMenu(menu: 'operaciones' | 'administrar', event: Event) {
    event.stopPropagation(); // Evita que el clic cierre el menú al instante
    this.menuAbierto.set(this.menuAbierto() === menu ? null : menu);
  }

  cerrarMenus() {
    this.menuAbierto.set(null);
  }

  // Si el usuario hace clic en cualquier otra parte de la página, cierra el menú
  @HostListener('document:click')
  onClickFuera() {
    this.cerrarMenus();
  }

  cerrarSesion() {
    this.cerrarMenus();
    sessionStorage.removeItem('usuario');
    this.router.navigate(['/login']);
  }
}