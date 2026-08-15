import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonContent, IonCard, IonCardContent, IonText, 
  IonButton, IonIcon, IonItem, IonSelect, IonSelectOption 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { subwayOutline, alertCircleOutline, ticketOutline, checkmarkCircleOutline } from 'ionicons/icons';


@Component({
  selector: 'app-metro',
  templateUrl: './metro.component.html',
  styleUrls: ['./metro.component.scss'],
  imports: [
    CommonModule,
    IonContent, IonCard, IonCardContent, IonText, 
    IonButton, IonIcon, IonItem, IonSelect, IonSelectOption
  ]
})
export class MetroComponent  {
// Constante fija según la tarifa oficial regulada
  private readonly TARIFA_METRO = 90.00;

  // Signals para controlar el estado visual de la pantalla
  public cantidadPasajes = signal<number>(2); // Ejemplo simulado en 2 para forzar la activación de tu alerta
  public cantidadSeleccionada = signal<number>(5); // El lote por defecto en el selector

  // Signal computado (Angular 19): Se recalcula automáticamente si 'cantidadSeleccionada' cambia
  public totalCalculado = computed(() => this.cantidadSeleccionada() * this.TARIFA_METRO);

  constructor() {
    // Inyección explícita de iconos
    addIcons({ subwayOutline, alertCircleOutline, ticketOutline, checkmarkCircleOutline });
  }

  /**
   * Captura el cambio de selección en el ion-select e inyecta el nuevo valor al Signal
   */
  cambiarCantidad(event: any) {
    const valor = parseInt(event.detail.value);
    if (!isNaN(valor)) {
      this.cantidadSeleccionada.set(valor);
    }
  }

  /**
   * Acción del botón de compra (Siguiente paso lógico de interacción)
   */
  confirmarCompra() {
    console.log(`Solicitando compra de un lote de ${this.cantidadSeleccionada()} pasajes por Bs. ${this.totalCalculado()}`);
  }

}
