import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { busOutline, subwayOutline, receiptOutline, personCircleOutline } from 'ionicons/icons';


@Component({
  selector: 'app-tabs-pasajero',
  templateUrl: './tabs-pasajero.component.html',
  styleUrls: ['./tabs-pasajero.component.scss'],
  imports: [CommonModule, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel]
})
export class TabsPasajeroComponent  implements OnInit {

  constructor() {
    // En las últimas versiones de Ionic, los iconos se registran explícitamente para optimizar peso
    addIcons({ busOutline, subwayOutline, receiptOutline, personCircleOutline });
  }

  ngOnInit() {}

}
