import { Routes } from '@angular/router';
import { roleGuard } from './guards/role.guard'; // Versión funcional del Guard para Angular 19

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'registro',
    loadComponent: () => import('./auth/registro/registro.component').then(m => m.RegistroComponent)
  },
  // 🚌 ECOSISTEMA DE PESTAÑAS DEL CHOFER
  {
    path: 'chofer',
    loadComponent: () => import('./pages/chofer/tabs-chofer/tabs-chofer.component').then(m => m.TabsChoferComponent),
    canActivate: [roleGuard],
    data: { roleEsperado: 'CHOFER' },
    children: [
      {
        path: 'home',
        loadComponent: () => import('./pages/chofer/home-chofer/home-chofer.component').then(m => m.HomeChoferComponent)
      },
      {
        path: 'ganancias',
        loadComponent: () => import('./pages/chofer/ganancias/ganancias.component').then(m => m.GananciasComponent)
      },
      {
        path: 'perfil',
        loadComponent: () => import('./pages/chofer/chofer-perfil/chofer-perfil.component').then(m => m.ChoferPerfilComponent)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },
  // 💳 ECOSISTEMA DE PESTAÑAS DEL PASAJERO
  {
    path: 'pasajero',
    loadComponent: () => import('./pages/pasajero/tabs-pasajero/tabs-pasajero.component').then(m => m.TabsPasajeroComponent),
    canActivate: [roleGuard],
    data: { roleEsperado: 'PASAJERO' },
    children: [
      {
        path: 'home',
        loadComponent: () => import('./pages/pasajero/home-pasajero/home-pasajero.component').then(m => m.HomePasajeroComponent)
      },
      {
        path: 'metro',
        loadComponent: () => import('./pages/pasajero/metro/metro.component').then(m => m.MetroComponent)
      },
      {
        path: 'historial',
        loadComponent: () => import('./pages/pasajero/historial/historial.component').then(m => m.HistorialComponent)
      },
      {
        path: 'perfil',
        loadComponent: () => import('./pages/pasajero/perfil/perfil.component').then(m => m.PerfilComponent)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
