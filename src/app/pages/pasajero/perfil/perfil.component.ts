import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { 
  IonContent, IonItem, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon, IonCard
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personOutline, calendarOutline, peopleOutline, optionsOutline, schoolOutline, ribbonOutline, saveOutline, cameraOutline } from 'ionicons/icons';
import { ReplacePipe } from '../../../pipes/replace.pipe';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.scss'],
   imports: [
    CommonModule, ReactiveFormsModule,
    IonContent, IonItem, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon, IonCard,  ReplacePipe
  ]
})
export class PerfilComponent  implements OnInit {
private fb = inject(FormBuilder);

  // Signals reactivos de control (Angular 19)
  public tipoPasajero = signal<'REGULAR' | 'ESTUDIANTE' | 'TERCERA_EDAD'>('REGULAR');
  public esTerceraEdadPorLey = signal<boolean>(false);

  public perfilForm!: FormGroup;
  public imagenPerfil = signal<string | null>(null); // Nulo al inicio (muestra silueta)
  public nombreCompleto = signal<string>('Carlos Mendoza');

  constructor() {
    addIcons({ personOutline, calendarOutline, peopleOutline,cameraOutline, optionsOutline, schoolOutline, ribbonOutline, saveOutline });
  }

  ngOnInit() {
    this.perfilForm = this.fb.group({
      edad: ['', [Validators.required, Validators.min(0), Validators.max(120)]],
      genero: ['', [Validators.required]],
      condicion: ['REGULAR'],
      colegio: [''],
      grado: ['']
    });

    // Escuchar cambios reactivos en el selector de condición
    this.perfilForm.get('condicion')?.valueChanges.subscribe(valor => {
      if (!this.esTerceraEdadPorLey()) {
        this.tipoPasajero.set(valor);
      }
      this.gestionarValidacionesEstudiante(valor);
    });
  }

  /**
   * Evalúa la edad ingresada al vuelo para aplicar la regla de la Tercera Edad en Venezuela
   */
  evaluarEdad(event: any) {
    const edad = parseInt(event.target.value);
    const genero = this.perfilForm.get('genero')?.value;
    this.ejecutarReglaTerceraEdad(edad, genero);
  }

  evaluarGenero(event: any) {
    const edad = parseInt(this.perfilForm.get('edad')?.value);
    const genero = event.detail.value;
    this.ejecutarReglaTerceraEdad(edad, genero);
  }

  private ejecutarReglaTerceraEdad(edad: number, genero: string) {
    if (isNaN(edad) || !genero) return;

    // Regla legal venezolana: Mujeres >= 60, Hombres >= 65
    if ((genero === 'F' && edad >= 60) || (genero === 'M' && edad >= 65)) {
      this.esTerceraEdadPorLey.set(true);
      this.tipoPasajero.set('TERCERA_EDAD');
      this.perfilForm.get('condicion')?.setValue('REGULAR', { emitEvent: false }); // Resetea
      this.gestionarValidacionesEstudiante('REGULAR');
    } else {
      this.esTerceraEdadPorLey.set(false);
      this.tipoPasajero.set(this.perfilForm.get('condicion')?.value || 'REGULAR');
      this.gestionarValidacionesEstudiante(this.perfilForm.get('condicion')?.value);
    }
  }

  cambiarFoto() {
    console.log('Disparando selector de galería o cámara de Capacitor para la foto de perfil...');
  }

  /**
   * Añade o quita validadores requeridos al formulario de manera dinámica
   */
  private gestionarValidacionesEstudiante(condicion: string) {
    const colegioCtrl = this.perfilForm.get('colegio');
    const gradoCtrl = this.perfilForm.get('grado');

    if (condicion === 'ESTUDIANTE' && !this.esTerceraEdadPorLey()) {
      colegioCtrl?.setValidators([Validators.required]);
      gradoCtrl?.setValidators([Validators.required]);
    } else {
      colegioCtrl?.clearValidators();
      gradoCtrl?.clearValidators();
      colegioCtrl?.setValue('');
      gradoCtrl?.setValue('');
    }
    colegioCtrl?.updateValueAndValidity();
    gradoCtrl?.updateValueAndValidity();
  }

}
