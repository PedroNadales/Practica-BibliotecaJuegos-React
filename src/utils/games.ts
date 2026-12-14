import type { Juego } from '../types';

// Recibe un título y devuelve si tiene entre 2 y 60 caracteres permitidos.
export function validarTitulo(titulo: string): boolean {
  return /^[a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ :!?.'-]{2,60}$/.test(titulo.trim());
}

// Recibe un código y devuelve si sigue el formato GS-0000.
export function validarCodigo(codigo: string): boolean {
  return /^GS-\d{4}$/.test(codigo);
}

// Recibe juegos y texto; devuelve los que contienen el texto en el título.
export function buscarJuegos(juegos: Juego[], texto: string): Juego[] {
  return juegos.filter((juego) =>
    juego.titulo.toLowerCase().includes(texto.trim().toLowerCase()),
  );
}

// Recibe juegos, criterio y dirección; devuelve una copia ordenada.
export function ordenarJuegos(
  juegos: Juego[],
  orden: string,
  ascendente: boolean,
): Juego[] {
  const copia = [...juegos];
  copia.sort((a, b) => {
    let resultado = a.titulo.localeCompare(b.titulo, 'es');
    if (orden === 'valoracion') resultado = a.valoracion - b.valoracion;
    return ascendente ? resultado : -resultado;
  });
  return copia;
}

// Recibe una fecha ISO y devuelve la fecha en formato español.
export function formatearFecha(fecha: string): string {
  return new Date(fecha).toLocaleDateString('es-ES');
}
