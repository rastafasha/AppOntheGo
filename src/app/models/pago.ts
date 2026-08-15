import { IChofer } from "./chofer";
import { User } from "./user";

// Sub-objeto para el chofer poblado (poblado a través de destinoChoferId)
export interface IChoferHistorialPoblado {
  _id: string;
  lineaTransporte: string; // Ej: "Unión Conductores de Propatria"
  vehiculo: {
    placa: string;         // Ej: "A12B34C"
    modelo: string;        // Ej: "Encava ENT-610"
  };
}

export interface IPago {
  pid: string;             // ID único mapeado desde el toJSON del backend
  pasajeroId: string | User;
  metodoPago: 'INTERNO_APP' | 'PAGO_MOVIL_EXTERNO' | 'METRO_COMPRA';
  
  // CORREGIDO: En lugar de detallesTransporte, usamos el campo real de tu BD
  // Puede venir como string (el ID plano) o como el objeto con los datos poblados del chofer
  destinoChoferId?: string | IChoferHistorialPoblado; 
  
  montoBs: number;
  referenciaBancaria?: string;
  estado: 'COMPLETADO' | 'PENDIENTE' | 'FALLIDO';
  fechaTransaccion: Date;   // Campo real de tu esquema de Mongoose
}
