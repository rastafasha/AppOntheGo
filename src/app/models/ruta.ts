export interface IRuta {
  id: string; // Mapeado del _id de MongoDB
  nombreRuta: string; // Ej: "Propatria - Chacaíto"
  codigoRuta: string; // Ej: "PR-CH"
  tarifaFijaUsd: number; // Siempre en 0.25$
  activo: boolean;
}