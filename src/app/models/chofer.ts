import { IRuta } from "./ruta";
import { User } from "./user";


export interface IVehiculo {
  placa: string;
  modelo: string;
  color?: string;
}

export interface IDatosBanco {
  banco: string;    // Código del banco (Ej: '0102')
  cedula: string;   // Cédula del titular
  telefono: string; // Teléfono afiliado al Pago Móvil
}

export interface IChofer {
  cid: string; // Chofer ID mapeado de la BD
  usuario: string | User; // Puede ser el ID plano o el objeto poblado
  ruta: string | IRuta;       // Enlace al Padre (Ruta)
  lineaTransporte: string;
  vehiculo: IVehiculo;
  datosBanco: IDatosBanco;
  qrToken: string;
}

// Billetera interna donde el chofer acumula sus ganancias digitales
export interface ICarteraChofer {
  id: string;
  usuario: string | User;
  balanceAcumuladoBs: number;
  fechaActualizacion: Date;
}
