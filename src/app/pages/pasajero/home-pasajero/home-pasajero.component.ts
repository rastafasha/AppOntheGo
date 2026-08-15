import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { 
  IonContent,
  IonCard, IonCardContent, IonButton, IonIcon, 
  IonText, IonItem, IonLabel, IonList, IonRefresher, IonRefresherContent 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { walletOutline, scanOutline, arrowUpCircleOutline, refreshOutline, busOutline, logOutOutline } from 'ionicons/icons';


@Component({
  selector: 'app-home-pasajero',
  templateUrl: './home-pasajero.component.html',
  styleUrls: ['./home-pasajero.component.scss'],
  imports: [
    CommonModule,
    IonContent,RouterModule,
    IonCard, IonCardContent, IonButton, IonIcon, 
    IonText, IonItem, IonLabel, IonList, IonRefresher, IonRefresherContent
  ]
})
export class HomePasajeroComponent  implements OnInit {

  // Signals reactivos para el saldo y el estado de carga (Angular 19)
  public saldoBs = signal<number>(0.00);
  public nombreUsuario = signal<string>('');
  public cargando = signal<boolean>(false);

  constructor(private router: Router,) {
    // Registro optimizado de iconos para el build de Ionic
    addIcons({ walletOutline, scanOutline, arrowUpCircleOutline, refreshOutline, busOutline, logOutOutline });
  }

  ngOnInit() {
    this.cargarDatosCartera();
  }

  /**
   * Simula o ejecuta la petición al backend para traer el saldo actual de CarteraPasajero
   */
  async cargarDatosCartera(event?: any) {
    this.cargando.set(true);

    try {
      // Aquí leerás el usuario del localStorage y llamarás a tu CarteraService
      const usuarioLocal = localStorage.getItem('usuario');
      if (usuarioLocal) {
        const usuario = JSON.parse(usuarioLocal);
        this.nombreUsuario.set(usuario.first_name);
      }

      // Simulación de carga desde el backend Node.js (trae el saldo del seeder por ejemplo)
      await new Promise(resolve => setTimeout(resolve, 800));
      this.saldoBs.set(150.00); // Saldo inicial cargado por el seeder

    } catch (error) {
      console.error('Error al obtener saldo:', error);
    } finally {
      this.cargando.set(false);
      if (event) event.target.complete(); // Detiene el efecto visual del "pull-to-refresh"
    }
  }

  /**
   * Activa el escaneo del código QR de la camioneta
   */
  abrirEscanerQr() {
    console.log('Iniciando lector de cámara para escanear QR de la unidad...');
    // 💡 Aquí integraremos más adelante Capacitor Barcode Scanner o la librería nativa.
    // Al escanear, capturaremos el token (Ej: 'QR_PROPATRIA_ENC_01') y lo mandaremos al backend
  }

  /**
   * Redirige a la pantalla para ingresar saldo (Pago Móvil / Tarjeta)
   */
  recargarCartera() {
    console.log('Redirigiendo al flujo de recarga...');
  }

   logout() {
      localStorage.clear();
      this.router.navigate(['/login']);
    }

}
