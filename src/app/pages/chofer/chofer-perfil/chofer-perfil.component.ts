import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { 
  IonContent, IonItem, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon, IonCard, IonText 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  personOutline, cameraOutline, personCircleOutline, phonePortraitOutline, 
  businessOutline, cardOutline, optionsOutline, colorPaletteOutline, 
  walletOutline, shieldCheckmarkOutline, saveOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-chofer-perfil',
  templateUrl: './chofer-perfil.component.html',
  styleUrls: ['./chofer-perfil.component.scss'],
  imports: [
    CommonModule, ReactiveFormsModule,
    IonContent, IonItem, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon, IonCard
  ]
})
export class ChoferPerfilComponent  implements OnInit {
private fb = inject(FormBuilder);

  // Signals reactivos para pre-cargar información base
  public nombreCompleto = signal<string>('Carlos Mendoza');
  public imagenPerfil = signal<string | null>(null); // Nulo al inicio (muestra silueta)

  public formularioPerfil!: FormGroup;

  constructor() {
    addIcons({ 
      personOutline, cameraOutline, personCircleOutline, phonePortraitOutline, 
      businessOutline, cardOutline, optionsOutline, colorPaletteOutline, 
      walletOutline, shieldCheckmarkOutline, saveOutline 
    });
  }

  ngOnInit() {
    // Estructura idéntica a las necesidades de tus colecciones 'user' y 'chofer' en Node.js
    this.formularioPerfil = this.fb.group({
      telefono: ['04249998877', [Validators.required]],
      lineaTransporte: ['Unión Conductores de Propatria', [Validators.required]],
      placa: ['A12B34C', [Validators.required]],
      modelo: ['Encava ENT-610', [Validators.required]],
      color: ['Blanco y Azul', [Validators.required]],
      banco: ['0102', [Validators.required]],
      telefonoBanco: ['04249998877', [Validators.required]],
      cedulaBanco: ['87654321', [Validators.required]]
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.formularioPerfil.get(controlName);
    return !!(control && control.touched && control.invalid);
  }

  cambiarFoto() {
    console.log('Disparando selector de galería o cámara de Capacitor para la foto de perfil...');
  }

  guardarCambios() {
    if (this.formularioPerfil.invalid) return;
    console.log('Enviando datos actualizados del chofer y vehículo a la base de datos de MongoDB:', this.formularioPerfil.value);
  }

}
