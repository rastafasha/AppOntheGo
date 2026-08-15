import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonCard, IonCardContent, IonButton, IonIcon, IonSpinner } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { businessOutline, busOutline, logOutOutline, printOutline } from 'ionicons/icons';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-chofer',
  templateUrl: './home-chofer.component.html',
  styleUrls: ['./home-chofer.component.scss'],
  imports: [CommonModule, IonContent, IonCard, IonCardContent, IonButton, IonIcon, IonSpinner]
})
export class HomeChoferComponent  {

  public nombreChofer = signal<string>('Carlos Mendoza');
  public lineaTransporte = signal<string>('Unión Conductores de Propatria');
  public datosVehiculo = signal<any>({ placa: 'A12B34C', modelo: 'Encava ENT-610' });
  
  // Guardamos un string Base64 simulando el retorno de la librería qrcode del backend
  public qrImageBase64 = signal<string>('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOAAAADgCAYAAAAtZ599AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAC6SURBVHhe7dEBDQAAAMKg909tDjegBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIEBgGDgUAAFv36VbAAAAAElFTkSuQmCC');

  constructor(private router: Router,) {
    addIcons({ businessOutline, busOutline, printOutline, logOutOutline });
  }

  imprimirQr() {
    console.log('Abriendo interfaz de impresión del sistema para el código QR...');
    window.print(); // Comando nativo que funciona perfectamente en la web y el móvil
  }

   logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

}
