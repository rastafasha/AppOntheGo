import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { qrCodeOutline, cashOutline, personCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tabs-chofer',
  templateUrl: './tabs-chofer.component.html',
  styleUrls: ['./tabs-chofer.component.scss'],
  imports: [CommonModule, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel ]
})
export class TabsChoferComponent  {
constructor() {
    // Registro de iconos optimizado para Angular 19
    addIcons({ qrCodeOutline, cashOutline, personCircleOutline });
  }

}
