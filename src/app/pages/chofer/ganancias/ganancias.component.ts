import { Component, signal } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { IonContent, IonCard, IonCardContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { walletOutline, cardOutline, informationCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-ganancias',
  templateUrl: './ganancias.component.html',
  styleUrls: ['./ganancias.component.scss'],
  imports: [CommonModule, DecimalPipe, IonContent, IonCard, IonCardContent, IonIcon]
})
export class GananciasComponent   {
public balanceBs = signal<number>(0.00); // Inicia en 0 como indica tu seeder
  public datosBanco = signal<any>({
    bancoNombre: 'Banco de Venezuela (0102)',
    telefono: '04249998877',
    cedula: 'V-87654321'
  });

  constructor() {
    addIcons({ walletOutline, cardOutline, informationCircleOutline });
  }

}
