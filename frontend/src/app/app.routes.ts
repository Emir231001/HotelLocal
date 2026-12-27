import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';

import { Home } from './page/home/home';
import { Pedir } from './page/pedir/pedir';
import { Reservar } from './page/reservar/reservar';
import { Informacion } from './page/informacion/informacion';
import { Recepcion } from './page/recepcion/recepcion';
import { Solicitar } from './page/solicitar/solicitar';
import { MisPedidos } from './page/mis-pedidos/mis-pedidos';
import { MisReservas } from './page/mis-reservas/mis-reservas';
import { MisSolicitudes } from './page/mis-solicitudes/mis-solicitudes';
import { UserLogin } from './page/user-login/user-login';
import { NotFound } from './page/not-found/not-found';

import { Admin } from './page/admin/admin/admin';
import { PedidoAdmin } from './page/admin/pedido-admin/pedido-admin';
import { ReservaAdmin } from './page/admin/reserva-admin/reserva-admin';
import { ProductoAdmin } from './page/admin/producto-admin/producto-admin';
import { EspacioAdmin } from './page/admin/espacio-admin/espacio-admin';
import { ServicioAdmin } from './page/admin/servicio-admin/servicio-admin';
import { SolicitudAdmin } from './page/admin/solicitud-admin/solicitud-admin';
import { ConfiguracionAdmin } from './page/admin/configuracion-admin/configuracion-admin';
import { Usuarios } from './page/admin/usuarios';
import { Historial } from './page/admin/historial/historial';

export const routes: Routes = [
  // Personal del hotel
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: UserLogin },

  // Huésped (acceso vía QR)
  { path: 'home/:codigoQr', component: Home },
  { path: 'pedir/:codigoQr', component: Pedir },
  { path: 'pedir/:codigoQr/:servicioId', component: Pedir },
  { path: 'reservar/:codigoQr', component: Reservar },
  { path: 'informacion/:codigoQr', component: Informacion },
  { path: 'recepcion/:codigoQr', component: Recepcion },
  { path: 'solicitar/:codigoQr/:servicioId', component: Solicitar },
  { path: 'mis-pedidos/:codigoQr', component: MisPedidos },
  { path: 'mis-reservas/:codigoQr', component: MisReservas },
  { path: 'mis-solicitudes/:codigoQr', component: MisSolicitudes },

  // Panel del personal
  { path: 'admin', component: Admin, canActivate: [authGuard] },
  { path: 'admin/pedidos', component: PedidoAdmin, canActivate: [authGuard] },
  { path: 'admin/reservas', component: ReservaAdmin, canActivate: [authGuard] },
  { path: 'admin/solicitudes', component: SolicitudAdmin, canActivate: [authGuard] },
  { path: 'admin/historial', component: Historial, canActivate: [authGuard] },

  // Solo ADMIN
  { path: 'admin/productos', component: ProductoAdmin, canActivate: [adminGuard] },
  { path: 'admin/espacios', component: EspacioAdmin, canActivate: [adminGuard] },
  { path: 'admin/servicios', component: ServicioAdmin, canActivate: [adminGuard] },
  { path: 'admin/configuracion', component: ConfiguracionAdmin, canActivate: [adminGuard] },
  { path: 'admin/usuarios', component: Usuarios, canActivate: [authGuard, adminGuard] },

  { path: '**', component: NotFound }
];