import { Component, signal } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { IonContent, IonList, IonItem, IonIcon, IonLabel, IonText } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { subwayOutline, busOutline, phonePortraitOutline, receiptOutline } from 'ionicons/icons';
import { IPago } from '../../../models/pago';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.component.html',
  styleUrls: ['./historial.component.scss'],
  imports: [
    CommonModule, DatePipe, DecimalPipe,
    IonContent, IonList, IonItem, IonIcon, IonLabel, IonText
  ]
})
export class HistorialComponent   {

  // public historialPagos = signal<IPago[]>([]);

  // Signal del arreglo de pagos estructurado igual al JSON de respuesta del backend Node.js
 // En tu historial.page.ts modifica tu arreglo de prueba:
public historialPagos = signal<any[]>([
  {
    pid: 'PAG-001',
    metodoPago: 'INTERNO_APP',
    montoBs: 15.50,
    fechaTransaccion: new Date(), // 👈 Cambiado a fechaTransaccion
    destinoChoferId: {
      lineaTransporte: 'Unión Conductores de Propatria',
      vehiculo: { placa: 'A12B34C', modelo: 'Encava ENT-610' }
    }
  },
  {
    pid: 'PAG-002',
    metodoPago: 'METRO_COMPRA',
    montoBs: 450.00,
    fechaTransaccion: new Date(Date.now() - 24 * 60 * 60 * 1000) // 👈 Cambiado a fechaTransaccion
  }
]);


  constructor() {
    // Inyección optimizada de iconos Standalone
    addIcons({ subwayOutline, busOutline, phonePortraitOutline, receiptOutline });
  }

}
