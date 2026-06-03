export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;       // <-- Agregamos esto
  categoria: string;   // <-- Agregamos esto
}