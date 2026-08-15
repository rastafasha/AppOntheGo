import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'replace',
  standalone: true // Esencial en Angular 19
})
export class ReplacePipe implements PipeTransform {

  /**
   * Reemplaza todas las coincidencias de un caracter por otro en un texto
   * @param value El texto original (Ej: 'TERCERA_EDAD')
   * @param strToReplace El caracter a buscar (Por defecto: '_')
   * @param replacementValue El caracter de reemplazo (Por defecto un espacio: ' ')
   */
  transform(value: string, strToReplace: string = '_', replacementValue: string = ' '): string {
    if (!value) return '';
    
    // Usamos el método nativo replaceAll de JavaScript para limpiar todo el string
    return value.replaceAll(strToReplace, replacementValue);
  }

}
